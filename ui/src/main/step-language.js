const styles=['du','sie','neutral','report'];
function describe(step,style='du'){
  if(!styles.includes(style))style='du';
  const t=step.target||{},name=String(t.name||'').trim(),type=t.controlType||'';
  const q=s=>'„'+s+'“';
  const nouns={Button:'Schaltfläche',MenuItem:'Menüpunkt',TabItem:'Registerkarte',Edit:'Textfeld',CheckBox:'Kontrollkästchen',ComboBox:'Auswahlliste',RadioButton:'Optionsfeld',Hyperlink:'Link',Folder:'Ordner',File:'Datei',ListItem:'Listeneintrag',TreeItem:'Baumeintrag'};
  const noun=nouns[type];const article=['Button','TabItem','ComboBox','File'].includes(type)?'die':['Edit','CheckBox','RadioButton'].includes(type)?'das':'den';const subject=(noun?article+' '+noun+(name?' '+q(name):''):name?q(name):'die markierte Stelle');
  const isOpen=step.action==='doubleClick'&&['Folder','File'].includes(type);
  const a=step.action;
  if(!['leftClick','rightClick','doubleClick','drag'].includes(a))return step.text||'';
  if(style==='report')return (isOpen?subject+' doppelt angeklickt':subject+({rightClick:' mit der rechten Maustaste angeklickt',doubleClick:' doppelt angeklickt',drag:' gezogen',leftClick:' angeklickt'}[a]))+'.';
  const where=step.window?.title?' in '+q(step.window.title):'';
  if(isOpen){if(style==='neutral')return subject+' öffnen.';return (style==='sie'?'Öffnen Sie ':'Öffne ')+subject+'.';}
  if(a==='drag')return style==='neutral'?subject+' ziehen.':(style==='sie'?'Ziehen Sie ':'Ziehe ')+subject+'.';
  const how=a==='rightClick'?' mit der rechten Maustaste':a==='doubleClick'?' doppelt':'';
  if(style==='neutral')return 'Auf '+subject+how+(!['Folder','File'].includes(type)?where:'')+' klicken.';
  return (style==='sie'?'Klicken Sie':'Klicke')+how+' auf '+subject+(!['Folder','File'].includes(type)?where:'')+'.';
}
module.exports={describe,styles};
