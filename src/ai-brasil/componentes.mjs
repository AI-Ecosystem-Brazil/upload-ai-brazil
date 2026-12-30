// Este módulo recebe createElement do React e também pode ser renderizado para HTML estático.
import { groups, sites, plans } from './catalogo.mjs';

export const ring = sites.filter(s => s.ring);
export function neighbors(id) {
  const index = ring.findIndex(s => s.id === id);
  if (index === -1) throw new Error('Página ausente do anel. Verifique o identificador em catalogo.mjs.');
  return { index, current: ring[index], prev: ring.at(index - 1), next: ring[(index + 1) % ring.length] };
}

export function makeComponents(h) {
  const path = {
    prev: 'M20 12H4m7-7-7 7 7 7', next: 'M4 12h16m-7-7 7 7-7 7',
    up: 'M12 20V4m-7 7 7-7 7 7', open: 'M5 19 19 5M6 5h13v13',
    down: 'm6 9 6 6 6-6',
    account: 'M14 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 7v6m-3-3h6',
    book: 'M12 6Q8 2 2 4v15q6-2 10 1 4-3 10-1V4Q16 2 12 6v14',
    podium: 'm3 10 17-7v16L3 13zm5 5 2 6H6l-2-7M16 5v12',
    network: 'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0m14 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 18h8M6.5 15.4 10.5 8m3 0 4 7.4'
  };
  const icon=(key,size=20)=>h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:path[key]}));
  const number=i=>String(i).padStart(2,'0');
  function mark(colored=false) {
    return h('img',{className:'aib-mark',src:'/ai-brasil/marca-'+(colored?'memberships':'branca')+'.webp',
      width:2048,height:684,alt:'Ecossistema AI Brasil',loading:colored?'lazy':'eager'});
  }
  function orbit(index) {
    const a = 2*Math.PI*index/ring.length;
    return h('svg',{className:'aib-mini',width:26,height:26,viewBox:'0 0 32 32',fill:'none','aria-hidden':true},
      h('circle',{cx:16,cy:16,r:12.5,stroke:'currentColor',strokeWidth:2,strokeDasharray:'1.6 2.1'}),
      h('circle',{cx:16+12.5*Math.sin(a),cy:16-12.5*Math.cos(a),r:3.25,fill:'currentColor'}),
      h('circle',{cx:16,cy:16,r:6,stroke:'currentColor',strokeWidth:1.4}));
  }
  function directory(site) {
    return h('div',{className:'aib-groups'},...groups.map((title,i)=>
      h('section',{key:title,className:'aib-group'},
        h('h3',null,title),
        h('ul',null,...sites.filter(s=>s.group===i).map(s=>
          h('li',{key:s.id},h('a',{href:s.url,'aria-current':s.id===site?'page':undefined,'data-aib-id':s.id},s.name)))))));
  }
  function AnelDeLinks({site}) {
    const {current,index,prev,next}=neighbors(site);
    const direction=(to,label,key)=>h('a',{href:to.url,rel:key,'aria-label':label+' · '+to.name,title:to.name,className:'aib-arrow','data-aib-id':to.id},
      icon(key,18),h('span',null,label));
    return h('nav',{className:'aib aib-ring',id:'aib-topo','aria-label':'Anel de Links do Ecossistema AI Brasil'},
      h('div',{className:'aib-wrap aib-row'},
        h('a',{href:'https://ai.eco.br/',className:'aib-home'},mark()),
        h('div',{className:'aib-directions'},
          direction(prev,'Anterior','prev'),
          h('div',{className:'aib-current'},h('span',{className:'aib-pos'},number(index+1)+' / '+number(ring.length)),h('strong',null,current.name)),
          direction(next,'Próxima','next')),
        h('a',{href:'#aib-adesao',className:'aib-participate'},'Participar',icon('down',16)),
        h('details',{className:'aib-explore'},
          h('summary',null,orbit(index),'Anel de Links',icon('down',15)),
          h('div',{className:'aib-drop'},h('div',{className:'aib-wrap'},directory(site),
            h('a',{className:'aib-toc',href:'#aib-mapa'},'Mapa do Ecossistema',icon('down',16)))))));
  }
  function Memberships() {
    return h('section',{className:'aib aib-offers',id:'aib-adesao','aria-labelledby':'aib-adesao-titulo'},
      h('div',{className:'aib-wrap'},h('div',{className:'aib-section-head'},h('h2',{id:'aib-adesao-titulo'},'Como você quer participar?'),mark(true)),
        h('div',{className:'aib-cards'},...plans.map((p,i)=>
          h('a',{key:p.name,href:p.url,className:'aib-card','data-aib-plan':String(i),'aria-label':p.name+' · '+p.cycle+' — '+p.cta},
            h('div',{className:'aib-card-top'},icon(['account','book','podium','network'][i],29),h('span',null,p.cycle)),
            h('h3',null,p.name),h('p',null,p.description),
            h('span',{className:'aib-cta'},p.cta,icon('open',17)))))));
  }
  function MapaDoEcossistema({site}) {
    return h('nav',{className:'aib aib-map',id:'aib-mapa','aria-label':'Mapa do Ecossistema AI Brasil'},
      h('div',{className:'aib-wrap'},
        h('div',{className:'aib-section-head'},h('h2',null,'Mapa do Ecossistema'),h('a',{href:'#aib-topo',className:'aib-toplink'},'Voltar ao topo',icon('up',16))),
        directory(site),
        h('div',{className:'aib-end'},h('a',{className:'aib-portal',href:'https://ai.eco.br/'},mark(),h('span',null,'ai.eco.br',icon('open',15))),
        h('a',{href:'#aib-adesao'},'Cadastro e memberships',icon('up',16)))));
  }
  return { AnelDeLinks, Memberships, MapaDoEcossistema };
}
