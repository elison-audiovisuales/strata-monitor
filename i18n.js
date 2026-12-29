/* Strata Monitor — i18n. Cadenas de UI en 6 idiomas. */
const LANGS=[["es","Español"],["en","English"],["zh","中文"],["fr","Français"],["pt","Português"],["it","Italiano"]];
const I18N={
es:{
gear_title:"Configuración de conexión",pill_gen:"GENERANDO",pill_idle:"EN ESPERA",requests:"peticiones",
throughput:"Rendimiento",max:"máx",med:"med",min:"mín",samples:"muestras",
neural:"Red neuronal",cache:"caché",model_state:"Estado del modelo",last:"última",
st_last_dash:"última: —",st_last_tok:"última {a} tok a {b} t/s",
sp_idle:"Inactivo",sp_unloaded:"Descargado",sp_reading:"Leyendo",sp_generating:"Generando",sp_queued:"En cola",sp_error:"Error",
st_engine_off:"Motor del modelo apagado",st_queued:"{n} en cola",st_waiting:"Esperando petición",st_reading:"Leyendo el prompt…",st_generating:"Generando…",st_engine_error:"Error del motor",st_no_conn:"Sin conexión con el motor",
vram_free:"VRAM libre",current_usage:"uso actual",ram_sub:"de {a} GiB · {b}% usada",vram_sub:"de {a} MiB · {b} experts",vram_sub_tot:"de {a} MiB",
traffic:"Tráfico",connection:"Conexión",monitor_url_desc:"URL del monitor (el PC donde corre Strata)",test:"Probar",save:"Guardar",close:"Cerrar",
testing:"probando…",connected:"conectado",invalid_resp:"respuesta inválida",no_conn:"sin conexión",err_engine:"⚠ sin conexión con el motor",
history:"histórico",card_word:"Tarjeta",accumulating:"acumulando histórico…",request_detail:"Petición · detalle",d_time:"Hora",d_completion:"Completión",d_speed:"Velocidad",
top_procs:"Top procesos",querying:"consultando…",no_data:"sin datos",ram_system:"RAM (sistema)",no_response:"sin respuesta del monitor",
neural_paused:"Red neuronal · en pausa",d_expert_cache:"Caché expertos",resume_hint:"clic de nuevo en la tarjeta para reanudar",traffic_all:"Tráfico · todas",no_requests:"sin peticiones",lang_label:"Idioma"
},
en:{
gear_title:"Connection settings",pill_gen:"GENERATING",pill_idle:"IDLE",requests:"requests",
throughput:"Throughput",max:"max",med:"avg",min:"min",samples:"samples",
neural:"Neural network",cache:"cache",model_state:"Model state",last:"last",
st_last_dash:"last: —",st_last_tok:"last {a} tok at {b} t/s",
sp_idle:"Idle",sp_unloaded:"Unloaded",sp_reading:"Reading",sp_generating:"Generating",sp_queued:"Queued",sp_error:"Error",
st_engine_off:"Model engine off",st_queued:"{n} queued",st_waiting:"Waiting for request",st_reading:"Reading prompt…",st_generating:"Generating…",st_engine_error:"Engine error",st_no_conn:"No connection to the engine",
vram_free:"Free VRAM",current_usage:"current usage",ram_sub:"of {a} GiB · {b}% used",vram_sub:"of {a} MiB · {b} experts",vram_sub_tot:"of {a} MiB",
traffic:"Traffic",connection:"Connection",monitor_url_desc:"Monitor URL (the PC where Strata runs)",test:"Test",save:"Save",close:"Close",
testing:"testing…",connected:"connected",invalid_resp:"invalid response",no_conn:"no connection",err_engine:"⚠ no connection to the engine",
history:"history",card_word:"Card",accumulating:"accumulating history…",request_detail:"Request · detail",d_time:"Time",d_completion:"Completion",d_speed:"Speed",
top_procs:"Top processes",querying:"querying…",no_data:"no data",ram_system:"RAM (system)",no_response:"no response from the monitor",
neural_paused:"Neural network · paused",d_expert_cache:"Expert cache",resume_hint:"click the card again to resume",traffic_all:"Traffic · all",no_requests:"no requests",lang_label:"Language"
},
zh:{
gear_title:"连接设置",pill_gen:"生成中",pill_idle:"空闲",requests:"请求",
throughput:"吞吐量",max:"最大",med:"平均",min:"最小",samples:"样本",
neural:"神经网络",cache:"缓存",model_state:"模型状态",last:"上次",
st_last_dash:"上次：—",st_last_tok:"上次 {a} tok · {b} t/s",
sp_idle:"空闲",sp_unloaded:"未加载",sp_reading:"读取中",sp_generating:"生成中",sp_queued:"排队中",sp_error:"错误",
st_engine_off:"模型引擎已关闭",st_queued:"{n} 排队中",st_waiting:"等待请求",st_reading:"读取提示词…",st_generating:"生成中…",st_engine_error:"引擎错误",st_no_conn:"无法连接引擎",
vram_free:"可用显存",current_usage:"当前使用率",ram_sub:"共 {a} GiB · 已用 {b}%",vram_sub:"共 {a} MiB · {b} 专家",vram_sub_tot:"共 {a} MiB",
traffic:"流量",connection:"连接",monitor_url_desc:"监控 URL（运行 Strata 的电脑）",test:"测试",save:"保存",close:"关闭",
testing:"测试中…",connected:"已连接",invalid_resp:"响应无效",no_conn:"无连接",err_engine:"⚠ 无法连接引擎",
history:"历史",card_word:"卡片",accumulating:"正在积累历史…",request_detail:"请求 · 详情",d_time:"时间",d_completion:"completion",d_speed:"速度",
top_procs:"进程排名",querying:"查询中…",no_data:"无数据",ram_system:"内存（系统）",no_response:"监控无响应",
neural_paused:"神经网络 · 已暂停",d_expert_cache:"专家缓存",resume_hint:"再次点击卡片以恢复",traffic_all:"流量 · 全部",no_requests:"无请求",lang_label:"语言"
},
fr:{
gear_title:"Paramètres de connexion",pill_gen:"GÉNÉRATION",pill_idle:"EN ATTENTE",requests:"requêtes",
throughput:"Débit",max:"max",med:"moy",min:"min",samples:"échantillons",
neural:"Réseau de neurones",cache:"cache",model_state:"État du modèle",last:"dernière",
st_last_dash:"dernière : —",st_last_tok:"dernière {a} tok à {b} t/s",
sp_idle:"Inactif",sp_unloaded:"Déchargé",sp_reading:"Lecture",sp_generating:"Génération",sp_queued:"En file",sp_error:"Erreur",
st_engine_off:"Moteur du modèle éteint",st_queued:"{n} en file",st_waiting:"En attente de requête",st_reading:"Lecture du prompt…",st_generating:"Génération…",st_engine_error:"Erreur du moteur",st_no_conn:"Pas de connexion au moteur",
vram_free:"VRAM libre",current_usage:"utilisation act.",ram_sub:"sur {a} GiB · {b}% utilisée",vram_sub:"sur {a} MiB · {b} experts",vram_sub_tot:"sur {a} MiB",
traffic:"Trafic",connection:"Connexion",monitor_url_desc:"URL du moniteur (le PC où tourne Strata)",test:"Tester",save:"Enregistrer",close:"Fermer",
testing:"essai…",connected:"connecté",invalid_resp:"réponse invalide",no_conn:"pas de connexion",err_engine:"⚠ pas de connexion au moteur",
history:"historique",card_word:"Carte",accumulating:"accumulation de l'historique…",request_detail:"Requête · détail",d_time:"Heure",d_completion:"Completion",d_speed:"Vitesse",
top_procs:"Top processus",querying:"consulta…",no_data:"pas de données",ram_system:"RAM (système)",no_response:"pas de réponse du moniteur",
neural_paused:"Réseau de neurones · en pause",d_expert_cache:"Cache experts",resume_hint:"cliquez à nouveau sur la carte pour reprendre",traffic_all:"Trafic · tout",no_requests:"pas de requêtes",lang_label:"Langue"
},
pt:{
gear_title:"Configurações de conexão",pill_gen:"GERANDO",pill_idle:"EM ESPERA",requests:"pedidos",
throughput:"Desempenho",max:"máx",med:"méd",min:"mín",samples:"amostras",
neural:"Rede neural",cache:"cache",model_state:"Estado do modelo",last:"última",
st_last_dash:"última: —",st_last_tok:"última {a} tok a {b} t/s",
sp_idle:"Inativo",sp_unloaded:"Descarregado",sp_reading:"Lendo",sp_generating:"Gerando",sp_queued:"Na fila",sp_error:"Erro",
st_engine_off:"Motor do modelo desligado",st_queued:"{n} na fila",st_waiting:"Esperando pedido",st_reading:"Lendo o prompt…",st_generating:"Gerando…",st_engine_error:"Erro do motor",st_no_conn:"Sem conexão com o motor",
vram_free:"VRAM livre",current_usage:"uso atual",ram_sub:"de {a} GiB · {b}% usada",vram_sub:"de {a} MiB · {b} experts",vram_sub_tot:"de {a} MiB",
traffic:"Tráfego",connection:"Conexão",monitor_url_desc:"URL do monitor (o PC onde o Strata roda)",test:"Testar",save:"Salvar",close:"Fechar",
testing:"testando…",connected:"conectado",invalid_resp:"resposta inválida",no_conn:"sem conexão",err_engine:"⚠ sem conexão com o motor",
history:"histórico",card_word:"Cartão",accumulating:"acumulando histórico…",request_detail:"Pedido · detalhe",d_time:"Hora",d_completion:"Completión",d_speed:"Velocidade",
top_procs:"Top processos",querying:"consultando…",no_data:"sem dados",ram_system:"RAM (sistema)",no_response:"sem resposta do monitor",
neural_paused:"Rede neural · em pausa",d_expert_cache:"Cache de experts",resume_hint:"clique novamente no cartão para retomar",traffic_all:"Tráfego · todos",no_requests:"sem pedidos",lang_label:"Idioma"
},
it:{
gear_title:"Impostazioni di connessione",pill_gen:"GENERAZIONE",pill_idle:"IN ATTESA",requests:"richieste",
throughput:"Portata",max:"max",med:"med",min:"min",samples:"campioni",
neural:"Rete neurale",cache:"cache",model_state:"Stato del modello",last:"ultima",
st_last_dash:"ultima: —",st_last_tok:"ultima {a} tok a {b} t/s",
sp_idle:"Inattivo",sp_unloaded:"Scaricato",sp_reading:"Lettura",sp_generating:"Generazione",sp_queued:"In coda",sp_error:"Errore",
st_engine_off:"Motore del modello spento",st_queued:"{n} in coda",st_waiting:"In attesa di richiesta",st_reading:"Lettura del prompt…",st_generating:"Generazione…",st_engine_error:"Errore del motore",st_no_conn:"Nessuna connessione al motore",
vram_free:"VRAM libera",current_usage:"uso attuale",ram_sub:"di {a} GiB · {b}% usata",vram_sub:"di {a} MiB · {b} experts",vram_sub_tot:"di {a} MiB",
traffic:"Traffico",connection:"Connessione",monitor_url_desc:"URL del monitor (il PC su cui gira Strata)",test:"Prova",save:"Salva",close:"Chiudi",
testing:"prova…",connected:"connesso",invalid_resp:"risposta non valida",no_conn:"nessuna connessione",err_engine:"⚠ nessuna connessione al motore",
history:"storico",card_word:"Scheda",accumulating:"accumulo storico…",request_detail:"Richiesta · dettaglio",d_time:"Ora",d_completion:"Completamento",d_speed:"Velocità",
top_procs:"Top processi",querying:"consulta…",no_data:"nessun dato",ram_system:"RAM (sistema)",no_response:"nessuna risposta dal monitor",
neural_paused:"Rete neurale · in pausa",d_expert_cache:"Cache esperti",resume_hint:"clicca di nuovo sulla scheda per riprendere",traffic_all:"Traffico · tutti",no_requests:"nessuna richiesta",lang_label:"Lingua"
}
};
let LANG="es";
function t(k,v){let s=(I18N[LANG]&&I18N[LANG][k]);if(s==null)s=I18N.es[k];if(s==null)s=k;
  if(v)for(const p in v)s=s.split("{"+p+"}").join(v[p]);return s;}
function applyI18n(){document.documentElement.lang=LANG;
  document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=t(e.dataset.i18n);});
  document.querySelectorAll("[data-i18n-title]").forEach(e=>{e.title=t(e.dataset.i18nTitle);});
  document.querySelectorAll("[data-i18n-ph]").forEach(e=>{e.placeholder=t(e.dataset.i18nPh);});
  const ls=document.getElementById("langSel");if(ls)ls.value=LANG;
}
async function loadLang(base){try{const r=await fetch((base||"")+"/api/lang",{cache:"no-store"});const d=await r.json();
  if(d&&d.lang&&I18N[d.lang])LANG=d.lang;}catch(e){}applyI18n();}
async function syncLang(){
  try{const r=await fetch("/api/lang",{cache:"no-store"});const d=await r.json();
    if(d&&d.lang&&I18N[d.lang]&&d.lang!==LANG){LANG=d.lang;applyI18n();if(typeof tick==="function")tick();}}catch(e){}
}