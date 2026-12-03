export function studyPage(
	files,
	soraBase64,
	course = {
		title: "Matemática Elementar",
		slug: "elementar",
		storageKey: "elementar-v2-posicao",
		intro:
			"Três unidades, 60 passos e 1.020 telas para explorar ideias, testar hipóteses e construir argumentos.",
		units: [
			"Fundamentos e álgebra",
			"Polinômios e funções",
			"Funções, trigonometria e matrizes",
		],
		notice:
			"Versão reescrita em 12/11/2026. Referência curricular: acervo unificado IMD1001 P1/P2/P3 de 2025.2 fornecido pelo estudante. Texto, exemplos, figuras e questões autorais. Esta sequência não é uma prova oficial; as exclusões de 2025.2 não são garantidas para outras ofertas.",
	},
) {
	const payload = JSON.stringify(files).replaceAll("<", "\\u003c");
	const options = course.units
		.map(
			(unit, index) =>
				`<option value="${index + 1}">${index + 1} · ${unit}</option>`,
		)
		.join("");
	return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${course.title} · 60 passos</title>
<style>
@font-face{font-family:Sora;src:url(data:font/woff2;base64,${soraBase64}) format("woff2");font-style:normal;font-weight:100 800;font-display:swap}h1,h2,h3{font-family:Sora,system-ui,sans-serif}
:root{color-scheme:light;--ink:#18213a;--muted:#57607b;--line:#c8ccda;--accent:#493ab0;--paper:#fff;--base:#f3f4f8;font-family:system-ui,sans-serif;color:var(--ink);background:var(--base);font-size:18px;line-height:1.7}
*{box-sizing:border-box}body{margin:0}a{color:var(--accent)}header,main,footer{max-width:960px;margin:auto;padding:24px}header{padding-bottom:8px}h1{font-size:clamp(1.65rem,4vw,2.3rem);line-height:1.2;letter-spacing:-.025em;margin:0 0 16px}h2{font-size:1.45rem;line-height:1.35;margin-top:0}h3{font-size:1.08rem}p{max-width:73ch;margin:0 0 1.2em}.intro{color:var(--muted)}nav{display:flex;gap:16px;flex-wrap:wrap;margin:24px 0}label{display:block;font-weight:650}select,button{font:inherit;border:1px solid var(--line);border-radius:8px;padding:10px 14px;min-height:48px;background:white;color:var(--ink)}select{width:100%;max-width:100%}.select-step{flex:1;min-width:0}button{cursor:pointer}button.primary{background:var(--accent);color:white;border-color:var(--accent)}button:disabled{opacity:.5;cursor:default}:focus-visible{outline:3px solid #b65c18;outline-offset:4px}.position{color:var(--muted);font-size:.9rem}article{background:var(--paper);padding:clamp(20px,5vw,42px);border:1px solid var(--line);border-radius:12px;overflow-wrap:anywhere}figure{margin:24px 0}img{width:100%;height:auto;display:block}figcaption{font-size:.86rem;color:var(--muted);margin-top:10px}fieldset{border:0;padding:0;margin:0 0 20px;min-width:0}legend{font-weight:650;margin-bottom:18px}label.choice{font-weight:400;display:flex;gap:12px;border:1px solid var(--line);border-radius:8px;padding:14px;margin-bottom:12px;align-items:baseline;cursor:pointer}input[type=radio]{accent-color:var(--accent);min-width:18px;min-height:18px}label.choice:has(input:checked){border-color:var(--accent);background:#f0edff}.actions{display:flex;gap:14px;justify-content:space-between;margin-top:24px;flex-wrap:wrap}.feedback{margin-top:22px;padding:18px;background:#f1f3fa;border-radius:8px}.feedback strong{display:block}details{margin:18px 0}summary{cursor:pointer;font-weight:650}table{border-collapse:collapse;width:100%;font-size:.92rem}th,td{border:1px solid var(--line);padding:12px;text-align:left;vertical-align:top}th{width:24%}.small{font-size:.84rem;color:var(--muted)}.skip{position:absolute;left:-10000px}.skip:focus{left:16px;top:16px;background:white;padding:12px}.notice{border-top:1px solid var(--line);padding-top:16px}#screen-title{scroll-margin-top:24px}footer{font-size:.84rem;color:var(--muted)}@media(max-width:560px){header,main,footer{padding:16px}nav{display:block}nav>div{margin-bottom:14px}article{padding:20px}table,tbody,tr,th,td{display:block}th{width:100%;border-bottom:0}tr+tr{margin-top:12px}.actions button{flex:1}.position{font-size:.84rem}}@media print{nav,.actions,.skip{display:none}article{border:0;padding:0}body{background:white}}
</style></head><body>
<a href="#screen-title" class="skip">Ir para a tela de estudo</a>
<header><h1>${course.title}</h1><p class="intro">${course.intro}</p><p class="small">Leitor independente para estudo e autocorreção. Funciona sem conexão; não registra XP ou notas no aplicativo. O último ponto lido fica neste navegador quando o armazenamento está disponível.</p>
${course.trailHref ? `<p><a href="${course.trailHref}">Voltar à trilha</a></p>` : ""}
<nav aria-label="Escolher conteúdo"><div><label for="unit">Unidade</label><select id="unit">${options}</select></div><div class="select-step"><label for="step">Passo</label><select id="step"></select></div></nav></header>
<main><p id="position" class="position" aria-live="polite"></p><article id="screen"></article><div class="actions"><button id="prev" type="button">← Voltar</button><button id="next" type="button" class="primary">Continuar →</button></div><p id="end" role="status"></p></main>
<footer><p class="notice">${course.notice}</p><p>Para revisar: tente antes de consultar a resposta, explique uma condição de validade e refaça um exemplo sem olhar.</p></footer>
<script id="course-data" type="application/json">${payload}</script>
<script>
"use strict";
const files=JSON.parse(document.getElementById("course-data").textContent);
const unit=document.getElementById("unit"),step=document.getElementById("step"),screen=document.getElementById("screen");
let point=0,page=0;const responses=new Map();
try{const p=JSON.parse(localStorage.getItem(${JSON.stringify(course.storageKey)}));if(p&&Number.isInteger(p.point)&&p.point>=0&&p.point<60&&Number.isInteger(p.page)&&p.page>=0&&p.page<17){point=p.point;page=p.page;}}catch{}
const target=location.hash.match(/^#passo-([0-9]+)(?:-tela-([0-9]+))?$/);if(target){const p=Number(target[1])-1,s=Number(target[2]||1)-1;if(p>=0&&p<60&&s>=0&&s<17){point=p;page=s;}}
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
function blocks(values,parent){for(const b of values){if(b.tipo==="texto")parent.append(el("p",b.texto));else if(b.tipo==="formula"){const wrap=el("div");wrap.style.overflowX="auto";wrap.tabIndex=0;const math=document.createElementNS("http://www.w3.org/1998/Math/MathML","math");math.setAttribute("display","block");math.setAttribute("aria-label",b.leitura);const mtext=document.createElementNS("http://www.w3.org/1998/Math/MathML","mtext");mtext.textContent=b.termos.map(t=>t.valor).join(" ");math.append(mtext);wrap.append(math);parent.append(wrap,el("p",b.leitura));}else if(b.tipo==="titulo")parent.append(el("h3",b.texto));else if(b.tipo==="imagem"){const f=el("figure"),img=el("img");img.src=b.src.replace("/materiais/${course.slug}/","./");img.alt=b.alt;img.width=b.largura;img.height=b.altura;f.append(img,el("figcaption",b.legenda||b.alt));parent.append(f);}else if(b.tipo==="diagrama"){const t=el("table"),caption=el("caption",b.legenda);t.append(caption);for(const r of b.dados.linhas){const tr=el("tr"),th=el("th",r.simbolo),td=el("td");th.scope="row";td.append(el("p",r.leitura),el("p",r.exemplo));tr.append(th,td);t.append(tr);}parent.append(t);}}}
function selectSteps(){unit.value=String(Math.floor(point/20)+1);step.replaceChildren();const start=(Number(unit.value)-1)*20;for(let i=start;i<start+20;i++){const option=el("option",(i+1)+" · "+files[i].atividades[0].titulo);option.value=String(i);step.append(option);}step.value=String(point);}
function draw(focus=false){const file=files[point],activity=file.atividades[0],entry=activity.questoes[page];screen.replaceChildren();document.getElementById("end").textContent="";const title=el("h2",entry.conteudo?.titulo||entry.questao?.enunciado);title.id="screen-title";title.tabIndex=-1;screen.append(title);document.getElementById("position").textContent="Unidade "+(Math.floor(point/20)+1)+" · Passo "+(point+1)+" de 60 · Tela "+(page+1)+" de 17";document.title=activity.titulo+" · ${course.title}";
if(entry.conteudo)blocks(entry.conteudo.blocos,screen);
const q=entry.questao;if(q?.tipo==="passo-a-passo"){q.passos.forEach((s,i)=>{const d=el("details"),summary=el("summary",(i+1)+". "+s.titulo);d.append(summary);blocks(s.blocos,d);screen.append(d);});}
else if(q){const key=point+":"+page,form=el("form"),fieldset=el("fieldset"),legend=el("legend","Escolha uma alternativa e confira seu raciocínio.");fieldset.append(legend);for(const a of q.alternativas){const label=el("label"),input=el("input");label.className="choice";input.type="radio";input.name="answer";input.value=a.id;input.required=true;input.checked=responses.get(key)===a.id;label.append(input,el("span",a.texto));fieldset.append(label);}const check=el("button","Conferir resposta");check.type="submit";check.className="primary";const feedback=el("div");feedback.setAttribute("aria-live","polite");form.append(fieldset,check,feedback);const answer=(value)=>{feedback.replaceChildren();feedback.className="feedback";feedback.append(el("strong",value===q.gabarito?"Isso mesmo.":"Vamos revisar esse ponto."),el("p",q.explicacao),el("p","Resposta: "+q.alternativas.find(a=>a.id===q.gabarito).texto));};form.addEventListener("submit",e=>{e.preventDefault();const value=new FormData(form).get("answer");if(!value)return;responses.set(key,value);answer(value);});screen.append(form);if(responses.has(key))answer(responses.get(key));}
document.getElementById("prev").disabled=point===0&&page===0;document.getElementById("next").textContent=point===59&&page===16?"Concluir leitura":"Continuar →";selectSteps();try{localStorage.setItem(${JSON.stringify(course.storageKey)},JSON.stringify({point,page}));}catch{}if(focus){title.focus();title.scrollIntoView({block:"start"});}}
unit.addEventListener("change",()=>{point=(Number(unit.value)-1)*20;page=0;draw(true);});step.addEventListener("change",()=>{point=Number(step.value);page=0;draw(true);});document.getElementById("prev").addEventListener("click",()=>{if(page>0)page--;else if(point>0){point--;page=16;}draw(true);});document.getElementById("next").addEventListener("click",()=>{if(page<16)page++;else if(point<59){point++;page=0;}else{document.getElementById("end").textContent="Leitura concluída. Retome os pontos que exigiram consulta e escreva uma solução discursiva por unidade.";return;}draw(true);});window.addEventListener("hashchange",()=>{const t=location.hash.match(/^#passo-([0-9]+)(?:-tela-([0-9]+))?$/);if(t){const p=Number(t[1])-1,s=Number(t[2]||1)-1;if(p>=0&&p<60&&s>=0&&s<17){point=p;page=s;draw(true);}}});draw();
</script></body></html>`;
}
