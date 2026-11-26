'use strict';
window.AtlasContentReview=(()=>{
  const DATA=window.ATLAS_CONTENT_REVIEW;
  const retired='question-n23-s0262-p9wqzyle', merged='question-b25-groupvuln';
  const split=body=>String(body||'').trim().split(/\n+(?=【文献】)/).filter(Boolean);
  const heading=block=>block.match(/^【文献】([^\n]+)/)?.[1]?.trim()||'';
  const get=(block,key)=>block.match(new RegExp('(?:^|\\n)【'+key+'】([\\s\\S]*?)(?=\\n【|$)'))?.[1]?.trim()||'';
  const put=(block,key,value)=>block.replace(new RegExp('(^|\\n)(【'+key+'】)([\\s\\S]*?)(?=\\n【|$)'),(_,lead,label)=>lead+label+value);
  function sectionParts(r){return split(r.body)}
  function move(list,fromID,toID,source,prepare){
    const from=list.find(x=>x.id===fromID),to=list.find(x=>x.id===toID);
    if(!from||!to||from.deleted||to.deleted)return false;
    const old=sectionParts(from),idx=old.findIndex(x=>heading(x)===source);if(idx<0)return false;
    let block=old[idx];if(prepare)block=prepare(block);
    const target=sectionParts(to),existing=target.findIndex(x=>heading(x)===source);
    if(existing<0)target.push(block);
    else {
      let text=target[existing],q=get(block,'原文'),summary=get(block,'整理');
      if(q&&!get(text,'原文').includes(q))text=put(text,'原文',get(text,'原文')+'\n[…]\n'+q);
      if(summary&&!get(text,'整理').includes(summary))text=put(text,'整理',get(text,'整理')+'\n\n'+summary);
      const oldLoc=get(text,'页位'),newLoc=get(block,'页位');
      if(oldLoc&&newLoc&&oldLoc.split('/')[0]===newLoc.split('/')[0]){
        const nums=[...new Set((oldLoc.split('/')[1]+','+newLoc.split('/')[1]).split(',').filter(Boolean).map(Number))].sort((a,b)=>a-b);
        text=put(text,'页位',oldLoc.split('/')[0]+'/'+nums.join(','));
        const year=(get(text,'出处').match(/\b(?:19|20)\d{2}\b/)||[])[0]||'';
        if(year&&nums.length>1)text=put(text,'出处',year+'，PDF 第 '+nums.join('、')+' 页');
      }
      target[existing]=text;
    }
    to.body=target.join('\n\n');old.splice(idx,1);from.body=old.join('\n\n');return true;
  }
  function apply(input){
    const list=input.map(r=>({...r}));
    const old=list.find(r=>r.id===retired),target=list.find(r=>r.id===merged);
    if(old&&target&&!old.deleted&&!target.deleted){
      for(const block of sectionParts(old)){
        const source=heading(block);if(source)move(list,retired,merged,source);
      }
      const remaining=sectionParts(old);
      if(remaining.length&&remaining.every(block=>!heading(block))){
        const preserved='【文献】个人整理\n【整理】'+remaining.join('\n\n');
        if(!sectionParts(target).some(block=>block===preserved))target.body=[target.body,preserved].filter(Boolean).join('\n\n');
        old.body='';
      }
      target.saved=target.saved||old.saved;
      if(!sectionParts(old).length)old.deleted=true;
    }
    if(target&&!target.deleted&&target.title==='哪些用户及使用情境更容易受到暗黑模式影响？')target.title='哪些消费者在什么情况下更容易受到暗黑模式影响？';
    const cat=list.find(r=>r.id==='question-f25-platformproof9');if(cat&&!cat.deleted)cat.questionCategory='law';
    const business=list.find(r=>r.id==='question-n24-businessoutcome');if(business&&!business.deleted)business.questionCategory='harm';
    move(list,'research-question-dark-pattern-measurement','question-d25-legislativehistory','朱悦｜立法过程所见的欧盟平台治理——兼论比较法研究的过程视角',block=>put(block,'整理','作者比较《数字服务法》的不同版本，指出后续文本增加“实质性”限定，进而限缩了暗黑模式的认定范围。'));
    move(list,'research-question-user-recognition','question-f25-substitution9','肖晨彪、汪靖｜黑暗中的“零和游戏”：基于我国移动交互App中黑暗模式的研究');
    const response=list.find(r=>r.id==='question-f25-substitution9');if(response&&!response.deleted&&response.title==='替代服务和平台依赖怎样影响用户应对暗黑模式？')response.title='用户遇到暗黑模式后如何应对，平台依赖会产生什么影响？';
    move(list,'research-question-n23-autonomy',merged,'毕文轩｜论数字平台暗黑模式适老化治理',block=>{
      block=put(block,'原文','首先，老年群体的认知能力衰退。\n[…]\n其次，老年群体随着年龄增长导致生理机能受限。\n[…]\n同时，风险感知钝化也是老年群体利益常常遭受暗黑模式损害的原因。\n[…]\n最后，数字素养不足也导致老年群体无法及时识别平台不断更新的暗黑模式手段。');
      return put(block,'整理','作者从认知能力、感官条件、风险感知和数字素养分析老年群体可能面临的障碍，并列举默认选项、小字体和退出路径等界面做法。');
    });
    move(list,'research-question-digital-power-regulation','research-question-multidimensional-digital-power','刘颖、刘佳璇｜数字经济中黑暗模式的法律规制：基本原理、域外方案与本土路径');
    move(list,'research-question-digital-power-regulation','research-question-multidimensional-digital-power','王天依｜成瘾性科技的法律规制研究');
    move(list,'research-question-platform-duty-liability','question-n23-c032-qec75wsu','Gunawan 等｜Dark Patterns as Disloyal Design');
    move(list,'research-question-platform-duty-liability','research-question-ucpd-classification','Leiser｜Dark patterns: The case for regulatory pluralism between the European Unions consumer and data protection regimes');
    // The catalog study is an existing example; the original excerpt is retained there as a source citation.
    const recognition=list.find(r=>r.id==='research-question-user-recognition');
    if(recognition&&!recognition.deleted)recognition.body=sectionParts(recognition).filter(x=>heading(x)!=='Baroni、Pereira｜Deceptive Patterns under a Sociotechnical View').join('\n\n');
    for(const fix of DATA.cleanup){
      const r=list.find(x=>x.id===fix.id);if(!r)continue;
      r.body=sectionParts(r).map(block=>heading(block)===fix.source&&get(block,'整理')===fix.old?put(block,'整理',fix.new):block).join('\n\n');
    }
    const classification=list.find(r=>r.id==='research-question-dark-pattern-classification');
    if(classification)classification.body=sectionParts(classification).map(block=>{
      if(heading(block)!=='Potel-Saville、Da Rocha｜From Dark Patterns to Fair Patterns? Usable Taxonomy to Contribute Solving the Issue with Countermeasures')return block;
      if(get(block,'页位')==='paper-e25-s0840/12')block=put(block,'页位','paper-e25-s0840/11');
      if(get(block,'出处')==='2024，PDF 第 12 页')block=put(block,'出处','2024，PDF 第 11 页');
      const summary=get(block,'整理');if(summary==='图1逐项映射学术与监管分类至七组方案，图表已核读；这种对应是作者分析，不能当成各监管机构对新分类的共同认可。')block=put(block,'整理','作者将现有学术与监管分类加以映射，提出七类暗黑模式，并为各类设计对应的公平模式。');
      return block;
    }).join('\n\n');
    for(const fix of DATA.questionQuotes||[]){
      const r=list.find(x=>x.id===fix.id);if(!r)continue;
      r.body=sectionParts(r).map(block=>{
        if(heading(block)!==fix.source||get(block,'原文')!==fix.old)return block;
        block=put(block,'原文',fix.quote);
        if(get(block,'页位'))block=put(block,'页位',fix.location);
        if(get(block,'出处'))block=put(block,'出处',fix.place);
        return block;
      }).join('\n\n');
    }
    for(const fix of DATA.concepts){
      const r=list.find(x=>x.id===fix.id);if(!r)continue;
      r.body=String(r.body||'').split(/\n+(?=【文献】)/).map(block=>{
        if(!block.includes('annotation='+fix.annotation))return block;
        if(get(block,'划线')!==fix.old)return block;
        return put(block,'划线',fix.quote);
      }).join('\n\n');
    }
    for(const item of DATA.legalReview||[]){
      move(list,item.from,item.to,item.source,block=>{
        for(const key of ['原文','整理','出处','页位'])if(item[key]&&get(block,key)===item[key].old)block=put(block,key,item[key].new);
        return block;
      });
    }
    function mergeQuestion(fromID,toID){
      const old=list.find(r=>r.id===fromID),target=list.find(r=>r.id===toID);
      if(!old||!target||old.deleted||target.deleted)return;
      for(const block of sectionParts(old)){const source=heading(block);if(source)move(list,fromID,toID,source);}
      const remaining=sectionParts(old);
      if(remaining.length&&remaining.every(block=>!heading(block))){
        const preserved='【文献】个人整理\n【整理】'+remaining.join('\n\n');
        if(!sectionParts(target).some(block=>block===preserved))target.body=[target.body,preserved].filter(Boolean).join('\n\n');
        old.body='';
      }
      target.saved=target.saved||old.saved;
      if(!sectionParts(old).length)old.deleted=true;
    }
    mergeQuestion('research-question-n23-renewal','research-question-n23-cancellation');
    mergeQuestion('question-a25-deletionoutcomes','question-a25-deletionmodality');
    mergeQuestion('question-d25-consumeridentity','question-d25-legalpatchwork');
    const retitle={
      'research-question-n23-cancellation':['如何判断订阅与取消流程给消费者造成的负担？','如何保障消费者对自动续费的选择与退出？'],
      'question-a25-deletionmodality':['账户删除权是否在不同设备和使用能力之间同样可行？','账户删除流程应如何保障用户行使删除权？'],
      'question-d25-legalpatchwork':['欧盟不同法律的适用条件能否覆盖暗黑模式造成的损害？','欧盟不同法律怎样规制暗黑模式，各自适用范围是什么？'],
      'research-question-consumer-reconsideration':['界面影响了消费者的同意，消费者能否重新选择？','暗黑模式影响消费者同意后，能否撤销交易或重新选择？']
    };
    for(const [id,[oldTitle,newTitle]] of Object.entries(retitle)){const r=list.find(x=>x.id===id);if(r&&r.title===oldTitle)r.title=newTitle;}
    for(const fix of DATA.finalFixes||[]){
      const r=list.find(x=>x.id===fix.id);if(!r||r.deleted||typeof r[fix.field]!=='string'||!r[fix.field].includes(fix.old))continue;
      r[fix.field]=r[fix.field].replace(fix.old,fix.new);
    }
    return list;
  }
  function references(refs,hasPaper){
    for(const paper of Object.keys(refs))refs[paper]=[...new Set((refs[paper]||[]).flatMap(id=>id===retired?(hasPaper(paper,merged)?[merged]:[]):[id]))];
    const edits={
      'paper-d25-c029':[['research-question-dark-pattern-measurement'],['question-d25-legislativehistory']],
      'paper-f25-s0071':[['research-question-user-recognition'],['example-f25-catalog9']],
      'paper-f25-c022':[['research-question-user-recognition'],['question-f25-substitution9']],
      'paper-n25-c011':[['research-question-n23-autonomy'],[merged]],
      'paper-n23-c021':[['research-question-digital-power-regulation'],['research-question-multidimensional-digital-power']],
      'paper-a25-c023':[['research-question-digital-power-regulation'],['research-question-multidimensional-digital-power']],
      'paper-n23-s0491':[['research-question-platform-duty-liability'],['question-n23-c032-qec75wsu']],
      'paper-d25-s0868':[['research-question-platform-duty-liability'],['research-question-ucpd-classification']]
    };
    Object.assign(edits,{
      'paper-n23-c021':[['research-question-ucpd-classification','research-question-digital-power-regulation'],['question-d25-legalpatchwork','research-question-multidimensional-digital-power']],
      'paper-n23-s0065':[['research-question-ucpd-classification'],['question-d25-legalpatchwork']],
      'paper-e25-s0362':[['research-question-ucpd-classification'],['question-d25-legalpatchwork']],
      'paper-n23-s0038':[['research-question-ucpd-classification'],['question-d25-publicprivateenforce']],
      'paper-n25-c011':[['research-question-ucpd-classification','research-question-n23-autonomy'],['research-question-consumer-reconsideration',merged]],
      'paper-n25-s0004':[['research-question-ucpd-classification'],['research-question-consumer-reconsideration']],
      'paper-d25-s0868':[['research-question-ucpd-classification','research-question-platform-duty-liability'],['question-d25-fairnesstransparency']]
    });
    const redirects={'research-question-n23-renewal':'research-question-n23-cancellation','question-a25-deletionoutcomes':'question-a25-deletionmodality','question-d25-consumeridentity':'question-d25-legalpatchwork'};
    for(const paper of Object.keys(refs))refs[paper]=[...new Set((refs[paper]||[]).flatMap(id=>redirects[id]?(hasPaper(paper,redirects[id])?[redirects[id]]:[]):[id]))];
    for(const [paper,[drop,add]] of Object.entries(edits))if(refs[paper])refs[paper]=[...new Set([...refs[paper].filter(id=>!drop.includes(id)||hasPaper(paper,id)),...add.filter(id=>hasPaper(paper,id))])];
  }
  return {apply,references,redirect:id=>({'research-question-n23-renewal':'research-question-n23-cancellation','question-a25-deletionoutcomes':'question-a25-deletionmodality','question-d25-consumeridentity':'question-d25-legalpatchwork',[retired]:merged}[id]||id)};
})();
