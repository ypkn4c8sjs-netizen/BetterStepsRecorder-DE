# Local desktop speech recognition only; no network service and no audio file.
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$engine = $null
$code = 'unavailable'
function Send-Message($kind, $value) {
    [Console]::WriteLine((@{ kind = $kind; value = $value } | ConvertTo-Json -Compress))
}
try {
    Add-Type -AssemblyName System.Speech
    $recognizer = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
        Where-Object { $_.Culture.Name -eq 'de-DE' } | Select-Object -First 1
    if (-not $recognizer) { throw 'No German desktop recognizer' }
    $engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($recognizer)
    $engine.LoadGrammar((New-Object System.Speech.Recognition.DictationGrammar))
    $code = 'microphone'
    $engine.SetInputToDefaultAudioDevice()
    $code = 'recognition'
    Register-ObjectEvent -InputObject $engine -EventName SpeechRecognized -SourceIdentifier BsrSpeech | Out-Null
    Register-ObjectEvent -InputObject $engine -EventName RecognizeCompleted -SourceIdentifier BsrDone | Out-Null
    $inputStream = [Console]::OpenStandardInput()
    $stopBuffer = New-Object byte[] 1
    $stop = $inputStream.ReadAsync($stopBuffer, 0, 1)
    $engine.RecognizeAsync([System.Speech.Recognition.RecognizeMode]::Multiple)
    Send-Message 'ready' ''
    $stopping = $false
    $deadline = [DateTime]::UtcNow.AddSeconds(120)
    while ($true) {
        if (-not $stopping -and ($stop.IsCompleted -or [DateTime]::UtcNow -ge $deadline)) {
            $stopping = $true
            $engine.RecognizeAsyncStop()
            $deadline = [DateTime]::UtcNow.AddSeconds(5)
        }
        $event = Wait-Event -Timeout 1
        if ($event) {
            Remove-Event -EventIdentifier $event.EventIdentifier
            if ($event.SourceIdentifier -eq 'BsrSpeech') {
                Send-Message 'text' $event.SourceEventArgs.Result.Text
            } elseif ($event.SourceIdentifier -eq 'BsrDone') {
                if ($event.SourceEventArgs.Error) { throw 'Recognition failed' }
                break
            }
        }
        if ($stopping -and [DateTime]::UtcNow -ge $deadline) { break }
    }
    Send-Message 'done' ''
} catch {
    Send-Message 'error' $code
} finally {
    Unregister-Event -SourceIdentifier BsrSpeech -ErrorAction SilentlyContinue
    Unregister-Event -SourceIdentifier BsrDone -ErrorAction SilentlyContinue
    if ($engine) { $engine.Dispose() }
}
