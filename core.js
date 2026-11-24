'use strict';
window.AtlasCore = (() => {
  const kinds = ['type','case','paper','law','note'];
  const text = (value, max = 50000) => typeof value === 'string' ? value.slice(0,max) : '';
  const safeURL = value => { try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Remove retired editorial text from older browser records and imports, preserving personal additions.
  const retiredNotes = new Map([
    ['law-renewal', {body: ["版本提示：本条作为历史公布文本收录；用于正式写作前复核现行版本。", ""], sourceNote: ["已找到官方公布文本；待复核修订沿革和现行条号，不标为已确认现行。", ""]}],
    ['law-n23-s0756-msdk8lbw', {body: ["作为立法沿革收录，引用现行规则时另查最终文本。", ""]}],
    ['example-n23-s0038-k5gwze88', {body: ["样本和问卷回查 PR-1。", ""]}],
    ['research-question-n23-privacy-gap', {body: ["原研究的实验条件及其在隐私界面的适用性需回查。", ""]}],
    ['paper-light', {note: ["作为待精读文献，阅读后补充方法、页码和对论文的启发。", ""], sourceNote: ["核对 SSRN 索引摘要和芝加哥大学作者书目；SSRN 页面直接读取受限，未逐页阅读全文。", ""]}],
    ['case-epic', {sourceNote: ["核对范围：FTC 新闻稿；未在本库逐页审阅命令全文。", ""]}],
    ['case-vonage', {sourceNote: ["核对范围为 FTC 公开页面。", ""]}],
    ['paper-scale', {sourceNote: ["核对标题、作者和摘要；不是全文阅读笔记。", ""]}],
    ['paper-consent', {sourceNote: ["核对 arXiv 标题、作者与摘要；未完成全文精读。", ""]}],
    ['law-ecommerce', {sourceNote: ["已核对官方公布条文；日期为法律通过日。具体适用与后续修订需在引用时复核。", "日期为法律通过日。"]}],
    ['law-dsa', {sourceNote: ["已核对 EUR-Lex 索引呈现的第 25 条；网页直接读取触发验证，尚未在本库保存完整官方文本。", ""]}],
    ['research-question-digital-power-regulation', {sourceNote: ["根据 Zotero 中标记为“知识库”的第 18 页内容整理，并核对第 18—19 页原文。", "第 18—19 页。"]}],
  ]);
  const retiredReviewTags = new Set(['待核验','已核验','未核验','待核对','已核对','来源已核对','待核查','已核查','待复核','已复核','待核实','已核实']);
  function recordText(record, field) {
    const value = text(record[field]);
    const edit = retiredNotes.get(record.id)?.[field];
    if (!edit || !value.includes(edit[0])) return value;
    return value.replaceAll(edit[0], edit[1]).replace(/\n{3,}/g, '\n\n').trimEnd();
  }
  function normalize(record) {
    if (!record || typeof record !== 'object' || !kinds.includes(record.kind) || typeof record.id !== 'string' || !record.id.trim() || record.id.length > 200 || typeof record.title !== 'string' || !record.title.trim()) throw new Error('每个条目须包含有效的 id、类别与标题。');
    if (record.url && !safeURL(record.url)) throw new Error('来源链接须以 http:// 或 https:// 开头。');
    if (record.wikiURL && !safeURL(record.wikiURL)) throw new Error('百科链接须以 http:// 或 https:// 开头。');
    if (record.date && !/^\d{4}-\d{2}-\d{2}$/.test(record.date)) throw new Error('日期须使用 YYYY-MM-DD 格式。');
    const list = key => Array.isArray(record[key]) ? [...new Set(record[key].filter(v => typeof v === 'string').map(v=>v.trim().slice(0,200)).filter(Boolean))] : [];
    return {id:record.id,kind:record.kind,...(record.kind==='paper' && record.language?{language:text(record.language,80).trim()}:{}),title:record.title.trim().slice(0,500),en:text(record.en,1500),summary:text(record.summary,3000),body:recordText(record,'body'),patterns:list('patterns'),tags:list('tags').filter(tag=>!retiredReviewTags.has(tag)),exampleTopics:Array.isArray(record.exampleTopics)?list('exampleTopics'):null,region:text(record.region,200)||'未标注',date:text(record.date,10),source:text(record.source,1000),url:safeURL(record.url),sourceNote:recordText(record,'sourceNote'),note:recordText(record,'note'),aliases:text(record.aliases,1500),english:text(record.english,1500),discipline:text(record.discipline,500),wikiURL:safeURL(record.wikiURL),questionCategory:text(record.questionCategory,100),conceptCategory:text(record.conceptCategory,100),conceptEdition:record.conceptEdition===1?1:0,conceptMetaVersion:record.conceptMetaVersion===2?2:record.conceptMetaVersion===1?1:0,questionTidyVersion:record.questionTidyVersion===1?1:0,questionMergeVersion:record.questionMergeVersion===1?1:0,exampleTitleVersion:record.exampleTitleVersion===3?3:record.exampleTitleVersion===2?2:record.exampleTitleVersion===1?1:0,exampleEnrichmentVersion:record.exampleEnrichmentVersion===1?1:0,isolaMergeVersion:record.isolaMergeVersion===1?1:0,grayMappingMergeVersion:record.grayMappingMergeVersion===1?1:0,ningMergeVersion:record.ningMergeVersion===1?1:0,readingNovVersion:record.readingNovVersion===1?1:0,dingXueMergeVersion:record.dingXueMergeVersion===1?1:0,yangMergeVersion:record.yangMergeVersion===1?1:0,chengMergeVersion:record.chengMergeVersion===1?1:0,zhuMergeVersion:record.zhuMergeVersion===1?1:0,visual:['cancel','check','visual','timer','cost','forced'].includes(record.visual)?record.visual:'visual',saved:record.saved===true,deleted:record.deleted===true,updated:text(record.updated,50)};
  }
  function parseBackup(raw) {
    const parsed = JSON.parse(raw);
    if (parsed?.format !== 'choice-atlas' || parsed.version !== 1 || !Array.isArray(parsed.records)) throw new Error('请选择有效的知识库 JSON 备份。');
    const records = parsed.records.map(normalize);
    if(new Set(records.map(r=>r.id)).size !== records.length) throw new Error('备份中存在重复 id，未导入任何条目。');
    return records;
  }
  function filterRecords(records, state) {
    const q=(state.query||'').trim().toLocaleLowerCase();
    return records.filter(r => !r.deleted && !(state.view==='all'&&r.kind==='type') && (state.view==='issue'?r.kind==='note'&&r.tags.includes('研究问题'):state.view==='example'?r.kind==='note'&&r.tags.includes('实例'):state.view==='concept'?r.kind==='note'&&r.tags.includes('概念'):state.view==='saved'?r.saved:!kinds.includes(state.view)||r.kind===state.view) && (!state.exampleType||r.tags.includes(state.exampleType)) && (!state.topic||(state.view==='example'?(state.topic==='未分类'?!r.exampleTopics?.length:(r.exampleTopics||[]).includes(state.topic)||r.tags.includes(state.topic)):r.tags.includes(state.topic)||(state.view==='concept'&&r.discipline===state.topic))) && (!state.region||r.region===state.region) && (!state.pattern||r.patterns.includes(state.pattern)) && (!q||[r.title,r.en,r.aliases,r.english,r.discipline,r.summary,r.body,r.note,r.source,...r.tags,...r.patterns].join(' ').toLocaleLowerCase().includes(q))).sort((a,b)=>state.sort==='title'?a.title.localeCompare(b.title,'zh-CN'):state.sort==='oldest'?(a.date||'').localeCompare(b.date||''):(b.date||'').localeCompare(a.date||''));
  }
  return {kinds,safeURL,escape,normalize,parseBackup,filterRecords};
})();
