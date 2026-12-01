// Paste into Extensions > Apps Script in a private Google Sheet.
// Run setup() once, then deploy as Web app: Execute as me, access Anyone.
// No photo data, IDs, raw URLs, cookies or user agents are written.
function setup(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID',ss.getId());
  ss.setSpreadsheetTimeZone('Asia/Kuala_Lumpur');
  let sh=ss.getSheetByName('Events')||ss.insertSheet('Events');
  if(!sh.getLastRow())sh.appendRow(['Malaysia date','Malaysia hour','Mode','Event','Layout']);
  sh.setFrozenRows(1);
  let dash=ss.getSheetByName('Dashboard')||ss.insertSheet('Dashboard');
  if(!dash.getLastRow()){
    dash.getRange('A1:B10').setValues([['RE:UP SNAPS!','12–13 Dec 2026 / LIVE'],['Measured visits','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"visit")'],['Starts','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"start")'],['Layout attempts','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"layout")'],['Completed attempts','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"complete")'],['Completion / layout attempts','=IFERROR(B5/B4,0)'],['Save clicks','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"save")'],['Share clicks','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"share")'],['Play again','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"again")'],['Fallback views','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"fallback")']]);
    dash.getRange('B6').setNumberFormat('0.0%');
    dash.getRange('D1:E4').setValues([['Layout','Selections'],['fullbody','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"layout",Events!E2:E,D2)'],['polaroid','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"layout",Events!E2:E,D3)'],['filmstrip','=COUNTIFS(Events!C2:C,"live",Events!D2:D,"layout",Events!E2:E,D4)']]);
    dash.getRange('G1:H1').setValues([['Malaysia hour','Live visits']]);
    for(let h=0;h<24;h++){dash.getRange(h+2,7).setValue(('0'+h).slice(-2)+':00');dash.getRange(h+2,8).setFormula('=COUNTIFS(Events!C2:C,"live",Events!D2:D,"visit",Events!B2:B,G'+(h+2)+')');}
    dash.getRange('A1:H1').setBackground('#08255b').setFontColor('#fff000').setFontWeight('bold');dash.autoResizeColumns(1,8);
  }
}
function doPost(e){
  const ok=()=>ContentService.createTextOutput('ok');
  try{
    if(!e||!e.postData||e.postData.contents.length>200)return ok();
    const p=JSON.parse(e.postData.contents);
    if(!['visit','start','layout','complete','save','share','again','fallback'].includes(p.event))return ok();
    if(!['','fullbody','polaroid','filmstrip'].includes(p.layout)||!['test','live'].includes(p.mode))return ok();
    if(Object.keys(p).some(k=>!['event','layout','mode'].includes(k)))return ok();
    const now=new Date(),date=Utilities.formatDate(now,'Asia/Kuala_Lumpur','yyyy-MM-dd'),hour=Utilities.formatDate(now,'Asia/Kuala_Lumpur','HH')+':00';
    const mode=p.mode==='live'&&['2026-12-12','2026-12-13'].includes(date)?'live':'test';
    const lock=LockService.getScriptLock();if(!lock.tryLock(2000))return ok();
    try{SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')).getSheetByName('Events').appendRow([date,hour,mode,p.event,p.layout]);}finally{lock.releaseLock();}
  }catch(err){}
  return ok();
}