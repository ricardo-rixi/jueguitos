import{A as Zf,B as Kf,C as Qf,E as gh,F as td,G as ed,H as nd,J as id,K as vh,L as sd,M as rd,N as ad,O as Rt,P as gt,Q as Kt,R as ms,S as Ge,T as od,U as ld,V as cd,W as hd,X as ud,Y as ia,a as Js,b as ds,c as ae,d as ta,e as Ff,f as zf,h as ph,i as Hf,j as kf,k as mh,l as Vf,o as Gf,p as Wf,q as qf,r as $f,s as _o,t as Xf,u as ea,v as na,w as jf,x as ps,y as Yf,z as Jf}from"./chunk-5IYFUSM4.js";import{a as xe,b as o0}from"./chunk-SQE76S5B.js";var dd=xe((mS,fd)=>{fd.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var Vi=xe(gs=>{var xh,l0=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];gs.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};gs.getSymbolTotalCodewords=function(t){return l0[t]};gs.getBCHDigit=function(i){let t=0;for(;i!==0;)t++,i>>>=1;return t};gs.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');xh=t};gs.isKanjiModeEnabled=function(){return typeof xh<"u"};gs.toSJIS=function(t){return xh(t)}});var yo=xe(Hn=>{Hn.L={bit:1};Hn.M={bit:0};Hn.Q={bit:3};Hn.H={bit:2};function c0(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return Hn.L;case"m":case"medium":return Hn.M;case"q":case"quartile":return Hn.Q;case"h":case"high":return Hn.H;default:throw new Error("Unknown EC Level: "+i)}}Hn.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};Hn.from=function(t,e){if(Hn.isValid(t))return t;try{return c0(t)}catch{return e}}});var gd=xe((xS,md)=>{function pd(){this.buffer=[],this.length=0}pd.prototype={get:function(i){let t=Math.floor(i/8);return(this.buffer[t]>>>7-i%8&1)===1},put:function(i,t){for(let e=0;e<t;e++)this.putBit((i>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),i&&(this.buffer[t]|=128>>>this.length%8),this.length++}};md.exports=pd});var xd=xe((_S,vd)=>{function sa(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}sa.prototype.set=function(i,t,e,n){let s=i*this.size+t;this.data[s]=e,n&&(this.reservedBit[s]=!0)};sa.prototype.get=function(i,t){return this.data[i*this.size+t]};sa.prototype.xor=function(i,t,e){this.data[i*this.size+t]^=e};sa.prototype.isReserved=function(i,t){return this.reservedBit[i*this.size+t]};vd.exports=sa});var _d=xe(Mo=>{var h0=Vi().getSymbolSize;Mo.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,n=h0(t),s=n===145?26:Math.ceil((n-13)/(2*e-2))*2,r=[n-7];for(let a=1;a<e-1;a++)r[a]=r[a-1]-s;return r.push(6),r.reverse()};Mo.getPositions=function(t){let e=[],n=Mo.getRowColCoords(t),s=n.length;for(let r=0;r<s;r++)for(let a=0;a<s;a++)r===0&&a===0||r===0&&a===s-1||r===s-1&&a===0||e.push([n[r],n[a]]);return e}});var bd=xe(Md=>{var u0=Vi().getSymbolSize,yd=7;Md.getPositions=function(t){let e=u0(t);return[[0,0],[e-yd,0],[0,e-yd]]}});var Sd=xe(Se=>{Se.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var vs={N1:3,N2:3,N3:40,N4:10};Se.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};Se.from=function(t){return Se.isValid(t)?parseInt(t,10):void 0};Se.getPenaltyN1=function(t){let e=t.size,n=0,s=0,r=0,a=null,o=null;for(let l=0;l<e;l++){s=r=0,a=o=null;for(let c=0;c<e;c++){let h=t.get(l,c);h===a?s++:(s>=5&&(n+=vs.N1+(s-5)),a=h,s=1),h=t.get(c,l),h===o?r++:(r>=5&&(n+=vs.N1+(r-5)),o=h,r=1)}s>=5&&(n+=vs.N1+(s-5)),r>=5&&(n+=vs.N1+(r-5))}return n};Se.getPenaltyN2=function(t){let e=t.size,n=0;for(let s=0;s<e-1;s++)for(let r=0;r<e-1;r++){let a=t.get(s,r)+t.get(s,r+1)+t.get(s+1,r)+t.get(s+1,r+1);(a===4||a===0)&&n++}return n*vs.N2};Se.getPenaltyN3=function(t){let e=t.size,n=0,s=0,r=0;for(let a=0;a<e;a++){s=r=0;for(let o=0;o<e;o++)s=s<<1&2047|t.get(a,o),o>=10&&(s===1488||s===93)&&n++,r=r<<1&2047|t.get(o,a),o>=10&&(r===1488||r===93)&&n++}return n*vs.N3};Se.getPenaltyN4=function(t){let e=0,n=t.data.length;for(let r=0;r<n;r++)e+=t.data[r];return Math.abs(Math.ceil(e*100/n/5)-10)*vs.N4};function f0(i,t,e){switch(i){case Se.Patterns.PATTERN000:return(t+e)%2===0;case Se.Patterns.PATTERN001:return t%2===0;case Se.Patterns.PATTERN010:return e%3===0;case Se.Patterns.PATTERN011:return(t+e)%3===0;case Se.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case Se.Patterns.PATTERN101:return t*e%2+t*e%3===0;case Se.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case Se.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}Se.applyMask=function(t,e){let n=e.size;for(let s=0;s<n;s++)for(let r=0;r<n;r++)e.isReserved(r,s)||e.xor(r,s,f0(t,r,s))};Se.getBestMask=function(t,e){let n=Object.keys(Se.Patterns).length,s=0,r=1/0;for(let a=0;a<n;a++){e(a),Se.applyMask(a,t);let o=Se.getPenaltyN1(t)+Se.getPenaltyN2(t)+Se.getPenaltyN3(t)+Se.getPenaltyN4(t);Se.applyMask(a,t),o<r&&(r=o,s=a)}return s}});var yh=xe(_h=>{var Gi=yo(),bo=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],So=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];_h.getBlocksCount=function(t,e){switch(e){case Gi.L:return bo[(t-1)*4+0];case Gi.M:return bo[(t-1)*4+1];case Gi.Q:return bo[(t-1)*4+2];case Gi.H:return bo[(t-1)*4+3];default:return}};_h.getTotalCodewordsCount=function(t,e){switch(e){case Gi.L:return So[(t-1)*4+0];case Gi.M:return So[(t-1)*4+1];case Gi.Q:return So[(t-1)*4+2];case Gi.H:return So[(t-1)*4+3];default:return}}});var Ed=xe(wo=>{var ra=new Uint8Array(512),Eo=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)ra[e]=t,Eo[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)ra[e]=ra[e-255]})();wo.log=function(t){if(t<1)throw new Error("log("+t+")");return Eo[t]};wo.exp=function(t){return ra[t]};wo.mul=function(t,e){return t===0||e===0?0:ra[Eo[t]+Eo[e]]}});var wd=xe(aa=>{var Mh=Ed();aa.mul=function(t,e){let n=new Uint8Array(t.length+e.length-1);for(let s=0;s<t.length;s++)for(let r=0;r<e.length;r++)n[s+r]^=Mh.mul(t[s],e[r]);return n};aa.mod=function(t,e){let n=new Uint8Array(t);for(;n.length-e.length>=0;){let s=n[0];for(let a=0;a<e.length;a++)n[a]^=Mh.mul(e[a],s);let r=0;for(;r<n.length&&n[r]===0;)r++;n=n.slice(r)}return n};aa.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let n=0;n<t;n++)e=aa.mul(e,new Uint8Array([1,Mh.exp(n)]));return e}});var Rd=xe((TS,Ad)=>{var Td=wd();function bh(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}bh.prototype.initialize=function(t){this.degree=t,this.genPoly=Td.generateECPolynomial(this.degree)};bh.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let n=Td.mod(e,this.genPoly),s=this.degree-n.length;if(s>0){let r=new Uint8Array(this.degree);return r.set(n,s),r}return n};Ad.exports=bh});var Sh=xe(Cd=>{Cd.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var Eh=xe(Mi=>{var Pd="[0-9]+",d0="[A-Z $%*+\\-./:]+",oa="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";oa=oa.replace(/u/g,"\\u");var p0="(?:(?![A-Z0-9 $%*+\\-./:]|"+oa+`)(?:.|[\r
]))+`;Mi.KANJI=new RegExp(oa,"g");Mi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Mi.BYTE=new RegExp(p0,"g");Mi.NUMERIC=new RegExp(Pd,"g");Mi.ALPHANUMERIC=new RegExp(d0,"g");var m0=new RegExp("^"+oa+"$"),g0=new RegExp("^"+Pd+"$"),v0=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Mi.testKanji=function(t){return m0.test(t)};Mi.testNumeric=function(t){return g0.test(t)};Mi.testAlphanumeric=function(t){return v0.test(t)}});var Wi=xe(We=>{var x0=Sh(),wh=Eh();We.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};We.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};We.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};We.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};We.MIXED={bit:-1};We.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!x0.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};We.getBestModeForData=function(t){return wh.testNumeric(t)?We.NUMERIC:wh.testAlphanumeric(t)?We.ALPHANUMERIC:wh.testKanji(t)?We.KANJI:We.BYTE};We.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};We.isValid=function(t){return t&&t.bit&&t.ccBits};function _0(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"numeric":return We.NUMERIC;case"alphanumeric":return We.ALPHANUMERIC;case"kanji":return We.KANJI;case"byte":return We.BYTE;default:throw new Error("Unknown mode: "+i)}}We.from=function(t,e){if(We.isValid(t))return t;try{return _0(t)}catch{return e}}});var Nd=xe(xs=>{var To=Vi(),y0=yh(),Id=yo(),qi=Wi(),Th=Sh(),Dd=7973,Ld=To.getBCHDigit(Dd);function M0(i,t,e){for(let n=1;n<=40;n++)if(t<=xs.getCapacity(n,e,i))return n}function Ud(i,t){return qi.getCharCountIndicator(i,t)+4}function b0(i,t){let e=0;return i.forEach(function(n){let s=Ud(n.mode,t);e+=s+n.getBitsLength()}),e}function S0(i,t){for(let e=1;e<=40;e++)if(b0(i,e)<=xs.getCapacity(e,t,qi.MIXED))return e}xs.from=function(t,e){return Th.isValid(t)?parseInt(t,10):e};xs.getCapacity=function(t,e,n){if(!Th.isValid(t))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=qi.BYTE);let s=To.getSymbolTotalCodewords(t),r=y0.getTotalCodewordsCount(t,e),a=(s-r)*8;if(n===qi.MIXED)return a;let o=a-Ud(n,t);switch(n){case qi.NUMERIC:return Math.floor(o/10*3);case qi.ALPHANUMERIC:return Math.floor(o/11*2);case qi.KANJI:return Math.floor(o/13);case qi.BYTE:default:return Math.floor(o/8)}};xs.getBestVersionForData=function(t,e){let n,s=Id.from(e,Id.M);if(Array.isArray(t)){if(t.length>1)return S0(t,s);if(t.length===0)return 1;n=t[0]}else n=t;return M0(n.mode,n.getLength(),s)};xs.getEncodedBits=function(t){if(!Th.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;To.getBCHDigit(e)-Ld>=0;)e^=Dd<<To.getBCHDigit(e)-Ld;return t<<12|e}});var zd=xe(Fd=>{var Ah=Vi(),Bd=1335,E0=21522,Od=Ah.getBCHDigit(Bd);Fd.getEncodedBits=function(t,e){let n=t.bit<<3|e,s=n<<10;for(;Ah.getBCHDigit(s)-Od>=0;)s^=Bd<<Ah.getBCHDigit(s)-Od;return(n<<10|s)^E0}});var kd=xe((LS,Hd)=>{var w0=Wi();function Zs(i){this.mode=w0.NUMERIC,this.data=i.toString()}Zs.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};Zs.prototype.getLength=function(){return this.data.length};Zs.prototype.getBitsLength=function(){return Zs.getBitsLength(this.data.length)};Zs.prototype.write=function(t){let e,n,s;for(e=0;e+3<=this.data.length;e+=3)n=this.data.substr(e,3),s=parseInt(n,10),t.put(s,10);let r=this.data.length-e;r>0&&(n=this.data.substr(e),s=parseInt(n,10),t.put(s,r*3+1))};Hd.exports=Zs});var Gd=xe((DS,Vd)=>{var T0=Wi(),Rh=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function Ks(i){this.mode=T0.ALPHANUMERIC,this.data=i}Ks.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};Ks.prototype.getLength=function(){return this.data.length};Ks.prototype.getBitsLength=function(){return Ks.getBitsLength(this.data.length)};Ks.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let n=Rh.indexOf(this.data[e])*45;n+=Rh.indexOf(this.data[e+1]),t.put(n,11)}this.data.length%2&&t.put(Rh.indexOf(this.data[e]),6)};Vd.exports=Ks});var qd=xe((US,Wd)=>{var A0=Wi();function Qs(i){this.mode=A0.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}Qs.getBitsLength=function(t){return t*8};Qs.prototype.getLength=function(){return this.data.length};Qs.prototype.getBitsLength=function(){return Qs.getBitsLength(this.data.length)};Qs.prototype.write=function(i){for(let t=0,e=this.data.length;t<e;t++)i.put(this.data[t],8)};Wd.exports=Qs});var Xd=xe((NS,$d)=>{var R0=Wi(),C0=Vi();function tr(i){this.mode=R0.KANJI,this.data=i}tr.getBitsLength=function(t){return t*13};tr.prototype.getLength=function(){return this.data.length};tr.prototype.getBitsLength=function(){return tr.getBitsLength(this.data.length)};tr.prototype.write=function(i){let t;for(t=0;t<this.data.length;t++){let e=C0.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),i.put(e,13)}};$d.exports=tr});var jd=xe((OS,Ch)=>{"use strict";var la={single_source_shortest_paths:function(i,t,e){var n={},s={};s[t]=0;var r=la.PriorityQueue.make();r.push(t,0);for(var a,o,l,c,h,f,d,u,m;!r.empty();){a=r.pop(),o=a.value,c=a.cost,h=i[o]||{};for(l in h)h.hasOwnProperty(l)&&(f=h[l],d=c+f,u=s[l],m=typeof s[l]>"u",(m||u>d)&&(s[l]=d,r.push(l,d),n[l]=o))}if(typeof e<"u"&&typeof s[e]>"u"){var x=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(x)}return n},extract_shortest_path_from_predecessor_list:function(i,t){for(var e=[],n=t,s;n;)e.push(n),s=i[n],n=i[n];return e.reverse(),e},find_path:function(i,t,e){var n=la.single_source_shortest_paths(i,t,e);return la.extract_shortest_path_from_predecessor_list(n,e)},PriorityQueue:{make:function(i){var t=la.PriorityQueue,e={},n;i=i||{};for(n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e.queue=[],e.sorter=i.sorter||t.default_sorter,e},default_sorter:function(i,t){return i.cost-t.cost},push:function(i,t){var e={value:i,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof Ch<"u"&&(Ch.exports=la)});var np=xe(er=>{var pe=Wi(),Zd=kd(),Kd=Gd(),Qd=qd(),tp=Xd(),ca=Eh(),Ao=Vi(),P0=jd();function Yd(i){return unescape(encodeURIComponent(i)).length}function ha(i,t,e){let n=[],s;for(;(s=i.exec(e))!==null;)n.push({data:s[0],index:s.index,mode:t,length:s[0].length});return n}function ep(i){let t=ha(ca.NUMERIC,pe.NUMERIC,i),e=ha(ca.ALPHANUMERIC,pe.ALPHANUMERIC,i),n,s;return Ao.isKanjiModeEnabled()?(n=ha(ca.BYTE,pe.BYTE,i),s=ha(ca.KANJI,pe.KANJI,i)):(n=ha(ca.BYTE_KANJI,pe.BYTE,i),s=[]),t.concat(e,n,s).sort(function(a,o){return a.index-o.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Ph(i,t){switch(t){case pe.NUMERIC:return Zd.getBitsLength(i);case pe.ALPHANUMERIC:return Kd.getBitsLength(i);case pe.KANJI:return tp.getBitsLength(i);case pe.BYTE:return Qd.getBitsLength(i)}}function I0(i){return i.reduce(function(t,e){let n=t.length-1>=0?t[t.length-1]:null;return n&&n.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function L0(i){let t=[];for(let e=0;e<i.length;e++){let n=i[e];switch(n.mode){case pe.NUMERIC:t.push([n,{data:n.data,mode:pe.ALPHANUMERIC,length:n.length},{data:n.data,mode:pe.BYTE,length:n.length}]);break;case pe.ALPHANUMERIC:t.push([n,{data:n.data,mode:pe.BYTE,length:n.length}]);break;case pe.KANJI:t.push([n,{data:n.data,mode:pe.BYTE,length:Yd(n.data)}]);break;case pe.BYTE:t.push([{data:n.data,mode:pe.BYTE,length:Yd(n.data)}])}}return t}function D0(i,t){let e={},n={start:{}},s=["start"];for(let r=0;r<i.length;r++){let a=i[r],o=[];for(let l=0;l<a.length;l++){let c=a[l],h=""+r+l;o.push(h),e[h]={node:c,lastCount:0},n[h]={};for(let f=0;f<s.length;f++){let d=s[f];e[d]&&e[d].node.mode===c.mode?(n[d][h]=Ph(e[d].lastCount+c.length,c.mode)-Ph(e[d].lastCount,c.mode),e[d].lastCount+=c.length):(e[d]&&(e[d].lastCount=c.length),n[d][h]=Ph(c.length,c.mode)+4+pe.getCharCountIndicator(c.mode,t))}}s=o}for(let r=0;r<s.length;r++)n[s[r]].end=0;return{map:n,table:e}}function Jd(i,t){let e,n=pe.getBestModeForData(i);if(e=pe.from(t,n),e!==pe.BYTE&&e.bit<n.bit)throw new Error('"'+i+'" cannot be encoded with mode '+pe.toString(e)+`.
 Suggested mode is: `+pe.toString(n));switch(e===pe.KANJI&&!Ao.isKanjiModeEnabled()&&(e=pe.BYTE),e){case pe.NUMERIC:return new Zd(i);case pe.ALPHANUMERIC:return new Kd(i);case pe.KANJI:return new tp(i);case pe.BYTE:return new Qd(i)}}er.fromArray=function(t){return t.reduce(function(e,n){return typeof n=="string"?e.push(Jd(n,null)):n.data&&e.push(Jd(n.data,n.mode)),e},[])};er.fromString=function(t,e){let n=ep(t,Ao.isKanjiModeEnabled()),s=L0(n),r=D0(s,e),a=P0.find_path(r.map,"start","end"),o=[];for(let l=1;l<a.length-1;l++)o.push(r.table[a[l]].node);return er.fromArray(I0(o))};er.rawSplit=function(t){return er.fromArray(ep(t,Ao.isKanjiModeEnabled()))}});var sp=xe(ip=>{var Co=Vi(),Ih=yo(),U0=gd(),N0=xd(),O0=_d(),B0=bd(),Uh=Sd(),Nh=yh(),F0=Rd(),Ro=Nd(),z0=zd(),H0=Wi(),Lh=np();function k0(i,t){let e=i.size,n=B0.getPositions(t);for(let s=0;s<n.length;s++){let r=n[s][0],a=n[s][1];for(let o=-1;o<=7;o++)if(!(r+o<=-1||e<=r+o))for(let l=-1;l<=7;l++)a+l<=-1||e<=a+l||(o>=0&&o<=6&&(l===0||l===6)||l>=0&&l<=6&&(o===0||o===6)||o>=2&&o<=4&&l>=2&&l<=4?i.set(r+o,a+l,!0,!0):i.set(r+o,a+l,!1,!0))}}function V0(i){let t=i.size;for(let e=8;e<t-8;e++){let n=e%2===0;i.set(e,6,n,!0),i.set(6,e,n,!0)}}function G0(i,t){let e=O0.getPositions(t);for(let n=0;n<e.length;n++){let s=e[n][0],r=e[n][1];for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)a===-2||a===2||o===-2||o===2||a===0&&o===0?i.set(s+a,r+o,!0,!0):i.set(s+a,r+o,!1,!0)}}function W0(i,t){let e=i.size,n=Ro.getEncodedBits(t),s,r,a;for(let o=0;o<18;o++)s=Math.floor(o/3),r=o%3+e-8-3,a=(n>>o&1)===1,i.set(s,r,a,!0),i.set(r,s,a,!0)}function Dh(i,t,e){let n=i.size,s=z0.getEncodedBits(t,e),r,a;for(r=0;r<15;r++)a=(s>>r&1)===1,r<6?i.set(r,8,a,!0):r<8?i.set(r+1,8,a,!0):i.set(n-15+r,8,a,!0),r<8?i.set(8,n-r-1,a,!0):r<9?i.set(8,15-r-1+1,a,!0):i.set(8,15-r-1,a,!0);i.set(n-8,8,1,!0)}function q0(i,t){let e=i.size,n=-1,s=e-1,r=7,a=0;for(let o=e-1;o>0;o-=2)for(o===6&&o--;;){for(let l=0;l<2;l++)if(!i.isReserved(s,o-l)){let c=!1;a<t.length&&(c=(t[a]>>>r&1)===1),i.set(s,o-l,c),r--,r===-1&&(a++,r=7)}if(s+=n,s<0||e<=s){s-=n,n=-n;break}}}function $0(i,t,e){let n=new U0;e.forEach(function(l){n.put(l.mode.bit,4),n.put(l.getLength(),H0.getCharCountIndicator(l.mode,i)),l.write(n)});let s=Co.getSymbolTotalCodewords(i),r=Nh.getTotalCodewordsCount(i,t),a=(s-r)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let o=(a-n.getLengthInBits())/8;for(let l=0;l<o;l++)n.put(l%2?17:236,8);return X0(n,i,t)}function X0(i,t,e){let n=Co.getSymbolTotalCodewords(t),s=Nh.getTotalCodewordsCount(t,e),r=n-s,a=Nh.getBlocksCount(t,e),o=n%a,l=a-o,c=Math.floor(n/a),h=Math.floor(r/a),f=h+1,d=c-h,u=new F0(d),m=0,x=new Array(a),g=new Array(a),p=0,M=new Uint8Array(i.buffer);for(let R=0;R<a;R++){let P=R<l?h:f;x[R]=M.slice(m,m+P),g[R]=u.encode(x[R]),m+=P,p=Math.max(p,P)}let y=new Uint8Array(n),_=0,T,A;for(T=0;T<p;T++)for(A=0;A<a;A++)T<x[A].length&&(y[_++]=x[A][T]);for(T=0;T<d;T++)for(A=0;A<a;A++)y[_++]=g[A][T];return y}function j0(i,t,e,n){let s;if(Array.isArray(i))s=Lh.fromArray(i);else if(typeof i=="string"){let c=t;if(!c){let h=Lh.rawSplit(i);c=Ro.getBestVersionForData(h,e)}s=Lh.fromString(i,c||40)}else throw new Error("Invalid data");let r=Ro.getBestVersionForData(s,e);if(!r)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=r;else if(t<r)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+r+`.
`);let a=$0(t,e,s),o=Co.getSymbolSize(t),l=new N0(o);return k0(l,t),V0(l),G0(l,t),Dh(l,e,0),t>=7&&W0(l,t),q0(l,a),isNaN(n)&&(n=Uh.getBestMask(l,Dh.bind(null,l,e))),Uh.applyMask(n,l),Dh(l,e,n),{modules:l,version:t,errorCorrectionLevel:e,maskPattern:n,segments:s}}ip.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let n=Ih.M,s,r;return typeof e<"u"&&(n=Ih.from(e.errorCorrectionLevel,Ih.M),s=Ro.from(e.version),r=Uh.from(e.maskPattern),e.toSJISFunc&&Co.setToSJISFunction(e.toSJISFunc)),j0(t,s,n,r)}});var Oh=xe(_s=>{function rp(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let t=i.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+i);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(n){return[n,n]}))),t.length===6&&t.push("F","F");let e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}_s.getOptions=function(t){t||(t={}),t.color||(t.color={});let e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,n=t.width&&t.width>=21?t.width:void 0,s=t.scale||4;return{width:n,scale:n?4:s,margin:e,color:{dark:rp(t.color.dark||"#000000ff"),light:rp(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}};_s.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale};_s.getImageWidth=function(t,e){let n=_s.getScale(t,e);return Math.floor((t+e.margin*2)*n)};_s.qrToImageData=function(t,e,n){let s=e.modules.size,r=e.modules.data,a=_s.getScale(s,n),o=Math.floor((s+n.margin*2)*a),l=n.margin*a,c=[n.color.light,n.color.dark];for(let h=0;h<o;h++)for(let f=0;f<o;f++){let d=(h*o+f)*4,u=n.color.light;if(h>=l&&f>=l&&h<o-l&&f<o-l){let m=Math.floor((h-l)/a),x=Math.floor((f-l)/a);u=c[r[m*s+x]?1:0]}t[d++]=u.r,t[d++]=u.g,t[d++]=u.b,t[d]=u.a}}});var ap=xe(Po=>{var Bh=Oh();function Y0(i,t,e){i.clearRect(0,0,t.width,t.height),t.style||(t.style={}),t.height=e,t.width=e,t.style.height=e+"px",t.style.width=e+"px"}function J0(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Po.render=function(t,e,n){let s=n,r=e;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),e||(r=J0()),s=Bh.getOptions(s);let a=Bh.getImageWidth(t.modules.size,s),o=r.getContext("2d"),l=o.createImageData(a,a);return Bh.qrToImageData(l.data,t,s),Y0(o,r,a),o.putImageData(l,0,0),r};Po.renderToDataURL=function(t,e,n){let s=n;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),s||(s={});let r=Po.render(t,e,s),a=s.type||"image/png",o=s.rendererOpts||{};return r.toDataURL(a,o.quality)}});var cp=xe(lp=>{var Z0=Oh();function op(i,t){let e=i.a/255,n=t+'="'+i.hex+'"';return e<1?n+" "+t+'-opacity="'+e.toFixed(2).slice(1)+'"':n}function Fh(i,t,e){let n=i+t;return typeof e<"u"&&(n+=" "+e),n}function K0(i,t,e){let n="",s=0,r=!1,a=0;for(let o=0;o<i.length;o++){let l=Math.floor(o%t),c=Math.floor(o/t);!l&&!r&&(r=!0),i[o]?(a++,o>0&&l>0&&i[o-1]||(n+=r?Fh("M",l+e,.5+c+e):Fh("m",s,0),s=0,r=!1),l+1<t&&i[o+1]||(n+=Fh("h",a),a=0)):s++}return n}lp.render=function(t,e,n){let s=Z0.getOptions(e),r=t.modules.size,a=t.modules.data,o=r+s.margin*2,l=s.color.light.a?"<path "+op(s.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",c="<path "+op(s.color.dark,"stroke")+' d="'+K0(a,r,s.margin)+'"/>',h='viewBox="0 0 '+o+" "+o+'"',d='<svg xmlns="http://www.w3.org/2000/svg" '+(s.width?'width="'+s.width+'" height="'+s.width+'" ':"")+h+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof n=="function"&&n(null,d),d}});var up=xe(ua=>{var Q0=dd(),zh=sp(),hp=ap(),tv=cp();function Hh(i,t,e,n,s){let r=[].slice.call(arguments,1),a=r.length,o=typeof r[a-1]=="function";if(!o&&!Q0())throw new Error("Callback required as last argument");if(o){if(a<2)throw new Error("Too few arguments provided");a===2?(s=e,e=t,t=n=void 0):a===3&&(t.getContext&&typeof s>"u"?(s=n,n=void 0):(s=n,n=e,e=t,t=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(e=t,t=n=void 0):a===2&&!t.getContext&&(n=e,e=t,t=void 0),new Promise(function(l,c){try{let h=zh.create(e,n);l(i(h,t,n))}catch(h){c(h)}})}try{let l=zh.create(e,n);s(null,i(l,t,n))}catch(l){s(l)}}ua.create=zh.create;ua.toCanvas=Hh.bind(null,hp.render);ua.toDataURL=Hh.bind(null,hp.renderToDataURL);ua.toString=Hh.bind(null,function(i,t,e){return tv.render(i,e)})});var Dg=o0(up(),1);function fp(i,t,e){return{a:i,b:t,tiros:e,r:{a:[],b:[]},turno:"a"}}var $i=(i,t)=>i.r[t].filter(Boolean).length;function kh(i,t){return i.r[i.turno].push(!!t),i.turno=i.turno==="a"?"b":"a",ev(i)}function ev(i){let t=$i(i,"a"),e=$i(i,"b"),n=i.r.a.length,s=i.r.b.length;return n<=i.tiros&&s<=i.tiros?t>e+(i.tiros-s)?"a":e>t+(i.tiros-n)?"b":null:n===s&&t!==e?t>e?"a":"b":null}var fa=i=>i.r.a.length>=i.tiros&&i.r.b.length>=i.tiros;function ys(i,t=Math.random){let e=[...i];for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function dp(i,t){let e=ys(i,t),n=2;for(;n<e.length;)n*=2;let s=n-e.length,r=[],a=0;for(let d=0;d<n/2;d++)r.push(d<s?{a:e[a++],b:null,g:null}:{a:e[a++],b:e[a++],g:null});let o=r.filter(d=>d.b),l=r.filter(d=>!d.b),c=[];for(;o.length||l.length;)l.length&&c.push(l.pop()),o.length&&c.push(o.pop());let h=[c];for(;h.at(-1).length>1;)h.push(Array.from({length:h.at(-1).length/2},()=>({a:null,b:null,g:null})));let f={rondas:h};return c.forEach((d,u)=>{d.b||Io(f,0,u,d.a)}),f}function Io(i,t,e,n){i.rondas[t][e].g=n;let s=i.rondas[t+1];s&&(s[e>>1][e%2?"b":"a"]=n)}function Lo(i){for(let t=0;t<i.rondas.length;t++)for(let e=0;e<i.rondas[t].length;e++){let n=i.rondas[t][e];if(!n.g&&n.a&&n.b)return{r:t,k:e,a:n.a,b:n.b}}return null}var Vh=(i,t)=>["Final","Semifinal","Cuartos de final"][i.rondas.length-1-t]||"Ronda";var $p=0,Tu=1,Xp=2;var Au=1,fi=2,di=3,Pi=0,rn=1,Mn=2,ri=0,Ts=1,Ni=2,Ru=3,Cu=4,jp=5,ts=100,Yp=101,Jp=102,Zp=103,Kp=104,Qp=200,tm=201,em=202,nm=203,al=204,ol=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,Dl=0,Ul=1,Nl=2,As=3,Ol=4,Bl=5,Fl=6,zl=7,Hl=0,fm=1,dm=2,Oi=0,kl=1,Vl=2,Gl=3,Wl=4,ql=5,$l=6,qn=7,vu="attached",pm="detached",Pu=300,Ns=301,Os=302,Xl=303,jl=304,ja=306,Mr=1e3,Qi=1001,ll=1002,_n=1003,mm=1004;var Ya=1005;var ei=1006,Yl=1007;var is=1008;var ai=1009,Iu=1010,Lu=1011,Dr=1012,Jl=1013,ss=1014,$n=1015,Xn=1016,Zl=1017,Kl=1018,Ur=1020,Du=35902,Uu=35899,Nu=1021,Ou=1022,Ln=1023,br=1026,Nr=1027,Ql=1028,tc=1029,Bu=1030,ec=1031;var nc=1033,Ja=33776,Za=33777,Ka=33778,Qa=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,_c=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,Ec=36492,wc=36494,Tc=36495,Ac=36283,Rc=36284,Cc=36285,Pc=36286;var Sa=2300,cl=2301,sl=2302,xu=2400,_u=2401,yu=2402;var gm=3200,vm=3201;var Ic=0,xm=1,Bi="",Pe="srgb",Rs="srgb-linear",Ea="linear",fe="srgb";var ws=7680;var Mu=519,_m=512,ym=513,Mm=514,Fu=515,bm=516,Sm=517,Em=518,wm=519,hl=35044;var zu="300 es",ti=2e3,wa=2001;var Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gh=Math.PI/180,ul=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function nv(i,t){return(i%t+t)%t}function Wh(i,t,e){return(1-e)*i+e*t}function hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==m){let g=1-o,p=l*d+c*u+h*m+f*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),A=Math.atan2(T,p*M);g=Math.sin(g*A)/T,o=Math.sin(o*A)/T}let _=o*M;if(l=l*g+d*_,c=c*g+u*_,h=h*g+m*_,f=f*g+x*_,g===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new L,pp=new Xe,jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],y=s[4],_=s[7],T=s[2],A=s[5],R=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*g+o*y+l*A,r[6]=a*p+o*_+l*R,r[1]=c*x+h*M+f*T,r[4]=c*g+h*y+f*A,r[7]=c*p+h*_+f*R,r[2]=d*x+u*M+m*T,r[5]=d*g+u*y+m*A,r[8]=d*p+u*_+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($h.makeScale(t,e)),this}rotate(t){return this.premultiply($h.makeRotation(-t)),this}translate(t,e){return this.premultiply($h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$h=new jt;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tm(){let i=Sr("canvas");return i.style.display="block",i}var mp={};function Er(i){i in mp||(mp[i]=!0,console.warn(i))}function Am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gp=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iv(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:t,whitePoint:n,transfer:Ea,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var le=iv();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=Sr("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sv=0,wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xh(s[a].image)):r.push(Xh(s[a]))}else r=Xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rv=0,jh=new L,hn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=ei,a=is,o=Ln,l=ai,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ri(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Pu;hn.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(u+1)/2,T=(p+1)/2,A=(h+d)/4,R=(f+x)/4,P=(m+g)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new hn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),Uo.subVectors(this.max,da),ir.subVectors(t.a,da),sr.subVectors(t.b,da),rr.subVectors(t.c,da),Xi.subVectors(sr,ir),ji.subVectors(rr,sr),Ms.subVectors(ir,rr);let e=[0,-Xi.z,Xi.y,0,-ji.z,ji.y,0,-Ms.z,Ms.y,Xi.z,0,-Xi.x,ji.z,0,-ji.x,Ms.z,0,-Ms.x,-Xi.y,Xi.x,0,-ji.y,ji.x,0,-Ms.y,Ms.x,0];return!Yh(e,ir,sr,rr,Uo)||(e=[1,0,0,0,1,0,0,0,1],!Yh(e,ir,sr,rr,Uo))?!1:(No.crossVectors(Xi,ji),e=[No.x,No.y,No.z],Yh(e,ir,sr,rr,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new L,new L,new L,new L,new L,new L,new L,new L],Zn=new L,Do=new ni,ir=new L,sr=new L,rr=new L,Xi=new L,ji=new L,Ms=new L,da=new L,Uo=new L,No=new L,bs=new L;function Yh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var av=new ni,pa=new L,Jh=new L,ii=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):av.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(Jh)),this.expandByPoint(pa.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new L,Zh=new L,Oo=new L,Yi=new L,Kh=new L,Bo=new L,Qh=new L,Tr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zh.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oo),o=Yi.dot(this.direction),l=-Yi.dot(Oo),c=Yi.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zh).addScaledVector(Oo,d),u}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){Kh.subVectors(e,t),Bo.subVectors(n,t),Qh.crossVectors(Kh,Bo);let a=this.direction.dot(Qh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,t);let l=o*this.direction.dot(Bo.crossVectors(Yi,Bo));if(l<0)return null;let c=o*this.direction.dot(Kh.cross(Yi));if(c<0||l+c>a)return null;let h=-o*Yi.dot(Qh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d+x*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ov,t,lv)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ji.crossVectors(n,An),Ji.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ji.crossVectors(n,An)),Ji.normalize(),Fo.crossVectors(An,Ji),s[0]=Ji.x,s[4]=Fo.x,s[8]=An.x,s[1]=Ji.y,s[5]=Fo.y,s[9]=An.y,s[2]=Ji.z,s[6]=Fo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],y=n[7],_=n[11],T=n[15],A=s[0],R=s[4],P=s[8],S=s[12],b=s[1],I=s[5],D=s[9],F=s[13],G=s[2],X=s[6],$=s[10],j=s[14],k=s[3],nt=s[7],ht=s[11],yt=s[15];return r[0]=a*A+o*b+l*G+c*k,r[4]=a*R+o*I+l*X+c*nt,r[8]=a*P+o*D+l*$+c*ht,r[12]=a*S+o*F+l*j+c*yt,r[1]=h*A+f*b+d*G+u*k,r[5]=h*R+f*I+d*X+u*nt,r[9]=h*P+f*D+d*$+u*ht,r[13]=h*S+f*F+d*j+u*yt,r[2]=m*A+x*b+g*G+p*k,r[6]=m*R+x*I+g*X+p*nt,r[10]=m*P+x*D+g*$+p*ht,r[14]=m*S+x*F+g*j+p*yt,r[3]=M*A+y*b+_*G+T*k,r[7]=M*R+y*I+_*X+T*nt,r[11]=M*P+y*D+_*$+T*ht,r[15]=M*S+y*F+_*j+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+x*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+g*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=f*g*c-x*d*c+x*l*u-o*g*u-f*l*p+o*d*p,y=m*d*c-h*g*c-m*l*u+a*g*u+h*l*p-a*d*p,_=h*x*c-m*f*c+m*o*u-a*x*u-h*o*p+a*f*p,T=m*f*l-h*x*l-m*o*d+a*x*d+h*o*g-a*f*g,A=e*M+n*y+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=M*R,t[1]=(x*d*r-f*g*r-x*s*u+n*g*u+f*s*p-n*d*p)*R,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*R,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*R,t[4]=y*R,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*R,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*R,t[8]=_*R,t[9]=(m*f*r-h*x*r-m*n*u+e*x*u+h*n*p-e*f*p)*R,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*R,t[12]=T*R,t[13]=(h*x*s-m*f*s+m*n*d-e*x*d-h*n*g+e*f*g)*R,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*R,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,x=a*h,g=a*f,p=o*f,M=l*c,y=l*h,_=l*f,T=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*T,s[1]=(u+_)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(d+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+y)*R,s[9]=(g-M)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),o=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let c=1/r,h=1/a,f=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ti)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===wa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new L,Kn=new Bt,ov=new L(0,0,0),lv=new L(1,1,1),Ji=new L,Fo=new L,An=new L,xp=new Bt,_p=new Xe,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _p.setFromEuler(this),this.setFromQuaternion(_p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cv=0,yp=new L,or=new Xe,Ei=new Bt,zo=new L,ma=new L,hv=new L,uv=new Xe,Mp=new L(1,0,0),bp=new L(0,1,0),Sp=new L(0,0,1),Ep={type:"added"},fv={type:"removed"},lr={type:"childadded",child:null},tu={type:"childremoved",child:null},ke=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new yn,n=new Xe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new jt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Mp,t)}rotateY(t){return this.rotateOnAxis(bp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return yp.copy(t).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mp,t)}translateY(t){return this.translateOnAxis(bp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ma,zo,this.up):Ei.lookAt(zo,ma,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ei),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ep),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fv),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ep),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,hv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,uv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,wi=new L,eu=new L,Ti=new L,cr=new L,hr=new L,wp=new L,nu=new L,iu=new L,su=new L,ru=new ue,au=new ue,ou=new ue,Ai=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),wi.subVectors(n,e),eu.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(wi),l=Qn.dot(eu),c=wi.dot(wi),h=wi.dot(eu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(t,e),au.fromBufferAttribute(t,n),ou.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ru,r.x),a.addScaledVector(au,r.y),a.addScaledVector(ou,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),wi.subVectors(t,e),Qn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,n),hr.subVectors(r,n),nu.subVectors(t,n);let l=cr.dot(nu),c=hr.dot(nu);if(l<=0&&c<=0)return e.copy(n);iu.subVectors(t,s);let h=cr.dot(iu),f=hr.dot(iu);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(cr,a);su.subVectors(t,r);let u=cr.dot(su),m=hr.dot(su);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hr,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return wp.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(wp,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function lu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=nv(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lu(a,r,t+1/3),this.g=lu(a,r,t),this.b=lu(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return le.workingToColorSpace(cn.copy(this),t),Math.round(oe(cn.r*255,0,255))*65536+Math.round(oe(cn.g*255,0,255))*256+Math.round(oe(cn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Pe){le.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Ho);let n=Wh(Zi.h,Ho.h,e),s=Wh(Zi.s,Ho.s,e),r=Wh(Zi.l,Ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Lt;Lt.NAMES=Rm;var dv=0,Vn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Ts,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oe=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new L,ko=new _t,pv=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}};var Ra=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},mv=0,kn=new Bt,cu=new ke,ur=new L,Rn=new ni,ga=new ni,Qe=new L,we=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Ca:Ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Rn.min,ga.min),Rn.expandByPoint(Qe),Qe.addVectors(Rn.max,ga.max),Rn.expandByPoint(Qe)):(Rn.expandByPoint(ga.min),Rn.expandByPoint(ga.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(t,c),Qe.add(ur)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,f=new L,d=new _t,u=new _t,m=new _t,x=new L,g=new L;function p(P,S,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let I=1/(u.x*m.y-m.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(x),o[S].add(x),o[b].add(x),l[P].add(g),l[S].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,S=M.length;P<S;++P){let b=M[P],I=b.start,D=b.count;for(let F=I,G=I+D;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new L,_=new L,T=new L,A=new L;function R(P){T.fromBufferAttribute(s,P),A.copy(T);let S=o[P];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);let I=_.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,S=M.length;P<S;++P){let b=M[P],I=b.start,D=b.count;for(let F=I,G=I+D;F<G;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Ee(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tp=new Bt,Ss=new Tr,Vo=new ii,Ap=new L,Go=new L,Wo=new L,qo=new L,hu=new L,$o=new L,Rp=new L,Xo=new L,ut=class extends ke{constructor(t=new we,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(hu.fromBufferAttribute(f,t),a?$o.addScaledVector(hu,h):$o.addScaledVector(hu.sub(e),h))}e.add($o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Vo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Vo,Ap)===null||Ss.origin.distanceToSquared(Ap)>(t.far-t.near)**2))&&(Tp.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Tp),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=M,T=y;_<T;_+=3){let A=o.getX(_),R=o.getX(_+1),P=o.getX(_+2);s=jo(this,p,t,n,c,h,f,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let M=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=jo(this,a,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=M,T=y;_<T;_+=3){let A=_,R=_+1,P=_+2;s=jo(this,p,t,n,c,h,f,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let M=g,y=g+1,_=g+2;s=jo(this,a,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gv(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Pi,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:i}}function jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Go),i.getVertexPosition(l,Wo),i.getVertexPosition(c,qo);let h=gv(i,t,e,n,Go,Wo,qo,Rp);if(h){let f=new L;Ai.getBarycoord(Rp,Go,Wo,qo,f),s&&(h.uv=Ai.getInterpolatedAttribute(s,o,l,c,f,new _t)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,l,c,f,new _t)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ai.getNormal(Go,Wo,qo,d.normal),h.face=d,h.barycoord=f}return h}var tn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function m(x,g,p,M,y,_,T,A,R,P,S){let b=_/R,I=T/P,D=_/2,F=T/2,G=A/2,X=R+1,$=P+1,j=0,k=0,nt=new L;for(let ht=0;ht<$;ht++){let yt=ht*I-F;for(let Nt=0;Nt<X;Nt++){let $t=Nt*b-D;nt[x]=$t*M,nt[g]=yt*y,nt[p]=G,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(Nt/R),f.push(1-ht/P),j+=1}}for(let ht=0;ht<P;ht++)for(let yt=0;yt<R;yt++){let Nt=d+yt+X*ht,$t=d+yt+X*(ht+1),ee=d+(yt+1)+X*(ht+1),ie=d+(yt+1)+X*ht;l.push(Nt,$t,ie),l.push($t,ee,ie),k+=6}o.addGroup(u,k,S),u+=k,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function vv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Fi={clone:Bs,merge:fn},xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pa=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new L,Cp=new _t,Pp=new _t,Ne=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(Gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Pp),e.subVectors(Pp,Cp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,ml=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new Ne(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new Ne(fr,dr,t,e);a.layers=this.layers,this.add(a);let o=new Ne(fr,dr,t,e);o.layers=this.layers,this.add(o);let l=new Ne(fr,dr,t,e);l.layers=this.layers,this.add(l);let c=new Ne(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ia=class extends hn{constructor(t=[],e=Ns,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gl=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new tn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ri});r.uniforms.tEquirect.value=e;let a=new ut(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=ei),new ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},se=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},yv={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Cs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cn=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new L,La=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,va=new L,mr=new L,gr=new L,vr=new _t,xa=new _t,Cm=new Bt,Yo=new L,_a=new L,Jo=new L,Ip=new _t,uu=new _t,Lp=new _t,Da=class extends ke{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vl(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new La(n,3,0,!1)),pr.setAttribute("uv",new La(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Zo(Yo.set(-.5,-.5,0),gr,a,mr,s,r),Zo(_a.set(.5,-.5,0),gr,a,mr,s,r),Zo(Jo.set(.5,.5,0),gr,a,mr,s,r),Ip.set(0,0),uu.set(1,0),Lp.set(1,1);let o=t.ray.intersectTriangle(Yo,_a,Jo,!1,va);if(o===null&&(Zo(_a.set(-.5,.5,0),gr,a,mr,s,r),uu.set(0,1),o=t.ray.intersectTriangle(Yo,Jo,_a,!1,va),o===null))return;let l=t.ray.origin.distanceTo(va);l<t.near||l>t.far||e.push({distance:l,point:va.clone(),uv:Ai.getInterpolation(va,Yo,_a,Jo,Ip,uu,Lp,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Zo(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xa.x=r*vr.x-s*vr.y,xa.y=s*vr.x+r*vr.y):xa.copy(vr),i.copy(t),i.x+=xa.x,i.y+=xa.y,i.applyMatrix4(Cm)}var Dp=new L,Up=new ue,Np=new ue,Mv=new L,Op=new Bt,Ko=new L,fu=new ii,Bp=new Bt,du=new Tr,Ua=class extends ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),t.ray.intersectsSphere(fu)!==!1&&(Bp.copy(s).invert(),du.copy(t.ray).applyMatrix4(Bp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,t),Np.fromBufferAttribute(s.attributes.skinWeight,t),Dp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Np.getComponent(r);if(a!==0){let o=Up.getComponent(r);Op.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Mv.copy(Dp).applyMatrix4(Op),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_n,h=_n,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fp=new Bt,bv=new Bt,Oa=class i{constructor(t=[],e=[]){this.uuid=Ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:bv;Fp.multiplyMatrices(o,e[r]),Fp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Na(e,t,t,Ln,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Cr),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ps=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Bt,zp=new Bt,Qo=[],Hp=new ni,Sv=new Bt,ya=new ut,Ma=new ii,ui=class extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Hp.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Hp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Ma.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),zp.multiplyMatrices(n,xr),ya.matrixWorld=zp,ya.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,Ql,$n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new L,Ev=new L,wv=new jt,ci=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pu.subVectors(n,e).cross(Ev.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wv.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new ii,Tv=new _t(.5,.5),tl=new L,Pr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,p-m,T-M).normalize(),s[1].setComponents(c+a,u+h,p+m,T+M).normalize(),s[2].setComponents(c+o,u+f,p+x,T+y).normalize(),s[3].setComponents(c-o,u-f,p-x,T-y).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,u-d,p-g,T-_).normalize();else if(s[4].setComponents(c-l,u-d,p-g,T-_).normalize(),e===ti)s[5].setComponents(c+l,u+d,p+g,T+_).normalize();else if(e===wa)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Tv.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xl=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kp=new Bt,bu=new Tr,el=new ii,nl=new L,Ba=class extends ke{constructor(t=new we,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;kp.copy(s).invert(),bu.copy(t.ray).applyMatrix4(kp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,x=u;m<x;m++){let g=c.getX(m);nl.fromBufferAttribute(f,g),Vp(nl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,x=u;m<x;m++)nl.fromBufferAttribute(f,m),Vp(nl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vp(i,t,e,n,s,r,a){let o=bu.distanceSqToPoint(i);if(o<e){let l=new L;bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gn=class extends hn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends hn{constructor(t,e,n=ss,s,r,a,o=_n,l=_n,c,h=br,f=1){if(h!==br&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},za=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ha=class i extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=n*2+r,x=s+1,g=new L,p=new L;for(let M=0;M<=m;M++){let y=0,_=0,T=0,A=0;if(M<=n){let S=M/n,b=S*Math.PI/2;_=-h-t*Math.cos(b),T=t*Math.sin(b),A=-t*Math.cos(b),y=S*f}else if(M<=n+r){let S=(M-n)/r;_=-h+S*e,T=t,A=0,y=f+S*d}else{let S=(M-n-r)/n,b=S*Math.PI/2;_=h+t*Math.sin(b),T=t*Math.cos(b),A=t*Math.sin(b),y=f+d+S*f}let R=Math.max(0,Math.min(1,y/u)),P=0;M===0?P=.5/s:M===m&&(P=-.5/s);for(let S=0;S<=s;S++){let b=S/s,I=b*Math.PI*2,D=Math.sin(I),F=Math.cos(I);p.x=-T*F,p.y=_,p.z=T*D,o.push(p.x,p.y,p.z),g.set(-T*F,A,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+P,R)}if(M>0){let S=(M-1)*x;for(let b=0;b<s;b++){let I=S+b,D=S+b+1,F=M*x+b,G=M*x+b+1;a.push(I,D,F),a.push(D,G,F)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Is=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ie=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function M(){let _=new L,T=new L,A=0,R=(e-t)/n;for(let P=0;P<=r;P++){let S=[],b=P/r,I=b*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,G=F*l+o,X=Math.sin(G),$=Math.cos(G);T.x=I*X,T.y=-b*n+g,T.z=I*$,f.push(T.x,T.y,T.z),_.set(X,R,$).normalize(),d.push(_.x,_.y,_.z),u.push(F,1-b),S.push(m++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let b=x[S][P],I=x[S+1][P],D=x[S+1][P+1],F=x[S][P+1];(t>0||S!==0)&&(h.push(b,I,F),A+=3),(e>0||S!==r-1)&&(h.push(I,D,F),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){let T=m,A=new _t,R=new L,P=0,S=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*b,0),d.push(0,b,0),u.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let G=D/s*l+o,X=Math.cos(G),$=Math.sin(G);R.x=S*$,R.y=g*b,R.z=S*X,f.push(R.x,R.y,R.z),d.push(0,b,0),A.x=X*.5+.5,A.y=$*.5*b+.5,u.push(A.x,A.y),m++}for(let D=0;D<s;D++){let F=T+D,G=I+D;_===!0?h.push(G,G+1,F):h.push(G+1,G,F),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class i extends Ie{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new L,_=new L,T=new L;for(let A=0;A<e.length;A+=3)u(e[A+0],y),u(e[A+1],_),u(e[A+2],T),l(y,_,T,M)}function l(M,y,_,T){let A=T+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let S=M.clone().lerp(_,P/A),b=y.clone().lerp(_,P/A),I=A-P;for(let D=0;D<=I;D++)D===0&&P===A?R[P][D]=S:R[P][D]=S.clone().lerp(b,D/I)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let b=Math.floor(S/2);S%2===0?(d(R[P][b+1]),d(R[P+1][b]),d(R[P][b])):(d(R[P][b+1]),d(R[P+1][b+1]),d(R[P+1][b]))}}function c(M){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new L;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(_,1-T)}m(),f()}function f(){for(let M=0;M<a.length;M+=6){let y=a[M+0],_=a[M+2],T=a[M+4],A=Math.max(y,_,T),R=Math.min(y,_,T);A>.9&&R<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,y){let _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let M=new L,y=new L,_=new L,T=new L,A=new _t,R=new _t,P=new _t;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),T.copy(M).add(y).add(_).divideScalar(3);let I=g(T);x(A,b+0,M,I),x(R,b+2,y,I),x(P,b+4,_,I)}}function x(M,y,_,T){T<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ka=class i extends _l{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Di=class i extends we{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,d=new _t,u=new L,m=new L,x=new L,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let M=0;M<=e;M++){let y=n+M*h*s,_=Math.sin(y),T=Math.cos(y);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*T,a.push(f.x,f.y,f.z),d.x=M/e,d.y=A/(t.length-1),o.push(d.x,d.y);let R=l[3*A+0]*_,P=l[3*A+1],S=l[3*A+0]*T;c.push(R,P,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let _=y+M*t.length,T=_,A=_+t.length,R=_+t.length+1,P=_+1;r.push(T,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Le=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*d-a;for(let y=0;y<c;y++){let _=y*f-r;m.push(_,-M,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let y=M+c*p,_=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;u.push(y,_,A),u.push(_,T,A)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ui=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new L,m=new _t;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,y=M,_=M+n+1,T=M+n+2,A=M+1;o.push(y,_,A),o.push(_,T,A)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ye=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,d=new L,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let A=T/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let y=h[p][M+1],_=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&u.push(y,_,A),(p!==n-1||l<Math.PI)&&u.push(_,T,A)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,f=new L,d=new L;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,M=(s+1)*u+m;a.push(x,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Va=class extends Vn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Lt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Ga=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wa=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function il(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Av(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _u:r=t,o=2*e-n;break;case yu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,l=2*n-e;break;case yu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+M*a[c+T]+y*a[l+T]+_*a[f+T];return r}},Sl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},El=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=il(e,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:il(t.times,Array),values:il(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Av(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=cl;var es=class extends In{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Sa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="color";var Tl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},qa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends In{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Sa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="vector";var rl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pm=new Cl,Ir=class{constructor(t){this.manager=t!==void 0?t:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,Pl=class extends Ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=rl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=_r.get(a);f===void 0&&(f=[],_r.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Sr("img");function l(){h(),e&&e(this);let f=_r.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}_r.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),rl.remove(`image:${t}`);let d=_r.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(f)}_r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var $a=class extends Ir{constructor(t){super(t)}load(t,e,n,s){let r=new hn,a=new Pl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Lr=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},si=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},mu=new Bt,Gp=new L,Wp=new L,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gp),Wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wp),e.updateMatrixWorld(),mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qp=new Bt,ba=new L,gu=new L,Su=class extends Il{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ba.setFromMatrixPosition(t.matrixWorld),n.position.copy(ba),gu.copy(n.position),gu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(gu),n.updateMatrixWorld(),s.makeTranslation(-ba.x,-ba.y,-ba.z),qp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qp,n.coordinateSystem,n.reversedDepth)}},Ds=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Us=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eu=class extends Il{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ll=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Xa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Vu="\\[\\]\\.:\\/",Rv=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",Cv="[^"+Vu.replace("\\.","")+"]",Pv=/((?:WC+[\/:])*)/.source.replace("WC",Gu),Iv=/(WCOD+)?/.source.replace("WCOD",Cv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Uv=new RegExp("^"+Pv+Iv+Lv+Dv+"$"),Nv=["material","materials","bones","map"],wu=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rv,"")}static parseTrackName(t){let e=Uv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=wu;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WS=new Float32Array(1);function Wu(i,t,e,n){let s=Ov(n);switch(e){case Nu:return i*t;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Bu:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ov(i){switch(i){case ai:case Iu:return{byteLength:1,components:1};case Dr:case Lu:case Xn:return{byteLength:2,components:1};case Zl:case Kl:return{byteLength:2,components:4};case ss:case Jl:case $n:return{byteLength:4,components:1};case Du:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fv(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ix=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,X_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ey=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ay=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:zv,alphahash_pars_fragment:Hv,alphamap_fragment:kv,alphamap_pars_fragment:Vv,alphatest_fragment:Gv,alphatest_pars_fragment:Wv,aomap_fragment:qv,aomap_pars_fragment:$v,batching_pars_vertex:Xv,batching_vertex:jv,begin_vertex:Yv,beginnormal_vertex:Jv,bsdfs:Zv,iridescence_fragment:Kv,bumpmap_pars_fragment:Qv,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,cube_uv_reflection_fragment:cx,defaultnormal_vertex:hx,displacementmap_pars_vertex:ux,displacementmap_vertex:fx,emissivemap_fragment:dx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:vx,envmap_common_pars_fragment:xx,envmap_pars_fragment:_x,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Ix,envmap_vertex:Mx,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Ex,fog_pars_fragment:wx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:Px,lights_toon_fragment:Lx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Nx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:Fx,lights_fragment_maps:zx,lights_fragment_end:Hx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:$x,map_particle_fragment:Xx,map_particle_pars_fragment:jx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Zx,morphcolor_vertex:Kx,morphnormal_vertex:Qx,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:v_,roughnessmap_fragment:x_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:b_,shadowmask_pars_fragment:S_,skinbase_vertex:E_,skinning_pars_vertex:w_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:P_,tonemapping_pars_fragment:I_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:U_,uv_pars_vertex:N_,uv_vertex:O_,worldpos_vertex:B_,background_vert:F_,background_frag:z_,backgroundCube_vert:H_,backgroundCube_frag:k_,cube_vert:V_,cube_frag:G_,depth_vert:W_,depth_frag:q_,distanceRGBA_vert:$_,distanceRGBA_frag:X_,equirect_vert:j_,equirect_frag:Y_,linedashed_vert:J_,linedashed_frag:Z_,meshbasic_vert:K_,meshbasic_frag:Q_,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:fy,points_frag:dy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:vy},pt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},pi={basic:{uniforms:fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:fn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:fn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:fn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:fn([pt.points,pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:fn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:fn([pt.common,pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:fn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:fn([pt.sprite,pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:fn([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:fn([pt.lights,pt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};pi.physical={uniforms:fn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Lc={r:0,b:0,g:0},Fs=new yn,xy=new Bt;function _y(i,t,e,n,s,r,a){let o=new Lt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=m(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let T=m(_);T&&(T.isCubeTexture||T.mapping===ja)?(h===void 0&&(h=new ut(new tn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Bs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(_.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(Fs)),h.material.toneMapped=le.getTransfer(T.colorSpace)!==fe,(f!==T||d!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ut(new Le(2,2),new ze({name:"BackgroundMaterial",uniforms:Bs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Lc,ku(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g,dispose:M}}function yy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,I,D,F,G){let X=!1,$=f(F,D,I);r!==$&&(r=$,c(r.object)),X=u(b,F,D,G),X&&m(b,F,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(b,I,D,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,I,D){let F=D.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let X=G[I.id];X===void 0&&(X={},G[I.id]=X);let $=X[F];return $===void 0&&($=d(l()),X[F]=$),$}function d(b){let I=[],D=[],F=[];for(let G=0;G<e;G++)I[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function u(b,I,D,F){let G=r.attributes,X=I.attributes,$=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let ht=G[k],yt=X[k];if(yt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function m(b,I,D,F){let G={},X=I.attributes,$=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let ht=X[k];ht===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));let yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),G[k]=yt,$++}r.attributes=G,r.attributesNum=$,r.index=F}function x(){let b=r.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){let D=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),G[b]!==I&&(i.vertexAttribDivisor(b,I),G[b]=I)}function M(){let b=r.newAttributes,I=r.enabledAttributes;for(let D=0,F=I.length;D<F;D++)I[D]!==b[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(b,I,D,F,G,X,$){$===!0?i.vertexAttribIPointer(b,I,D,G,X):i.vertexAttribPointer(b,I,D,F,G,X)}function _(b,I,D,F){x();let G=F.attributes,X=D.getAttributes(),$=I.defaultAttributeValues;for(let j in X){let k=X[j];if(k.location>=0){let nt=G[j];if(nt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){let ht=nt.normalized,yt=nt.itemSize,Nt=t.get(nt);if(Nt===void 0)continue;let $t=Nt.buffer,ee=Nt.type,ie=Nt.bytesPerElement,Y=ee===i.INT||ee===i.UNSIGNED_INT||nt.gpuType===Jl;if(nt.isInterleavedBufferAttribute){let K=nt.data,Mt=K.stride,zt=nt.offset;if(K.isInstancedInterleavedBuffer){for(let Ut=0;Ut<k.locationSize;Ut++)p(k.location+Ut,K.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ut=0;Ut<k.locationSize;Ut++)g(k.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Ut=0;Ut<k.locationSize;Ut++)y(k.location+Ut,yt/k.locationSize,ee,ht,Mt*ie,(zt+yt/k.locationSize*Ut)*ie,Y)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,nt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let K=0;K<k.locationSize;K++)y(k.location+K,yt/k.locationSize,ee,ht,yt*ie,yt/k.locationSize*K*ie,Y)}}else if($!==void 0){let ht=$[j];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(k.location,ht);break;case 3:i.vertexAttrib3fv(k.location,ht);break;case 4:i.vertexAttrib4fv(k.location,ht);break;default:i.vertexAttrib1fv(k.location,ht)}}}}M()}function T(){P();for(let b in n){let I=n[b];for(let D in I){let F=I[D];for(let G in F)h(F[G].object),delete F[G];delete I[D]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let D in I){let F=I[D];for(let G in F)h(F[G].object),delete F[G];delete I[D]}delete n[b.id]}function R(b){for(let I in n){let D=n[I];if(D[b.id]===void 0)continue;let F=D[b.id];for(let G in F)h(F[G].object),delete F[G];delete D[b.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function My(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function by(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$n&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Sy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,y=M*4,_=p.clippingState||null;l.value=_,_=h(m,d,y,u);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=u;y!==x;++y,_+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ey(i){let t=new WeakMap;function e(a,o){return o===Xl?a.mapping=Ns:o===jl&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xl||o===jl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new gl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Br=4,Im=[.125,.215,.35,.446,.526,.582],ks=20,qu=new Us,Lm=new Lt,$u=null,Xu=0,ju=0,Yu=!1,Hs=(1+Math.sqrt(5))/2,Or=1/Hs,Dm=[new L(-Hs,Or,0),new L(Hs,Or,0),new L(-Or,0,Hs),new L(Or,0,Hs),new L(0,Hs,-Or),new L(0,Hs,Or),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wy=new L,jn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wy}=r;$u=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($u,Xu,ju),this._renderer.xr.enabled=Yu,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$u=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Xn,format:Ln,colorSpace:Rs,depthBuffer:!1},s=Um(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Um(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ty(r)),this._blurMaterial=Ay(r,t,e)}return s}_compileMaterial(t){let e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,qu)}_sceneToCubeUV(t,e,n,s,r){let l=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Lm),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Oe({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new ut(new tn,x),p=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(Lm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Dc(s,_*T,y>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ns||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Dc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,qu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dm[(s-r-1)%Dm.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ut(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ks-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],M=0;for(let R=0;R<ks;++R){let P=R/x,S=Math.exp(-P*P/2);p.push(S),R===0?M+=S:R<g&&(M+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[s],T=3*_*(s>y-Br?s-y+Br:0),A=4*(this._cubeSize-_);Dc(e,T,A,3*_,2*_),l.setRenderTarget(e),l.render(f,qu)}};function Ty(i){let t=[],e=[],n=[],s=i,r=i-Br+1+Im.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Br?l=Im[a-i+Br-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*u),y=new Float32Array(g*m*u),_=new Float32Array(p*m*u);for(let A=0;A<u;A++){let R=A%3*2/3-1,P=A>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(S,x*m*A),y.set(d,g*m*A);let b=[A,A,A,A,A,A];_.set(b,p*m*A)}let T=new we;T.setAttribute("position",new Ee(M,x)),T.setAttribute("uv",new Ee(y,g)),T.setAttribute("faceIndex",new Ee(_,p)),t.push(T),s>Br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Um(i,t,e){let n=new un(i,t,e);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ay(i,t,e){let n=new Float32Array(ks),s=new L(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Nm(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Om(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function af(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ry(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Xl||l===jl,h=l===Ns||l===Os;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new jn(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new jn(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Py(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let M=u.array;x=u.version;for(let y=0,_=M.length;y<_;y+=3){let T=M[y+0],A=M[y+1],R=M[y+2];d.push(T,A,A,R,R,T)}}else if(m!==void 0){let M=m.array;x=m.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let T=y+0,A=y+1,R=y+2;d.push(T,A,A,R,R,T)}}else return;let g=new(Hu(d)?Ca:Ra)(d,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Iy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=u[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ly(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dy(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;u===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*T*4*f),R=new Ta(A,_,T,f);R.type=$n,R.needsUpdate=!0;let P=y*4;for(let b=0;b<f;b++){let I=g[b],D=p[b],F=M[b],G=_*T*4*b;for(let X=0;X<I.count;X++){let $=X*P;u===!0&&(s.fromBufferAttribute(I,X),A[G+$+0]=s.x,A[G+$+1]=s.y,A[G+$+2]=s.z,A[G+$+3]=0),m===!0&&(s.fromBufferAttribute(D,X),A[G+$+4]=s.x,A[G+$+5]=s.y,A[G+$+6]=s.z,A[G+$+7]=0),x===!0&&(s.fromBufferAttribute(F,X),A[G+$+8]=s.x,A[G+$+9]=s.y,A[G+$+10]=s.z,A[G+$+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new _t(_,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Uy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var eg=new hn,Bm=new Fa(1,1),ng=new Ta,ig=new pl,sg=new Ia,Fm=[],zm=[],Hm=new Float32Array(16),km=new Float32Array(9),Vm=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fm[s];if(r===void 0&&(r=new Float32Array(s),Fm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=zm[t];e===void 0&&(e=new Int32Array(t),zm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(je(e,n))return;Vm.set(n),i.uniformMatrix2fv(this.addr,!1,Vm),Ye(e,n)}}function Hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(je(e,n))return;km.set(n),i.uniformMatrix3fv(this.addr,!1,km),Ye(e,n)}}function ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(je(e,n))return;Hm.set(n),i.uniformMatrix4fv(this.addr,!1,Hm),Ye(e,n)}}function Vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bm.compareFunction=Fu,r=Bm):r=eg,e.setTexture2D(t||r,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ig,s)}function Ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sg,s)}function Qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ng,s)}function tM(i){switch(i){case 5126:return Ny;case 35664:return Oy;case 35665:return By;case 35666:return Fy;case 35674:return zy;case 35675:return Hy;case 35676:return ky;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return qy;case 5125:return $y;case 36294:return Xy;case 36295:return jy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Qy}}function eM(i,t){i.uniform1fv(this.addr,t)}function nM(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function iM(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function sM(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function rM(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function aM(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oM(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lM(i,t){i.uniform1iv(this.addr,t)}function cM(i,t){i.uniform2iv(this.addr,t)}function hM(i,t){i.uniform3iv(this.addr,t)}function uM(i,t){i.uniform4iv(this.addr,t)}function fM(i,t){i.uniform1uiv(this.addr,t)}function dM(i,t){i.uniform2uiv(this.addr,t)}function pM(i,t){i.uniform3uiv(this.addr,t)}function mM(i,t){i.uniform4uiv(this.addr,t)}function gM(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eg,r[a])}function vM(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ig,r[a])}function xM(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sg,r[a])}function _M(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ng,r[a])}function yM(i){switch(i){case 5126:return eM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return aM;case 35676:return oM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return _M}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tM(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function Gm(i,t){i.seq.push(t),i.map[t.id]=t}function MM(i,t,e){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),a=Ju.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gm(e,c===void 0?new Zu(o,i,t):new Ku(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Qu(o),Gm(e,f)),e=f}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);MM(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bM=37297,SM=0;function EM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qm=new jt;function wM(i){le._getMatrix(qm,le.workingColorSpace,i);let t=`mat3( ${qm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ea:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $m(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+EM(i.getShaderSource(t),o)}else return r}function TM(i,t){let e=wM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function AM(i,t){let e;switch(t){case kl:e="Linear";break;case Vl:e="Reinhard";break;case Gl:e="Cineon";break;case Wl:e="ACESFilmic";break;case $l:e="AgX";break;case qn:e="Neutral";break;case ql:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new L;function RM(){le.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function PM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function IM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function to(i){return i!==""}function Xm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(LM,UM)}var DM=new Map;function UM(i,t){let e=Qt[t];if(e===void 0){let n=DM.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tf(e)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(i){return i.replace(NM,OM)}function OM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function BM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fi?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function FM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function HM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function kM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function VM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=BM(e),c=FM(e),h=zM(e),f=HM(e),d=kM(e),u=CM(e),m=PM(r),x=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(to).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(to).join(`
`),p.length>0&&(p+=`
`)):(g=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,TM("linearToOutputTexel",e.outputColorSpace),RM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=tf(a),a=Xm(a,e),a=jm(a,e),o=tf(o),o=Xm(o,e),o=jm(o,e),a=Ym(a),o=Ym(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+g+a,_=M+p+o,T=Wm(s,s.VERTEX_SHADER,y),A=Wm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(A)||"",X=D.trim(),$=F.trim(),j=G.trim(),k=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{let ht=$m(s,T,"vertex"),yt=$m(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ht+`
`+yt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||j==="")&&(nt=!1);nt&&(I.diagnostics={runnable:k,programLog:X,vertexShader:{log:$,prefix:g},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(A),P=new Fr(s,x),S=IM(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,bM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=SM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var GM=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};function WM(i,t,e,n,s,r,a){let o=new Aa,l=new ef,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,I,D,F){let G=D.fog,X=F.geometry,$=S.isMeshStandardMaterial?D.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),k=j&&j.mapping===ja?j.image.height:null,nt=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=ht!==void 0?ht.length:0,Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let $t,ee,ie,Y;if(nt){let de=pi[nt];$t=de.vertexShader,ee=de.fragmentShader}else $t=S.vertexShader,ee=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let K=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,ce=!!S.map,on=!!S.matcap,U=!!j,Re=!!S.aoMap,Xt=!!S.lightMap,Vt=!!S.bumpMap,Tt=!!S.normalMap,Ce=!!S.displacementMap,At=!!S.emissiveMap,Zt=!!S.metalnessMap,Ke=!!S.roughnessMap,He=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,Z=S.sheen>0,et=S.transmission>0,J=He&&!!S.anisotropyMap,Dt=C&&!!S.clearcoatMap,lt=C&&!!S.clearcoatNormalMap,Ct=C&&!!S.clearcoatRoughnessMap,Pt=V&&!!S.iridescenceMap,rt=V&&!!S.iridescenceThicknessMap,xt=Z&&!!S.sheenColorMap,kt=Z&&!!S.sheenRoughnessMap,It=!!S.specularMap,mt=!!S.specularColorMap,Yt=!!S.specularIntensityMap,N=et&&!!S.transmissionMap,at=et&&!!S.thicknessMap,ft=!!S.gradientMap,St=!!S.alphaMap,it=S.alphaTest>0,Q=!!S.alphaHash,wt=!!S.extensions,qt=Oi;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(qt=i.toneMapping);let be={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:ee,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Rs,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:on,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:k,aoMap:Re,lightMap:Xt,bumpMap:Vt,normalMap:Tt,displacementMap:d&&Ce,emissiveMap:At,normalMapObjectSpace:Tt&&S.normalMapType===xm,normalMapTangentSpace:Tt&&S.normalMapType===Ic,metalnessMap:Zt,roughnessMap:Ke,anisotropy:He,anisotropyMap:J,clearcoat:C,clearcoatMap:Dt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:V,iridescenceMap:Pt,iridescenceThicknessMap:rt,sheen:Z,sheenColorMap:xt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:mt,specularIntensityMap:Yt,transmission:et,transmissionMap:N,thicknessMap:at,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:it,alphaHash:Q,combine:S.combine,mapUv:ce&&x(S.map.channel),aoMapUv:Re&&x(S.aoMap.channel),lightMapUv:Xt&&x(S.lightMap.channel),bumpMapUv:Vt&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:Ce&&x(S.displacementMap.channel),emissiveMapUv:At&&x(S.emissiveMap.channel),metalnessMapUv:Zt&&x(S.metalnessMap.channel),roughnessMapUv:Ke&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Dt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(S.sheenRoughnessMap.channel),specularMapUv:It&&x(S.specularMap.channel),specularColorMapUv:mt&&x(S.specularColorMap.channel),specularIntensityMapUv:Yt&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:at&&x(S.thicknessMap.channel),alphaMapUv:St&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Tt||He),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(ce||St),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:At&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let b=m[S.type],I;if(b){let D=pi[b];I=Fi.clone(D.uniforms)}else I=S.uniforms;return I}function T(S,b){let I;for(let D=0,F=h.length;D<F;D++){let G=h[D];if(G.cacheKey===b){I=G,++I.usedTimes;break}}return I===void 0&&(I=new VM(i,b,S,r),h.push(I)),I}function A(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function qM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $M(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Km(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||$M),n.length>1&&n.sort(d||Zm),s.length>1&&s.sort(d||Zm)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function XM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Km,i.set(n,[a])):s>=r.length?(a=new Km,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function YM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var JM=0;function ZM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function KM(i){let t=new jM,e=YM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Bt,a=new Bt;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,M=0,y=0,_=0,T=0,A=0,R=0;c.sort(ZM);for(let S=0,b=c.length;S<b;S++){let I=c[S],D=I.color,F=I.intensity,G=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*F,f+=D.g*F,d+=D.b*F;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],F);R++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=I.shadow.matrix,M++}n.directional[u]=$,u++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(D).multiplyScalar(F),$.distance=G,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[x]=$;let j=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(D).multiplyScalar(F),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=$,g++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let j=I.shadow,k=e.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=$,m++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(F),$.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==u||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=u,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=R,n.version=JM++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Qm(i){let t=new KM(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function QM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qm(i),t.set(s,[o])):r>=a.length?(o=new Qm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n1(i,t,e){let n=new Pr,s=new _t,r=new _t,a=new ue,o=new yl({depthPacking:vm}),l=new Ml,c={},h=e.maxTextureSize,f={[Pi]:rn,[rn]:Pi,[Mn]:Mn},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let p=this.type;this.render=function(A,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ri),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==di&&this.type===di,G=p===di&&this.type!==di;for(let X=0,$=A.length;X<$;X++){let j=A[X],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let nt=k.getFrameExtents();if(s.multiply(nt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y)),k.map===null||F===!0||G===!0){let yt=this.type!==di?{minFilter:_n,magFilter:_n}:{};k.map!==null&&k.map.dispose(),k.map=new un(s.x,s.y,yt),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ht=k.getViewportCount();for(let yt=0;yt<ht;yt++){let Nt=k.getViewport(yt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),D.viewport(a),k.updateMatrices(j,yt),n=k.getFrustum(),_(R,P,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===di&&M(k,P),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,I)};function M(A,R){let P=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,u,x,null)}function y(A,R,P,S){let b=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=b.uuid,F=R.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let X=G[F];X===void 0&&(X=b.clone(),G[F]=X,R.addEventListener("dispose",T)),b=X}if(b.visible=R.visible,b.wireframe=R.wireframe,S===di?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=P}return b}function _(A,R,P,S,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let F=t.update(A),G=A.material;if(Array.isArray(G)){let X=F.groups;for(let $=0,j=X.length;$<j;$++){let k=X[$],nt=G[k.materialIndex];if(nt&&nt.visible){let ht=y(A,nt,S,b);A.onBeforeShadow(i,A,R,P,F,ht,k),i.renderBufferDirect(P,null,F,ht,A,k),A.onAfterShadow(i,A,R,P,F,ht,k)}}}else if(G.visible){let X=y(A,G,S,b);A.onBeforeShadow(i,A,R,P,F,X,null),i.renderBufferDirect(P,null,F,X,A,null),A.onAfterShadow(i,A,R,P,F,X,null)}}let D=A.children;for(let F=0,G=D.length;F<G;F++)_(D[F],R,P,S,b)}function T(A){A.target.removeEventListener("dispose",T);for(let P in c){let S=c[P],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var i1={[Dl]:Ul,[Nl]:Fl,[Ol]:zl,[As]:Bl,[Ul]:Dl,[Fl]:Nl,[zl]:Ol,[Bl]:As};function s1(i,t){function e(){let N=!1,at=new ue,ft=null,St=new ue(0,0,0,0);return{setMask:function(it){ft!==it&&!N&&(i.colorMask(it,it,it,it),ft=it)},setLocked:function(it){N=it},setClear:function(it,Q,wt,qt,be){be===!0&&(it*=qt,Q*=qt,wt*=qt),at.set(it,Q,wt,qt),St.equals(at)===!1&&(i.clearColor(it,Q,wt,qt),St.copy(at))},reset:function(){N=!1,ft=null,St.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,ft=null,St=null,it=null;return{setReversed:function(Q){if(at!==Q){let wt=t.get("EXT_clip_control");Q?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),at=Q;let qt=it;it=null,this.setClear(qt)}},getReversed:function(){return at},setTest:function(Q){Q?K(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Q){ft!==Q&&!N&&(i.depthMask(Q),ft=Q)},setFunc:function(Q){if(at&&(Q=i1[Q]),St!==Q){switch(Q){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Q}},setLocked:function(Q){N=Q},setClear:function(Q){it!==Q&&(at&&(Q=1-Q),i.clearDepth(Q),it=Q)},reset:function(){N=!1,ft=null,St=null,it=null,at=!1}}}function s(){let N=!1,at=null,ft=null,St=null,it=null,Q=null,wt=null,qt=null,be=null;return{setTest:function(de){N||(de?K(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(de){at!==de&&!N&&(i.stencilMask(de),at=de)},setFunc:function(de,yi,li){(ft!==de||St!==yi||it!==li)&&(i.stencilFunc(de,yi,li),ft=de,St=yi,it=li)},setOp:function(de,yi,li){(Q!==de||wt!==yi||qt!==li)&&(i.stencilOp(de,yi,li),Q=de,wt=yi,qt=li)},setLocked:function(de){N=de},setClear:function(de){be!==de&&(i.clearStencil(de),be=de)},reset:function(){N=!1,at=null,ft=null,St=null,it=null,Q=null,wt=null,qt=null,be=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,M=null,y=null,_=null,T=null,A=null,R=new Lt(0,0,0),P=0,S=!1,b=null,I=null,D=null,F=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=j>=2);let nt=null,ht={},yt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),$t=new ue().fromArray(yt),ee=new ue().fromArray(Nt);function ie(N,at,ft,St){let it=new Uint8Array(4),Q=i.createTexture();i.bindTexture(N,Q),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ft;wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(at+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return Q}let Y={};Y[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(As),Vt(!1),Tt(Tu),K(i.CULL_FACE),Re(ri);function K(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function zt(N,at){return f[N]!==at?(i.bindFramebuffer(N,at),f[N]=at,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=at),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ut(N,at){let ft=u,St=!1;if(N){ft=d.get(at),ft===void 0&&(ft=[],d.set(at,ft));let it=N.textures;if(ft.length!==it.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,wt=it.length;Q<wt;Q++)ft[Q]=i.COLOR_ATTACHMENT0+Q;ft.length=it.length,St=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,St=!0);St&&i.drawBuffers(ft)}function ce(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let on={[ts]:i.FUNC_ADD,[Yp]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};on[Zp]=i.MIN,on[Kp]=i.MAX;let U={[Qp]:i.ZERO,[tm]:i.ONE,[em]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[om]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[im]:i.DST_ALPHA,[nm]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[am]:i.ONE_MINUS_DST_COLOR,[sm]:i.ONE_MINUS_DST_ALPHA,[lm]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[hm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(N,at,ft,St,it,Q,wt,qt,be,de){if(N===ri){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),N!==jp){if(N!==g||de!==S){if((p!==ts||_!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,_=ts),de)switch(N){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,y=null,T=null,A=null,R.set(0,0,0),P=0,g=N,S=de}return}it=it||at,Q=Q||ft,wt=wt||St,(at!==p||it!==_)&&(i.blendEquationSeparate(on[at],on[it]),p=at,_=it),(ft!==M||St!==y||Q!==T||wt!==A)&&(i.blendFuncSeparate(U[ft],U[St],U[Q],U[wt]),M=ft,y=St,T=Q,A=wt),(qt.equals(R)===!1||be!==P)&&(i.blendColor(qt.r,qt.g,qt.b,be),R.copy(qt),P=be),g=N,S=!1}function Xt(N,at){N.side===Mn?Mt(i.CULL_FACE):K(i.CULL_FACE);let ft=N.side===rn;at&&(ft=!ft),Vt(ft),N.blending===Ts&&N.transparent===!1?Re(ri):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let St=N.stencilWrite;o.setTest(St),St&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),At(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Tt(N){N!==$p?(K(i.CULL_FACE),N!==I&&(N===Tu?i.cullFace(i.BACK):N===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),I=N}function Ce(N){N!==D&&($&&i.lineWidth(N),D=N)}function At(N,at,ft){N?(K(i.POLYGON_OFFSET_FILL),(F!==at||G!==ft)&&(i.polygonOffset(at,ft),F=at,G=ft)):Mt(i.POLYGON_OFFSET_FILL)}function Zt(N){N?K(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Ke(N){N===void 0&&(N=i.TEXTURE0+X-1),nt!==N&&(i.activeTexture(N),nt=N)}function He(N,at,ft){ft===void 0&&(nt===null?ft=i.TEXTURE0+X-1:ft=nt);let St=ht[ft];St===void 0&&(St={type:void 0,texture:void 0},ht[ft]=St),(St.type!==N||St.texture!==at)&&(nt!==ft&&(i.activeTexture(ft),nt=ft),i.bindTexture(N,at||Y[N]),St.type=N,St.texture=at)}function C(){let N=ht[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function kt(N){ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function It(N,at){let ft=c.get(at);ft===void 0&&(ft=new WeakMap,c.set(at,ft));let St=ft.get(N);St===void 0&&(St=i.getUniformBlockIndex(at,N.name),ft.set(N,St))}function mt(N,at){let St=c.get(at).get(N);l.get(at)!==St&&(i.uniformBlockBinding(at,St,N.__bindingPointIndex),l.set(at,St))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,ht={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,M=null,y=null,_=null,T=null,A=null,R=new Lt(0,0,0),P=0,S=!1,b=null,I=null,D=null,F=null,G=null,$t.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:Mt,bindFramebuffer:zt,drawBuffers:Ut,useProgram:ce,setBlending:Re,setMaterial:Xt,setFlipSided:Vt,setCullFace:Tt,setLineWidth:Ce,setPolygonOffset:At,setScissorTest:Zt,activeTexture:Ke,bindTexture:He,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Pt,texImage3D:rt,updateUBOMapping:It,uniformBlockBinding:mt,texStorage2D:lt,texStorage3D:Ct,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Dt,scissor:xt,viewport:kt,reset:Yt}}function r1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return u?new OffscreenCanvas(C,E):Sr("canvas")}function x(C,E,V){let Z=1,et=He(C);if((et.width>V||et.height>V)&&(Z=V/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(Z*et.width),Dt=Math.floor(Z*et.height);f===void 0&&(f=m(J,Dt));let lt=E?m(J,Dt):f;return lt.width=J,lt.height=Dt,lt.getContext("2d").drawImage(C,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Dt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,V,Z,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=E;if(E===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),E===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let Dt=et?Ea:le.getTransfer(Z);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Dt===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(C,E){let V;return C?E===null||E===ss||E===Ur?V=i.DEPTH24_STENCIL8:E===$n?V=i.DEPTH32F_STENCIL8:E===Dr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ss||E===Ur?V=i.DEPTH_COMPONENT24:E===$n?V=i.DEPTH_COMPONENT32F:E===Dr&&(V=i.DEPTH_COMPONENT16),V}function T(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==ei?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=C.target;E.removeEventListener("dispose",A),P(E),E.isVideoTexture&&h.delete(E)}function R(C){let E=C.target;E.removeEventListener("dispose",R),b(E)}function P(C){let E=n.get(C);if(E.__webglInit===void 0)return;let V=C.source,Z=d.get(V);if(Z){let et=Z[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(C),Object.keys(Z).length===0&&d.delete(V)}n.remove(C)}function S(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let V=C.source,Z=d.get(V);delete Z[E.__cacheKey],a.memory.textures--}function b(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let et=0;et<E.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=C.textures;for(let Z=0,et=V.length;Z<et;Z++){let J=n.get(V[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(C)}let I=0;function D(){I=0}function F(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function G(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function X(C,E){let V=n.get(C);if(C.isVideoTexture&&Zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,C,E);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function $(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Y(V,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function j(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Y(V,C,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function k(C,E){let V=n.get(C);if(C.version>0&&V.__version!==C.version){K(V,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let nt={[Mr]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},ht={[_n]:i.NEAREST,[mm]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},yt={[_m]:i.NEVER,[wm]:i.ALWAYS,[ym]:i.LESS,[Fu]:i.LEQUAL,[Mm]:i.EQUAL,[Em]:i.GEQUAL,[bm]:i.GREATER,[Sm]:i.NOTEQUAL};function Nt(C,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ei||E.magFilter===Yl||E.magFilter===Ya||E.magFilter===is||E.minFilter===ei||E.minFilter===Yl||E.minFilter===Ya||E.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,nt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,nt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,nt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==Ya&&E.minFilter!==is||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));let Z=E.source,et=d.get(Z);et===void 0&&(et={},d.set(Z,et));let J=G(E);if(J!==C.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[J].usedTimes++;let Dt=et[C.__cacheKey];Dt!==void 0&&(et[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(E)),C.__cacheKey=J,C.__webglTexture=et[J].texture}return V}function ee(C,E,V){return Math.floor(Math.floor(C/V)/E)}function ie(C,E,V,Z){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,Z,E.data);else{J.sort((rt,xt)=>rt.start-xt.start);let Dt=0;for(let rt=1;rt<J.length;rt++){let xt=J[Dt],kt=J[rt],It=xt.start+xt.count,mt=ee(kt.start,E.width,4),Yt=ee(xt.start,E.width,4);kt.start<=It+1&&mt===Yt&&ee(kt.start+kt.count-1,E.width,4)===mt?xt.count=Math.max(xt.count,kt.start+kt.count-xt.start):(++Dt,J[Dt]=kt)}J.length=Dt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let rt=0,xt=J.length;rt<xt;rt++){let kt=J[rt],It=Math.floor(kt.start/4),mt=Math.ceil(kt.count/4),Yt=It%E.width,N=Math.floor(It/E.width),at=mt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Yt,N,at,ft,V,Z,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(C,E,V){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let et=$t(C,E),J=E.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+V);let Dt=n.get(J);if(J.version!==Dt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let lt=le.getPrimaries(le.workingColorSpace),Ct=E.colorSpace===Bi?null:le.getPrimaries(E.colorSpace),Pt=E.colorSpace===Bi||lt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let rt=x(E.image,!1,s.maxTextureSize);rt=Ke(E,rt);let xt=r.convert(E.format,E.colorSpace),kt=r.convert(E.type),It=y(E.internalFormat,xt,kt,E.colorSpace,E.isVideoTexture);Nt(Z,E);let mt,Yt=E.mipmaps,N=E.isVideoTexture!==!0,at=Dt.__version===void 0||et===!0,ft=J.dataReady,St=T(E,rt);if(E.isDepthTexture)It=_(E.format===Nr,E.type),at&&(N?e.texStorage2D(i.TEXTURE_2D,1,It,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,xt,kt,null));else if(E.isDataTexture)if(Yt.length>0){N&&at&&e.texStorage2D(i.TEXTURE_2D,St,It,Yt[0].width,Yt[0].height);for(let it=0,Q=Yt.length;it<Q;it++)mt=Yt[it],N?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,kt,mt.data):e.texImage2D(i.TEXTURE_2D,it,It,mt.width,mt.height,0,xt,kt,mt.data);E.generateMipmaps=!1}else N?(at&&e.texStorage2D(i.TEXTURE_2D,St,It,rt.width,rt.height),ft&&ie(E,rt,xt,kt)):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,xt,kt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,Yt[0].width,Yt[0].height,rt.depth);for(let it=0,Q=Yt.length;it<Q;it++)if(mt=Yt[it],E.format!==Ln)if(xt!==null)if(N){if(ft)if(E.layerUpdates.size>0){let wt=Wu(mt.width,mt.height,E.format,E.type);for(let qt of E.layerUpdates){let be=mt.data.subarray(qt*wt/mt.data.BYTES_PER_ELEMENT,(qt+1)*wt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,qt,mt.width,mt.height,1,xt,be)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,rt.depth,xt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,It,mt.width,mt.height,rt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,rt.depth,xt,kt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,It,mt.width,mt.height,rt.depth,0,xt,kt,mt.data)}else{N&&at&&e.texStorage2D(i.TEXTURE_2D,St,It,Yt[0].width,Yt[0].height);for(let it=0,Q=Yt.length;it<Q;it++)mt=Yt[it],E.format!==Ln?xt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,It,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,kt,mt.data):e.texImage2D(i.TEXTURE_2D,it,It,mt.width,mt.height,0,xt,kt,mt.data)}else if(E.isDataArrayTexture)if(N){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,rt.width,rt.height,rt.depth),ft)if(E.layerUpdates.size>0){let it=Wu(rt.width,rt.height,E.format,E.type);for(let Q of E.layerUpdates){let wt=rt.data.subarray(Q*it/rt.data.BYTES_PER_ELEMENT,(Q+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,xt,kt,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,rt.width,rt.height,rt.depth,0,xt,kt,rt.data);else if(E.isData3DTexture)N?(at&&e.texStorage3D(i.TEXTURE_3D,St,It,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,It,rt.width,rt.height,rt.depth,0,xt,kt,rt.data);else if(E.isFramebufferTexture){if(at)if(N)e.texStorage2D(i.TEXTURE_2D,St,It,rt.width,rt.height);else{let it=rt.width,Q=rt.height;for(let wt=0;wt<St;wt++)e.texImage2D(i.TEXTURE_2D,wt,It,it,Q,0,xt,kt,null),it>>=1,Q>>=1}}else if(Yt.length>0){if(N&&at){let it=He(Yt[0]);e.texStorage2D(i.TEXTURE_2D,St,It,it.width,it.height)}for(let it=0,Q=Yt.length;it<Q;it++)mt=Yt[it],N?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,xt,kt,mt):e.texImage2D(i.TEXTURE_2D,it,It,xt,kt,mt);E.generateMipmaps=!1}else if(N){if(at){let it=He(rt);e.texStorage2D(i.TEXTURE_2D,St,It,it.width,it.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,It,xt,kt,rt);g(E)&&p(Z),Dt.__version=J.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function K(C,E,V){if(E.image.length!==6)return;let Z=$t(C,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let J=n.get(et);if(et.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);let Dt=le.getPrimaries(le.workingColorSpace),lt=E.colorSpace===Bi?null:le.getPrimaries(E.colorSpace),Ct=E.colorSpace===Bi||Dt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Pt&&!rt?xt[Q]=x(E.image[Q],!0,s.maxCubemapSize):xt[Q]=rt?E.image[Q].image:E.image[Q],xt[Q]=Ke(E,xt[Q]);let kt=xt[0],It=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),Yt=y(E.internalFormat,It,mt,E.colorSpace),N=E.isVideoTexture!==!0,at=J.__version===void 0||Z===!0,ft=et.dataReady,St=T(E,kt);Nt(i.TEXTURE_CUBE_MAP,E);let it;if(Pt){N&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,kt.width,kt.height);for(let Q=0;Q<6;Q++){it=xt[Q].mipmaps;for(let wt=0;wt<it.length;wt++){let qt=it[wt];E.format!==Ln?It!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,qt.width,qt.height,It,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,Yt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,qt.width,qt.height,It,mt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,Yt,qt.width,qt.height,0,It,mt,qt.data)}}}else{if(it=E.mipmaps,N&&at){it.length>0&&St++;let Q=He(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,It,mt,xt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,xt[Q].width,xt[Q].height,0,It,mt,xt[Q].data);for(let wt=0;wt<it.length;wt++){let be=it[wt].image[Q].image;N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,be.width,be.height,It,mt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,Yt,be.width,be.height,0,It,mt,be.data)}}else{N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,mt,xt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,It,mt,xt[Q]);for(let wt=0;wt<it.length;wt++){let qt=it[wt];N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,It,mt,qt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,Yt,It,mt,qt.image[Q])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Mt(C,E,V,Z,et,J){let Dt=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),Ct=y(V.internalFormat,Dt,lt,V.colorSpace),Pt=n.get(E),rt=n.get(V);if(rt.__renderTarget=E,!Pt.__hasExternalTextures){let xt=Math.max(1,E.width>>J),kt=Math.max(1,E.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Ct,xt,kt,E.depth,0,Dt,lt,null):e.texImage2D(et,J,Ct,xt,kt,0,Dt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,rt.__webglTexture,0,Ce(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,rt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(C,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,J=_(E.stencilBuffer,et),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Ce(E);At(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,J,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{let Z=E.textures;for(let et=0;et<Z.length;et++){let J=Z[et],Dt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),Ct=y(J.internalFormat,Dt,lt,J.colorSpace),Pt=Ce(E);V&&At(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,E.width,E.height):At(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let et=Z.__webglTexture,J=Ce(E);if(E.depthTexture.format===br)At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(E.depthTexture.format===Nr)At(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ce(C){let E=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?Ut(E.__webglFramebuffer[0],C):Ut(E.__webglFramebuffer,C)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),zt(E.__webglDepthbuffer[Z],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),zt(E.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(C,E,V){let Z=n.get(C);E!==void 0&&Mt(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ce(C)}function U(C){let E=C.texture,V=n.get(C),Z=n.get(E);C.addEventListener("dispose",R);let et=C.textures,J=C.isWebGLCubeRenderTarget===!0,Dt=et.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)V.__webglFramebuffer[lt][Ct]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let lt=0,Ct=et.length;lt<Ct;lt++){let Pt=n.get(et[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&At(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let Ct=et[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let Pt=r.convert(Ct.format,Ct.colorSpace),rt=r.convert(Ct.type),xt=y(Ct.internalFormat,Pt,rt,Ct.colorSpace,C.isXRRenderTarget===!0),kt=Ce(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)Mt(V.__webglFramebuffer[lt][Ct],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct);else Mt(V.__webglFramebuffer[lt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let lt=0,Ct=et.length;lt<Ct;lt++){let Pt=et[lt],rt=n.get(Pt),xt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Nt(xt,Pt),Mt(V.__webglFramebuffer,C,Pt,i.COLOR_ATTACHMENT0+lt,xt,0),g(Pt)&&p(xt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),Nt(lt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)Mt(V.__webglFramebuffer[Ct],C,E,i.COLOR_ATTACHMENT0,lt,Ct);else Mt(V.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,lt,0);g(E)&&p(lt),e.unbindTexture()}C.depthBuffer&&ce(C)}function Re(C){let E=C.textures;for(let V=0,Z=E.length;V<Z;V++){let et=E[V];if(g(et)){let J=M(C),Dt=n.get(et).__webglTexture;e.bindTexture(J,Dt),p(J),e.unbindTexture()}}}let Xt=[],Vt=[];function Tt(C){if(C.samples>0){if(At(C)===!1){let E=C.textures,V=C.width,Z=C.height,et=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),lt=E.length>1;if(lt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let rt=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,et,i.NEAREST),l===!0&&(Xt.length=0,Vt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Xt.push(J),Vt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let rt=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function At(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Zt(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ke(C,E){let V=C.colorSpace,Z=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Rs&&V!==Bi&&(le.getTransfer(V)===fe?(Z!==Ln||et!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=on,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=At}function a1(i,t){function e(n,s=Bi){let r,a=le.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Lu)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===Ln)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Ja||n===Za||n===Ka||n===Qa)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===_c||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new sf,p={},M=e.getContextAttributes(),y=null,_=null,T=[],A=[],R=new _t,P=null,S=new Ne;S.viewport=new ue;let b=new Ne;b.viewport=new ue;let I=[S,b],D=new Ll,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=T[Y];return K===void 0&&(K=new Ar,T[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=T[Y];return K===void 0&&(K=new Ar,T[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=T[Y];return K===void 0&&(K=new Ar,T[Y]=K),K.getHandSpace()};function X(Y){let K=A.indexOf(Y.inputSource);if(K===-1)return;let Mt=T[K];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||a),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<T.length;Y++){let K=A[Y];K!==null&&(A[Y]=null,T[Y].disconnect(K))}F=null,G=null,g.reset();for(let Y in p)delete p[Y];t.setRenderTarget(y),u=null,d=null,f=null,s=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,zt=null,Ut=null;M.depth&&(Ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?Nr:br,zt=M.stencil?Ur:ss);let ce={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new un(d.textureWidth,d.textureHeight,{format:Ln,type:ai,depthTexture:new Fa(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new un(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let K=0;K<Y.removed.length;K++){let Mt=Y.removed[K],zt=A.indexOf(Mt);zt>=0&&(A[zt]=null,T[zt].disconnect(Mt))}for(let K=0;K<Y.added.length;K++){let Mt=Y.added[K],zt=A.indexOf(Mt);if(zt===-1){for(let ce=0;ce<T.length;ce++)if(ce>=A.length){A.push(Mt),zt=ce;break}else if(A[ce]===null){A[ce]=Mt,zt=ce;break}if(zt===-1)break}let Ut=T[zt];Ut&&Ut.connect(Mt)}}let k=new L,nt=new L;function ht(Y,K,Mt){k.setFromMatrixPosition(K.matrixWorld),nt.setFromMatrixPosition(Mt.matrixWorld);let zt=k.distanceTo(nt),Ut=K.projectionMatrix.elements,ce=Mt.projectionMatrix.elements,on=Ut[14]/(Ut[10]-1),U=Ut[14]/(Ut[10]+1),Re=(Ut[9]+1)/Ut[5],Xt=(Ut[9]-1)/Ut[5],Vt=(Ut[8]-1)/Ut[0],Tt=(ce[8]+1)/ce[0],Ce=on*Vt,At=on*Tt,Zt=zt/(-Vt+Tt),Ke=Zt*-Vt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ke),Y.translateZ(Zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ut[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let He=on+Zt,C=U+Zt,E=Ce-Ke,V=At+(zt-Ke),Z=Re*U/C*He,et=Xt*U/C*He;Y.projectionMatrix.makePerspective(E,V,Z,et,He,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,Mt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),D.near=b.near=S.near=K,D.far=b.far=S.far=Mt,(F!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,G=D.far),D.layers.mask=Y.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let zt=Y.parent,Ut=D.cameras;yt(D,zt);for(let ce=0;ce<Ut.length;ce++)yt(Ut[ce],zt);Ut.length===2?ht(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),Nt(Y,D,zt)};function Nt(Y,K,Mt){Mt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ul*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let $t=null;function ee(Y,K){if(h=K.getViewerPose(c||a),m=K,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let zt=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let U=0;U<Mt.length;U++){let Re=Mt[U],Xt=null;if(u!==null)Xt=u.getViewport(Re);else{let Tt=f.getViewSubImage(d,Re);Xt=Tt.viewport,U===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let Vt=I[U];Vt===void 0&&(Vt=new Ne,Vt.layers.enable(U),Vt.viewport=new ue,I[U]=Vt),Vt.matrix.fromArray(Re.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Re.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),U===0&&(D.matrix.copy(Vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(Vt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let U=f.getDepthInformation(Mt[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let U=0;U<Mt.length;U++){let Re=Mt[U].camera;if(Re){let Xt=p[Re];Xt||(Xt=new za,p[Re]=Xt);let Vt=f.getCameraImage(Re);Xt.sourceTexture=Vt}}}}for(let Mt=0;Mt<T.length;Mt++){let zt=A[Mt],Ut=T[Mt];zt!==null&&Ut!==void 0&&Ut.update(zt,K,c||a)}$t&&$t(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let ie=new tg;ie.setAnimationLoop(ee),this.setAnimationLoop=function(Y){$t=Y},this.dispose=function(){}}},zs=new yn,c1=new Bt;function h1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ku(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,zs.copy(_),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(zs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(M,T);let A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){let y=f();M.__bindingPointIndex=y;let _=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=P.length;S<b;S++){let I=P[S];if(u(I,A,S,T)===!0){let D=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],G=0;for(let X=0;X<F.length;X++){let $=F[X],j=x($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,D+G,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,_,T){let A=M.value,R=y+"_"+_;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{let P=T[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(M){let y=M.uniforms,_=0,T=16;for(let R=0,P=y.length;R<P;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,I=S.length;b<I;b++){let D=S[b],F=Array.isArray(D.value)?D.value:[D.value];for(let G=0,X=F.length;G<X;G++){let $=F[G],j=x($),k=_%T,nt=k%j.boundary,ht=k+nt;_+=nt,ht!==0&&T-ht<j.storage&&(_+=T-ht),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=j.storage}}}let A=_%T;return A>0&&(_+=T-A),M.__size=_,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var mi=class{constructor(t={}){let{canvas:e=Tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Pe;let A=0,R=0,P=null,S=-1,b=null,I=new ue,D=new ue,F=null,G=new Lt(0),X=0,$=e.width,j=e.height,k=1,nt=null,ht=null,yt=new ue(0,0,$,j),Nt=new ue(0,0,$,j),$t=!1,ee=new Pr,ie=!1,Y=!1,K=new Bt,Mt=new L,zt=new ue,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function on(){return P===null?k:1}let U=n;function Re(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",it,!1),U===null){let B="webgl2";if(U=Re(B,w),U===null)throw Re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,Vt,Tt,Ce,At,Zt,Ke,He,C,E,V,Z,et,J,Dt,lt,Ct,Pt,rt,xt,kt,It,mt,Yt;function N(){Xt=new Cy(U),Xt.init(),It=new a1(U,Xt),Vt=new by(U,Xt,t,It),Tt=new s1(U,Xt),Vt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),Ce=new Ly(U),At=new qM,Zt=new r1(U,Xt,Tt,At,Vt,It,Ce),Ke=new Ey(_),He=new Ry(_),C=new Fv(U),mt=new yy(U,C),E=new Py(U,C,Ce,mt),V=new Uy(U,E,C,Ce),rt=new Dy(U,Vt,Zt),lt=new Sy(At),Z=new WM(_,Ke,He,Xt,Vt,mt,lt),et=new h1(_,At),J=new XM,Dt=new QM(Xt),Pt=new _y(_,Ke,He,Tt,V,u,l),Ct=new n1(_,V,Vt),Yt=new u1(U,Ce,Vt,Tt),xt=new My(U,Xt,Ce),kt=new Iy(U,Xt,Ce),Ce.programs=Z.programs,_.capabilities=Vt,_.extensions=Xt,_.properties=At,_.renderLists=J,_.shadowMap=Ct,_.state=Tt,_.info=Ce}N();let at=new rf(_,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize($,j,!1))},this.getSize=function(w){return w.set($,j)},this.setSize=function(w,B,W=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,j=B,e.width=Math.floor(w*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set($*k,j*k).floor()},this.setDrawingBufferSize=function(w,B,W){$=w,j=B,k=W,e.width=Math.floor(w*W),e.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,B,W,q){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,B,W,q),Tt.viewport(I.copy(yt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Nt)},this.setScissor=function(w,B,W,q){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,B,W,q),Tt.scissor(D.copy(Nt).multiplyScalar(k).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){Tt.setScissorTest($t=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,W=!0){let q=0;if(w){let z=!1;if(P!==null){let st=P.texture.format;z=st===nc||st===ec||st===tc}if(z){let st=P.texture.type,vt=st===ai||st===ss||st===Dr||st===Ur||st===Zl||st===Kl,Et=Pt.getClearColor(),bt=Pt.getClearAlpha(),Ht=Et.r,Gt=Et.g,Ot=Et.b;vt?(m[0]=Ht,m[1]=Gt,m[2]=Ot,m[3]=bt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Ht,x[1]=Gt,x[2]=Ot,x[3]=bt,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Pt.dispose(),J.dispose(),Dt.dispose(),At.dispose(),Ke.dispose(),He.dispose(),V.dispose(),mt.dispose(),Yt.dispose(),Z.dispose(),at.dispose(),at.removeEventListener("sessionstart",li),at.removeEventListener("sessionend",Lf),us.stop()};function ft(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ce.autoReset,B=Ct.enabled,W=Ct.autoUpdate,q=Ct.needsUpdate,z=Ct.type;N(),Ce.autoReset=w,Ct.enabled=B,Ct.autoUpdate=W,Ct.needsUpdate=q,Ct.type=z}function it(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let B=w.target;B.removeEventListener("dispose",Q),wt(B)}function wt(w){qt(w),At.remove(w)}function qt(w){let B=At.get(w).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,q,z,st){B===null&&(B=Ut);let vt=z.isMesh&&z.matrixWorld.determinant()<0,Et=e0(w,B,W,q,z);Tt.setMaterial(q,vt);let bt=W.index,Ht=1;if(q.wireframe===!0){if(bt=E.getWireframeAttribute(W),bt===void 0)return;Ht=2}let Gt=W.drawRange,Ot=W.attributes.position,re=Gt.start*Ht,ve=(Gt.start+Gt.count)*Ht;st!==null&&(re=Math.max(re,st.start*Ht),ve=Math.min(ve,(st.start+st.count)*Ht)),bt!==null?(re=Math.max(re,0),ve=Math.min(ve,bt.count)):Ot!=null&&(re=Math.max(re,0),ve=Math.min(ve,Ot.count));let Fe=ve-re;if(Fe<0||Fe===1/0)return;mt.setup(z,q,Et,W,bt);let Te,Me=xt;if(bt!==null&&(Te=C.get(bt),Me=kt,Me.setIndex(Te)),z.isMesh)q.wireframe===!0?(Tt.setLineWidth(q.wireframeLinewidth*on()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(z.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Tt.setLineWidth(Ft*on()),z.isLineSegments?Me.setMode(U.LINES):z.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else z.isPoints?Me.setMode(U.POINTS):z.isSprite&&Me.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Me.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,De=z._multiDrawCounts,he=z._multiDrawCount,wn=bt?C.get(bt).bytesPerElement:1,Ys=At.get(q).currentProgram.getUniforms();for(let Tn=0;Tn<he;Tn++)Ys.setValue(U,"_gl_DrawID",Tn),Me.render(Ft[Tn]/wn,De[Tn])}else if(z.isInstancedMesh)Me.renderInstances(re,Fe,z.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Ft);Me.renderInstances(re,Fe,De)}else Me.render(re,Fe)};function be(w,B,W){w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,xo(w,B,W),w.side=Pi,w.needsUpdate=!0,xo(w,B,W),w.side=Mn):xo(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=Dt.get(W),p.init(B),y.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let st=z.material;if(st)if(Array.isArray(st))for(let vt=0;vt<st.length;vt++){let Et=st[vt];be(Et,W,z),q.add(Et)}else be(st,W,z),q.add(st)}),p=y.pop(),q},this.compileAsync=function(w,B,W=null){let q=this.compile(w,B,W);return new Promise(z=>{function st(){if(q.forEach(function(vt){At.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){z(w);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let de=null;function yi(w){de&&de(w)}function li(){us.stop()}function Lf(){us.start()}let us=new tg;us.setAnimationLoop(yi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(w){de=w,at.setAnimationLoop(w),w===null?us.stop():us.start()},at.addEventListener("sessionstart",li),at.addEventListener("sessionend",Lf),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,P),p=Dt.get(w,y.length),p.init(B),y.push(p),K.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ee.setFromProjectionMatrix(K,ti,B.reversedDepth),Y=this.localClippingEnabled,ie=lt.init(this.clippingPlanes,Y),g=J.get(w,M.length),g.init(),M.push(g),at.enabled===!0&&at.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&fh(st,B,-1/0,_.sortObjects)}fh(w,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(nt,ht),ce=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ce&&Pt.addToRenderList(g,w),this.info.render.frame++,ie===!0&&lt.beginShadows();let W=p.state.shadowsArray;Ct.render(W,w,B),ie===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){let st=B.cameras;if(z.length>0)for(let vt=0,Et=st.length;vt<Et;vt++){let bt=st[vt];Uf(q,z,w,bt)}ce&&Pt.render(w);for(let vt=0,Et=st.length;vt<Et;vt++){let bt=st[vt];Df(g,w,bt,bt.viewport)}}else z.length>0&&Uf(q,z,w,B),ce&&Pt.render(w),Df(g,w,B);P!==null&&R===0&&(Zt.updateMultisampleRenderTarget(P),Zt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,B),mt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ie===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function fh(w,B,W,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){q&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let vt=V.update(w),Et=w.material;Et.visible&&g.push(w,vt,Et,W,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){let vt=V.update(w),Et=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(Et)){let bt=vt.groups;for(let Ht=0,Gt=bt.length;Ht<Gt;Ht++){let Ot=bt[Ht],re=Et[Ot.materialIndex];re&&re.visible&&g.push(w,vt,re,W,zt.z,Ot)}}else Et.visible&&g.push(w,vt,Et,W,zt.z,null)}}let st=w.children;for(let vt=0,Et=st.length;vt<Et;vt++)fh(st[vt],B,W,q)}function Df(w,B,W,q){let z=w.opaque,st=w.transmissive,vt=w.transparent;p.setupLightsView(W),ie===!0&&lt.setGlobalState(_.clippingPlanes,W),q&&Tt.viewport(I.copy(q)),z.length>0&&vo(z,B,W),st.length>0&&vo(st,B,W),vt.length>0&&vo(vt,B,W),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Uf(w,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Xn:ai,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let st=p.state.transmissionRenderTarget[q.id],vt=q.viewport||I;st.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),bt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(G),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Pt.render(W);let Gt=_.toneMapping;_.toneMapping=Oi;let Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ie===!0&&lt.setGlobalState(_.clippingPlanes,q),vo(w,W,q),Zt.updateMultisampleRenderTarget(st),Zt.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ve=0,Fe=B.length;ve<Fe;ve++){let Te=B[ve],Me=Te.object,Ft=Te.geometry,De=Te.material,he=Te.group;if(De.side===Mn&&Me.layers.test(q.layers)){let wn=De.side;De.side=rn,De.needsUpdate=!0,Nf(Me,W,q,Ft,De,he),De.side=wn,De.needsUpdate=!0,re=!0}}re===!0&&(Zt.updateMultisampleRenderTarget(st),Zt.updateRenderTargetMipmap(st))}_.setRenderTarget(Et,bt,Ht),_.setClearColor(G,X),Ot!==void 0&&(q.viewport=Ot),_.toneMapping=Gt}function vo(w,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,st=w.length;z<st;z++){let vt=w[z],Et=vt.object,bt=vt.geometry,Ht=vt.group,Gt=vt.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),Et.layers.test(W.layers)&&Nf(Et,B,W,bt,Gt,Ht)}}function Nf(w,B,W,q,z,st){w.onBeforeRender(_,B,W,q,z,st),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,B,W,q,w,st),z.transparent===!0&&z.side===Mn&&z.forceSinglePass===!1?(z.side=rn,z.needsUpdate=!0,_.renderBufferDirect(W,B,q,z,w,st),z.side=Pi,z.needsUpdate=!0,_.renderBufferDirect(W,B,q,z,w,st),z.side=Mn):_.renderBufferDirect(W,B,q,z,w,st),w.onAfterRender(_,B,W,q,z,st)}function xo(w,B,W){B.isScene!==!0&&(B=Ut);let q=At.get(w),z=p.state.lights,st=p.state.shadowsArray,vt=z.state.version,Et=Z.getParameters(w,z.state,st,B,W),bt=Z.getProgramCacheKey(Et),Ht=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?He:Ke).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",Q),Ht=new Map,q.programs=Ht);let Gt=Ht.get(bt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===vt)return Bf(w,Et),Gt}else Et.uniforms=Z.getUniforms(w),w.onBeforeCompile(Et,_),Gt=Z.acquireProgram(Et,bt),Ht.set(bt,Gt),q.uniforms=Et.uniforms;let Ot=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=lt.uniform),Bf(w,Et),q.needsLights=i0(w),q.lightsStateVersion=vt,q.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function Of(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Bf(w,B){let W=At.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function e0(w,B,W,q,z){B.isScene!==!0&&(B=Ut),Zt.resetTextureUnits();let st=B.fog,vt=q.isMeshStandardMaterial?B.environment:null,Et=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rs,bt=(q.isMeshStandardMaterial?He:Ke).get(q.envMap||vt),Ht=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color,Fe=Oi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=Te!==void 0?Te.length:0,Ft=At.get(q),De=p.state.lights;if(ie===!0&&(Y===!0||w!==b)){let pn=w===b&&q.id===S;lt.setState(q,w,pn)}let he=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==De.state.version||Ft.outputColorSpace!==Et||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==bt||q.fog===!0&&Ft.fog!==st||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==Gt||Ft.morphTargets!==Ot||Ft.morphNormals!==re||Ft.morphColors!==ve||Ft.toneMapping!==Fe||Ft.morphTargetsCount!==Me)&&(he=!0):(he=!0,Ft.__version=q.version);let wn=Ft.currentProgram;he===!0&&(wn=xo(q,B,z));let Ys=!1,Tn=!1,Qr=!1,Ue=wn.getUniforms(),Fn=Ft.uniforms;if(Tt.useProgram(wn.program)&&(Ys=!0,Tn=!0,Qr=!0),q.id!==S&&(S=q.id,Tn=!0),Ys||b!==w){Tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ue.setValue(U,"projectionMatrix",w.projectionMatrix),Ue.setValue(U,"viewMatrix",w.matrixWorldInverse);let xn=Ue.map.cameraPosition;xn!==void 0&&xn.setValue(U,Mt.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Tn=!0,Qr=!0)}if(z.isSkinnedMesh){Ue.setOptional(U,z,"bindMatrix"),Ue.setOptional(U,z,"bindMatrixInverse");let pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ue.setValue(U,"boneTexture",pn.boneTexture,Zt))}z.isBatchedMesh&&(Ue.setOptional(U,z,"batchingTexture"),Ue.setValue(U,"batchingTexture",z._matricesTexture,Zt),Ue.setOptional(U,z,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",z._indirectTexture,Zt),Ue.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",z._colorsTexture,Zt));let zn=W.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&rt.update(z,W,wn),(Tn||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Ue.setValue(U,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Fn.envMap.value=bt,Fn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Fn.envMapIntensity.value=B.environmentIntensity),Tn&&(Ue.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&n0(Fn,Qr),st&&q.fog===!0&&et.refreshFogUniforms(Fn,st),et.refreshMaterialUniforms(Fn,q,k,j,p.state.transmissionRenderTarget[w.id]),Fr.upload(U,Of(Ft),Fn,Zt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fr.upload(U,Of(Ft),Fn,Zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ue.setValue(U,"center",z.center),Ue.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ue.setValue(U,"normalMatrix",z.normalMatrix),Ue.setValue(U,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let pn=q.uniformsGroups;for(let xn=0,dh=pn.length;xn<dh;xn++){let fs=pn[xn];Yt.update(fs,wn),Yt.bind(fs,wn)}}return wn}function n0(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function i0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,W){let q=At.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),At.get(w.texture).__webglTexture=B,At.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let W=At.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let s0=U.createFramebuffer();this.setRenderTarget=function(w,B=0,W=0){P=w,A=B,R=W;let q=!0,z=null,st=!1,vt=!1;if(w){let bt=At.get(w);if(bt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(bt.__hasExternalTextures)Zt.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(bt.__boundDepthTexture!==Ot){if(Ot!==null&&At.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);let Gt=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?z=Gt[B][W]:z=Gt[B],st=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?z=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[W]:z=Gt,I.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else I.copy(yt).multiplyScalar(k).floor(),D.copy(Nt).multiplyScalar(k).floor(),F=$t;if(W!==0&&(z=s0),Tt.bindFramebuffer(U.FRAMEBUFFER,z)&&q&&Tt.drawBuffers(w,z),Tt.viewport(I),Tt.scissor(D),Tt.setScissorTest(F),st){let bt=At.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,W)}else if(vt){let bt=B;for(let Ht=0;Ht<w.textures.length;Ht++){let Gt=At.get(w.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,W,bt)}}else if(w!==null&&W!==0){let bt=At.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(w,B,W,q,z,st,vt,Et=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){Tt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Ht=w.textures[Et],Gt=Ht.format,Ot=Ht.type;if(!Vt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&W>=0&&W<=w.height-z&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(B,W,q,z,It.convert(Gt),It.convert(Ot),st))}finally{let Ht=P!==null?At.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,q,z,st,vt,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt)if(B>=0&&B<=w.width-q&&W>=0&&W<=w.height-z){Tt.bindFramebuffer(U.FRAMEBUFFER,bt);let Ht=w.textures[Et],Gt=Ht.format,Ot=Ht.type;if(!Vt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(B,W,q,z,It.convert(Gt),It.convert(Ot),0);let ve=P!==null?At.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,ve);let Fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Am(U,Fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(re),U.deleteSync(Fe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,W=0){let q=Math.pow(2,-W),z=Math.floor(w.image.width*q),st=Math.floor(w.image.height*q),vt=B!==null?B.x:0,Et=B!==null?B.y:0;Zt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,vt,Et,z,st),Tt.unbindTexture()};let r0=U.createFramebuffer(),a0=U.createFramebuffer();this.copyTextureToTexture=function(w,B,W=null,q=null,z=0,st=null){st===null&&(z!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let vt,Et,bt,Ht,Gt,Ot,re,ve,Fe,Te=w.isCompressedTexture?w.mipmaps[st]:w.image;if(W!==null)vt=W.max.x-W.min.x,Et=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Gt=W.min.y,Ot=W.isBox3?W.min.z:0;else{let zn=Math.pow(2,-z);vt=Math.floor(Te.width*zn),Et=Math.floor(Te.height*zn),w.isDataArrayTexture?bt=Te.depth:w.isData3DTexture?bt=Math.floor(Te.depth*zn):bt=1,Ht=0,Gt=0,Ot=0}q!==null?(re=q.x,ve=q.y,Fe=q.z):(re=0,ve=0,Fe=0);let Me=It.convert(B.format),Ft=It.convert(B.type),De;B.isData3DTexture?(Zt.setTexture3D(B,0),De=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Zt.setTexture2DArray(B,0),De=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(B,0),De=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let he=U.getParameter(U.UNPACK_ROW_LENGTH),wn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ys=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),Qr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ot);let Ue=w.isDataArrayTexture||w.isData3DTexture,Fn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let zn=At.get(w),pn=At.get(B),xn=At.get(zn.__renderTarget),dh=At.get(pn.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,dh.__webglFramebuffer);for(let fs=0;fs<bt;fs++)Ue&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(w).__webglTexture,z,Ot+fs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(B).__webglTexture,st,Fe+fs)),U.blitFramebuffer(Ht,Gt,vt,Et,re,ve,vt,Et,U.DEPTH_BUFFER_BIT,U.NEAREST);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||At.has(w)){let zn=At.get(w),pn=At.get(B);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,r0),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,a0);for(let xn=0;xn<bt;xn++)Ue?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,z,Ot+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,z),Fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,st,Fe+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,st),z!==0?U.blitFramebuffer(Ht,Gt,vt,Et,re,ve,vt,Et,U.COLOR_BUFFER_BIT,U.NEAREST):Fn?U.copyTexSubImage3D(De,st,re,ve,Fe+xn,Ht,Gt,vt,Et):U.copyTexSubImage2D(De,st,re,ve,Ht,Gt,vt,Et);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(De,st,re,ve,Fe,vt,Et,bt,Me,Ft,Te.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(De,st,re,ve,Fe,vt,Et,bt,Me,Te.data):U.texSubImage3D(De,st,re,ve,Fe,vt,Et,bt,Me,Ft,Te):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,st,re,ve,vt,Et,Me,Ft,Te.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,st,re,ve,Te.width,Te.height,Me,Te.data):U.texSubImage2D(U.TEXTURE_2D,st,re,ve,vt,Et,Me,Ft,Te);U.pixelStorei(U.UNPACK_ROW_LENGTH,he),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ys),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qr),st===0&&B.generateMipmaps&&U.generateMipmap(De),Tt.unbindTexture()},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Tt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var rg={leon:[2.98,0,.96,2.43,.66],zorro:[2.84,.02,.84,2.44,.66],lobo:[2.71,0,.92,2.42,.54],toro:[2.95,.02,.95,2.5,.53],gato:[2.86,0,.92,2.43,.68],elefante:[2.83,.02,1,2.45,.62],conejo:[2.73,0,.8,2.34,.56],panda:[2.73,0,.9,2.33,.6],pato:[2.74,0,.9,2.37,.56],tigre:[2.86,0,.92,2.36,.66]},f1={},Dn=(i,t)=>f1[i]||=new ne({roughness:.55,...t}),en=(i,t,e=0,n=0,s=0)=>{let r=new ut(i,t);return r.position.set(e,n,s),r.castShadow=!0,r},ag=(i,t=40)=>new Di(i.map(e=>new _t(...e)),t),d1={},nn=(i,t)=>d1[i]||=t(),p1={fiesta(i){let t=["#ff2f92","#25e6d6","#ffc928","#6b3df0"];for(let n=0;n<4;n++){let s=.46*(1-n/4),r=.46*(1-(n+1)/4)+.001;i.add(en(nn("fi"+n,()=>new Ie(r,s,.25,36,1,!0)),Dn("fi"+n,{color:t[n],side:2}),0,.125+n*.25))}i.add(en(nn("pom",()=>new ka(.13,1)),Dn("pom",{color:"#ffffff",flatShading:!0}),0,1.02));let e=en(nn("fib",()=>new Pn(.46,.05,12,40)),Dn("pom"),0,.02);e.rotation.x=Math.PI/2,i.add(e)},chef(i){let t=Dn("chef",{color:"#ffffff",roughness:.8});i.add(en(nn("chb",()=>new Ie(.47,.44,.4,40)),t,0,.18)),i.add(en(nn("chc",()=>new ye(.44,28,20)),t,0,.58));for(let e=0;e<7;e++){let n=e/7*6.283;i.add(en(nn("chg",()=>new ye(.29,22,16)),t,Math.cos(n)*.4,.56,Math.sin(n)*.4))}},copa(i){let t=Dn("copa",{color:"#2b2140",roughness:.4}),e=Dn("cinta",{color:"#ff2f92"});i.add(en(nn("coa",()=>ag([[0,0],[.74,0],[.78,.03],[.74,.07],[.46,.07],[.44,.3],[.5,.86],[.48,.9],[0,.9]])),t)),i.add(en(nn("coc",()=>new Ie(.462,.455,.15,40,1,!0)),e,0,.155))},charro(i){let t=Dn("charro",{color:"#c98a3c",roughness:.85,side:2}),e=Dn("bor",{color:"#ffd84a",roughness:.4}),n=Dn("cha",{color:"#c4203a"});i.add(en(nn("sa",()=>ag([[0,.02],[.45,0],[.75,0],[1.02,.1],[1.2,.28],[1.17,.3],[1,.15],[.72,.06],[.45,.08],[.36,.5],[.24,.82],[.12,.9],[0,.9]],48)),t));let s=(r,a,o,l,c)=>{let h=en(nn(r,()=>new Pn(a,o,10,56)),c,0,l);h.rotation.x=Math.PI/2,i.add(h)};s("sb",1.19,.045,.29,e),s("sc",.44,.055,.14,n),s("sd",.84,.025,.075,e)},corona(i){let t=Dn("oro",{color:"#ffc21f",roughness:.28,metalness:.35,side:2});i.add(en(nn("ka",()=>{let n=new Ie(.56,.46,.5,60,6,!0),s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getZ(r),l=s.getY(r)+.25,c=Math.atan2(o,a)/6.28318*6,h=Math.abs(c-Math.round(c))*2;s.setY(r,l*(1.2-.55*h))}return n.computeVertexNormals(),n}),t));let e=en(nn("kb",()=>new Pn(.465,.055,12,48)),t,0,.03);e.rotation.x=Math.PI/2,i.add(e);for(let n=0;n<6;n++){let s=n/6*6.28318;i.add(en(nn("kc",()=>new ye(.075,16,12)),t,Math.cos(s)*.585,.65,Math.sin(s)*.585));let r=s+.5236;i.add(en(nn("kd",()=>new ye(.07,16,12)),Dn("jo"+n%3,{color:["#ff2f92","#25b8ff","#35d06a"][n%3],roughness:.2}),Math.cos(r)*.5,.17,Math.sin(r)*.5))}}},m1=i=>{let t=Dn("len",{color:"#ff2f92",roughness:.3}),e=Dn("vid",{color:"#7fe9ff",roughness:.1,transparent:!0,opacity:.38});for(let s of[-1,1]){i.add(en(nn("la",()=>new Pn(.2,.042,14,40)),t,s*.245,0));let r=en(nn("lv",()=>new Is(.19,32)),e,s*.245,0,-.005);r.castShadow=!1,i.add(r);let a=en(nn("lp",()=>new Ie(.03,.03,.55,10)),t,s*.5,.02,-.24);a.rotation.set(Math.PI/2,0,s*-.16),i.add(a)}let n=en(nn("lb",()=>new Ie(.035,.035,.1,10)),t);n.rotation.z=Math.PI/2,i.add(n)},g1=[null,["fiesta"],["fiesta",1],["chef",1],["copa",1],["charro",1],["corona",1]];function og(i,t){let e=g1[Math.min(6,Math.max(0,t|0))];if(!e)return null;let[n,s,r,a,o]=rg[i]||rg.leon,l=new se,c=new se;if(p1[e[0]](c),c.position.set(0,n,s),c.scale.setScalar(r),c.rotation.x=-.05,l.add(c),e[1]){let h=new se;m1(h),h.position.set(0,a,o+.1),l.add(h)}return l}var kr=8e3,an=null,v1={i16:Int16Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array,f32:Float32Array,u32:Uint32Array};async function fg(i,t){let e=await fetch(i),n=+e.headers.get("content-length")||142e4,s=e.body.getReader(),r=[],a=0;for(;;){let{done:_,value:T}=await s.read();if(_)break;r.push(T),a+=T.length,t?.(Math.min(1,a/n))}let o=new Uint8Array(a),l=0;for(let _ of r)o.set(_,l),l+=_.length;let c=new TextEncoder().encode("jueguitos");for(let _=0;_<4096;_++)o[_]^=c[_%9];let h=window.DecompressionStream?await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await import("./fflate.module-VVIGE3C3.js")).gunzipSync(o).buffer,f=new DataView(h).getUint32(4,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(h,8,f))),u=8+f,m=([_,T,A])=>new v1[A](h,u+_,T),x=_=>{let T=m(_.p),A=m(_.n),R=T.length/3,P=new Float32Array(R*3),S=new Float32Array(R*3);for(let I=0;I<R;I++){let D=I*3;P[D]=T[D]/kr,P[D+1]=T[D+2]/kr,P[D+2]=-T[D+1]/kr,S[D]=A[D]/127,S[D+1]=A[D+2]/127,S[D+2]=-A[D+1]/127}let b=new we;if(b.setAttribute("position",new Ee(P,3)),b.setAttribute("normal",new Ee(S,3)),b.setAttribute("skinIndex",new Ee(new Uint8Array(m(_.j)),4)),b.setAttribute("skinWeight",new Ee(new Uint8Array(m(_.w)),4,!0)),_.c){let I=m(_.c),D=new Float32Array(I.length);for(let F=0;F<I.length;F++)D[F]=(I[F]/255)**2.2;b.setAttribute("color",new Ee(D,3))}return _.u&&b.setAttribute("uv",new Ee(new Float32Array(m(_.u)),2)),b.setIndex(new Ee(new Uint16Array(m(_.i)),1)),b},g={};for(let _ in d.chars){g[_]={};for(let T in d.chars[_])g[_][T]=x(d.chars[_][T])}let p={};for(let _ in d.shared)p[_]=x(d.shared[_]);let M={};for(let _ in d.clips)M[_]={f:d.clips[_].f,loop:d.clips[_].loop,d:m(d.clips[_].d)};let y=d.bones.map(_=>new Bt().compose(new L(_.p[0],_.p[2],-_.p[1]),new Xe(_.q[1],_.q[3],-_.q[2],_.q[0]),new L(_.s,_.s,_.s)).invert());return an={chars:g,sh:p,clips:M,inv:y,nb:d.bones.length,idx:Object.fromEntries(d.bones.map((_,T)=>[_.n,T]))},an}var x1=new ne({vertexColors:!0,roughness:.62}),_1=new ne({vertexColors:!0,roughness:.35}),y1=new ne({color:"#f4fffc",roughness:.5}),M1=["neutral","alegre","enojado","triste","guino"],lg={enojado:1,triste:1},of=new Xe,cg=new Xe,hg=new L,ug=new L(0,.66,0),Un=class{constructor(t,e,n="10",{guantes:s=!1,puno:r="#ff2f92",sombra:a=!0,w:o=0}={}){this.g=new se,this.id=t;let l=an.nb,c=Array.from({length:l},()=>new Cr);c.forEach(d=>this.g.add(d)),this.h=c,this.sk=new Oa(c,an.inv),this.huesos=an.idx,this.m={};let h=(d,u,m)=>{let x=new Ua(u,m);return x.bind(this.sk,new Bt),x.frustumCulled=!1,x.castShadow=a,x.receiveShadow=a&&d!=="kit",this.g.add(x),this.m[d]=x,x},f=an.chars[t];for(let d in f)h(d,f[d],d==="base"?x1:_1);this.tex=new Gn(zf(e,n)),this.tex.colorSpace=Pe,this.tex.anisotropy=8,this.km=new ne({map:this.tex,roughness:.8}),h("kit",an.sh.jersey,this.km),s&&(h("gu",an.sh.glove,y1),this.pm=new ne({color:r,roughness:.6}),h("pu",an.sh.cuff,this.pm)),this.viste(o),this.cara("neutral"),this.act=null,this.ant=null,this.mez=1,this.clip("idle",{fade:0}),this.t0=Math.random()*5,this.paso(0)}sienta(){let t=new L(0,1,0),e=new L(1,0,0);this.sen=Object.entries(an.idx).filter(([n])=>/^(thigh|leg|foot|toes)/.test(n)).map(([n,s])=>[s,new Xe().setFromAxisAngle(t,n.endsWith(".l")?.3:-.3).multiply(new Xe().setFromAxisAngle(e,-1.42))])}viste(t){if(this.w===t)return;this.w=t,this.go?.removeFromParent();let e=og(this.id,t);if(this.go=null,e){let n=an.idx["c_head.x"],s=this.go=new se;s.add(e),s.matrixAutoUpdate=!1,s.matrix.copy(an.inv[n]),this.h[n].add(s)}}cara(t){this.exp=t;for(let n of M1)this.m[n]&&(this.m[n].visible=n===t);let e=!!this.m.shut;this.m.open&&(this.m.open.visible=!(e&&lg[t])),e&&(this.m.shut.visible=!!lg[t])}clip(t,{fade:e=.18,vel:n=1,desde:s=0}={}){this.ant=this.act,this.act={c:an.clips[t],n:t,t:s,vel:n},this.mez=e?0:1,this.fade=e||1}muestra(t,e,n,s){let{c:r}=t,a=t.t*24;r.loop?a%=r.f:a=Math.min(a,r.f-1);let o=Math.floor(a),l=r.loop?(o+1)%r.f:Math.min(o+1,r.f-1),c=a-o,h=an.nb*8,f=o*h+e*8,d=l*h+e*8,u=r.d,m=x=>u[f+x]+(u[d+x]-u[f+x])*c;return n.set(m(0)/kr,m(2)/kr,-m(1)/kr),s.set(u[f+4],u[f+6],-u[f+5],u[f+3]).normalize(),cg.set(u[d+4],u[d+6],-u[d+5],u[d+3]).normalize(),s.slerp(cg,c),m(7)/8e3}paso(t){this.act.t+=t*this.act.vel,this.ant&&(this.ant.t+=t*this.ant.vel),this.mez<1?this.mez=Math.min(1,this.mez+t/this.fade):this.ant=null;let e=this.mez*this.mez*(3-2*this.mez);for(let n=0;n<an.nb;n++){let s=this.h[n],r=this.muestra(this.act,n,s.position,s.quaternion);if(this.ant){let a=this.muestra(this.ant,n,hg,of);s.position.lerpVectors(hg,s.position.clone(),e),s.quaternion.copy(of.slerp(s.quaternion,e)),r=a+(r-a)*e}s.scale.setScalar(r)}if(this.sen)for(let[n,s]of this.sen){let r=this.h[n];r.position.sub(ug).applyQuaternion(s).add(ug),r.quaternion.premultiply(s)}this.sk.boneTexture&&(this.sk.boneTexture.needsUpdate=!0)}manos(t,e){let n={c:an.clips[t],t:e/24},s=new L,r=new L;for(let a of["hand.l","hand.r"])this.muestra(n,an.idx[a],s,of),r.add(s);return r.multiplyScalar(.5)}fin(){this.tex.dispose(),this.km.dispose(),this.pm?.dispose(),this.sk.dispose(),this.g.removeFromParent()}};var Vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},b1=new Us(-1,1,1,-1,0,1),lf=class extends we{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},S1=new lf,rs=class{constructor(t){this._mesh=new ut(S1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,b1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oc=class extends Nn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fi.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var eo=class extends Nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bc=class extends Nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oc(Vr),this.copyPass.material.blending=ri,this.clock=new Xa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}eo!==void 0&&(a instanceof eo?n=!0:a instanceof Bc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zc=class extends Nn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Lt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var dg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Gr=class i extends Nn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new un(r,a,{type:Xn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new un(r,a,{type:Xn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=dg;this.highPassUniforms=Fi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fi.clone(Vr.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Gr.BlurDirectionX=new _t(1,0);Gr.BlurDirectionY=new _t(0,1);var no={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Hc=class extends Nn{constructor(){super(),this.uniforms=Fi.clone(no.uniforms),this.material=new Ga({name:no.name,uniforms:this.uniforms,vertexShader:no.vertexShader,fragmentShader:no.fragmentShader}),this._fsQuad=new rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ql&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gi=class extends Cn{constructor(){super();let t=new tn;t.deleteAttribute("uv");let e=new ne({side:rn}),n=new ne,s=new Ds(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ui(t,n,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ut(t,Wr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(t,Wr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ut(t,Wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ut(t,Wr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ut(t,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new ut(t,Wr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wr(i){return new Wa({color:0,emissive:16777215,emissiveIntensity:i})}var ge=(i,t,e)=>new L(i,t,e),$e=(i,t)=>i+Math.random()*(t-i),Gs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),cf=i=>(i=Gs(i),i*i*(3-2*i)),hf=i=>1-(1-Gs(i))**3,io=3.5,uf=3.7,Vs=1.9,vi=.24,qr=ge(0,vi,7.2),so=.86,pg=[[-2.55,2.85],[0,3.05],[2.55,2.85],[-2.6,.5],[0,.42],[2.6,.5]].map(([i,t])=>ge(i,t,0)),$r=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Xr=(i,t={})=>{let e=new Gn(i);return e.colorSpace=Pe,Object.assign(e,t),e},kc=class{constructor(t,e="alta"){this.r=new mi({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=fi,this.r.toneMapping=qn,this.r.toneMappingExposure=1;let n=this.s=new Cn;this.cam=new Ne(40,16/9,.1,200),this.cam.position.set(1.4,2.1,14),this.mira=ge(0,1.8,0),this.t=0,this.anim=0,this.actores=[],this.tareas=new Set,this.fps=[],this.humor=.15,this.camObj=null,this.sac=0;let s=new jn(this.r);n.environment=s.fromScene(new gi,.04).texture,n.environmentIntensity=.26,n.background=Xr($r(8,256,(r,a,o)=>{let l=r.createLinearGradient(0,0,0,o);l.addColorStop(0,"#050114"),l.addColorStop(.55,"#170a45"),l.addColorStop(1,"#3a1478"),r.fillStyle=l,r.fillRect(0,0,a,o)})),n.fog=new Cs("#1b0b4e",26,62),this.luces(),this.cancha(),this.gradas(),this.porteria(),this.balon(),this.confeti(),this.armarPost(),this.calidad(e),addEventListener("resize",()=>this.tam()),this.tam()}luces(){let t=this.s;t.add(new si("#93a2ff","#1a4a44",.55));let e=this.key=new Wn("#fff4e2",2.5);e.position.set(-7,13,12),e.target.position.set(0,0,3),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-4e-4,e.shadow.normalBias=.03,e.shadow.radius=5,Object.assign(e.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}),t.add(e,e.target);for(let[n,s,r,a]of[["#4ad8ff",-9,-7,1.5],["#ff4fae",9,-6,1.5]]){let o=new Wn(n,a);o.position.set(s,7,r),t.add(o)}}cancha(){let t=$r(1024,1024,(o,l,c)=>{for(let h=0;h<16;h++)o.fillStyle=h%2?"#0c4a3d":"#0f5c49",o.fillRect(0,h*c/16,l,c/16+1);for(let h=0;h<26e3;h++)o.fillStyle=`rgba(${Math.random()<.5?"0,40,30":"160,255,200"},.05)`,o.fillRect(Math.random()*l,Math.random()*c,2,5)}),e=Xr(t,{wrapS:1e3,wrapT:1e3,anisotropy:8});e.repeat.set(3,3);let n=new ut(new Le(90,90),new ne({map:e,roughness:.95}));n.rotation.x=-Math.PI/2,n.position.z=10,n.receiveShadow=!0,this.s.add(n);let s=new ne({color:"#b9c9d6",roughness:.9}),r=(o,l,c,h)=>{let f=new ut(new Le(c,h),s);f.rotation.x=-Math.PI/2,f.position.set(o,.012,l),f.receiveShadow=!0,this.s.add(f)};r(0,0,44,.12),r(0,4.2,14.12,.12),r(-7,2.1,.12,4.2),r(7,2.1,.12,4.2),r(0,12.5,30,.12),r(-15,6.25,.12,12.5),r(15,6.25,.12,12.5);let a=new ut(new Is(.17,24),s);a.rotation.x=-Math.PI/2,a.position.set(0,.014,qr.z),this.s.add(a)}gradas(){let t=this.s,e=9,n=23,s=1.12,r=1.7,a=.98,o=2.25,l=12,c=["#170a3d","#211052"].map(j=>new ne({color:j,roughness:.9})),h=(j,k)=>[(n+j*s)*Math.sin(k),r+j*a,l-(n+j*s)*Math.cos(k)];for(let j=0;j<e;j++){let k=[],nt=[],yt=n+j*s-.55,Nt=yt+s+.03,$t=r+j*a;for(let Y=0;Y<=64;Y++){let K=(Y/64-.5)*o,Mt=Math.sin(K),zt=Math.cos(K);k.push(yt*Mt,j?$t-a:0,l-yt*zt,yt*Mt,$t,l-yt*zt,Nt*Mt,$t,l-Nt*zt)}for(let Y=0;Y<64;Y++){let K=Y*3;nt.push(K,K+3,K+4,K,K+4,K+1,K+1,K+4,K+5,K+1,K+5,K+2)}let ee=new we;ee.setAttribute("position",new Jt(k,3)),ee.setIndex(nt),ee.computeVertexNormals();let ie=new ut(ee,c[j%2]);ie.material.side=Mn,t.add(ie)}let f=[];for(let j=0;j<e;j++){let k=Math.floor((n+j*s)*o/.82);for(let nt=0;nt<k;nt++)Math.random()<.93&&f.push(h(j,((nt+.5*(j%2)+$e(-.12,.12))/k-.5)*o))}let d=f.sort(()=>Math.random()-.5),u=this.nPub=d.length,m=new ye(.38,10,7),x=new ye(.3,10,7),g=new Ha(.09,.34,2,6);m.scale(1,1.2,1);let p=new Float32Array(u),M=new Bt,y=new Lt,_=["#ff3d9a","#7a3df0","#2ad8d0","#ffd640","#e9e4ff","#ff7a3c","#4e6bf0"],T=["#f6c453","#8a5a3c","#f2a48c","#b9b4c9","#ffe3c2","#e07a3a"];this.uP={t:{value:0},e:{value:.15}};let A=j=>(j.onBeforeCompile=k=>{k.uniforms.uT=this.uP.t,k.uniforms.uE=this.uP.e,k.vertexShader=`attribute float fase;uniform float uT;uniform float uE;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=abs(sin(uT*(3.2+uE*3.)+fase*6.283));transformed.y+=q*(.05+uE*.62)*(.5+.5*fract(fase*7.3));`)},j),R=(j,k,nt,ht=0)=>{let yt=j.clone();yt.setAttribute("fase",new Ps(p,1));let Nt=new ui(yt,A(new ne({roughness:.85})),u);return d.forEach(($t,ee)=>{p[ee]=p[ee]||Math.random(),M.makeTranslation($t[0]+ht,$t[1]+nt,$t[2]),Nt.setMatrixAt(ee,M),Nt.setColorAt(ee,y.set(k[Math.floor(p[ee]*997)%k.length]))}),Nt.material.color.setScalar(.36),Nt.material.envMapIntensity=.5,Nt.frustumCulled=!1,t.add(Nt),Nt};this.pub=[R(m,_,.36),R(x,T,.98),R(g,T,1.2,-.36),R(g,T,1.2,.36)];let P=260,S=new Float32Array(P*3),b=new Float32Array(P);for(let j=0;j<P;j++){let k=f[Math.floor(Math.random()*f.length)];S.set([k[0]*.985,k[1]+$e(.9,1.5),k[2]+.3],j*3),b[j]=Math.random()}let I=new we;I.setAttribute("position",new Ee(S,3)),I.setAttribute("fase",new Ee(b,1)),t.add(new Ba(I,new ze({transparent:!0,depthWrite:!1,blending:Ni,uniforms:{t:this.uP.t,e:this.uP.e},vertexShader:"attribute float fase;uniform float t;uniform float e;varying float a;void main(){float k=fract(t*(.16+fase*.2)+fase*13.);a=smoothstep(.0,.02,k)*(1.-smoothstep(.02,.10+e*.1,k));vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a*260./-m.z;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.97,.9)*a*smoothstep(.5,.0,d)*1.6,1.);}"})));let D=new Oe({color:new Lt(2.6,2.5,2.3),fog:!1}),F=new ne({color:"#1a0d44"}),G=Xr($r(128,128,j=>{let k=j.createRadialGradient(64,64,2,64,64,64);k.addColorStop(0,"rgba(225,225,255,.75)"),k.addColorStop(.3,"rgba(150,150,255,.22)"),k.addColorStop(1,"rgba(90,80,255,0)"),j.fillStyle=k,j.fillRect(0,0,128,128)}));for(let[j,k,nt]of[[-19,13.8,-10],[-7,14.4,-19],[7,14.4,-19],[19,13.8,-10]]){let ht=new se;ht.position.set(j,k,nt),ht.lookAt(0,2,8);let yt=new ut(new tn(4.6,2.5,.4),F);ht.add(yt);let Nt=new ye(.4,14,10);for(let ie=0;ie<4;ie++)for(let Y=0;Y<2;Y++){let K=new ut(Nt,D);K.position.set(-1.6+ie*1.07,-.55+Y*1.1,.25),K.scale.z=.4,ht.add(K)}let $t=new Da(new Rr({map:G,blending:Ni,depthWrite:!1,fog:!1}));$t.scale.set(15,11,1),$t.position.z=1.2,ht.add($t),t.add(ht);let ee=new ut(new Ie(.22,.3,k,10),F);ee.position.set(j,k/2-1,nt-.4),t.add(ee)}this.led=$r(2048,64,()=>{}),this.ledT=Xr(this.led,{wrapS:1e3}),this.ledT.repeat.set(1.6,1),this.letrero("Jueguitos"),new Oe({map:this.ledT,toneMapped:!1}).color.setScalar(.92);let $=(j,k,nt,ht,yt)=>{let Nt=this.ledT.clone();Nt.repeat.set(yt,1);let $t=new ut(new tn(j,1,.16),[F,F,F,F,new Oe({map:Nt,color:"#b5b0c8"}),F]);$t.position.set(k,.5,nt),$t.rotation.y=ht,t.add($t),(this.ledM||=[]).push(Nt)};$(30,0,-5.6,0,1),$(16,-20.7,-.6,.72,.53),$(16,20.7,-.6,-.72,.53)}letrero(t,e="#ff2f92",n="#25e6d6"){let s=this.led.getContext("2d"),r=[["#12063a","#ffffff"],[e,"#ffffff"],["#12063a",n],[n,"#12063a"]];s.font="400 46px Anton, Impact, sans-serif",s.textAlign="center",s.textBaseline="middle",t=[].concat(t);for(let a=0;a<8;a++){let o=t[a%t.length];s.fillStyle=r[a%4][0],s.fillRect(a*256,0,257,64),s.fillStyle=r[a%4][1],s.fillText(o,a*256+128,35,236)}this.ledT.needsUpdate=!0,this.ledM?.forEach(a=>a.needsUpdate=!0)}porteria(){let t=this.s,e=new ne({color:"#ffffff",roughness:.3}),n=(u,m,x)=>{let g=m.clone().sub(u),p=new ut(new Ie(x,x,g.length(),16),e);p.position.copy(u).addScaledVector(g,.5),p.quaternion.setFromUnitVectors(ge(0,1,0),g.normalize()),p.castShadow=!0,t.add(p)},s=io+.1,r=uf+.1;n(ge(-s,0,0),ge(-s,r,0),.1),n(ge(s,0,0),ge(s,r,0),.1),n(ge(-s-.1,r,0),ge(s+.1,r,0),.1);for(let u of[-s,s])n(ge(u,r,0),ge(u,r,-.9),.045),n(ge(u,r,-.9),ge(u,0,-Vs),.045);let a=$r(64,64,u=>{u.clearRect(0,0,64,64),u.strokeStyle="#fff",u.lineWidth=7,u.strokeRect(0,0,64,64)}),o=Xr(a,{wrapS:1e3,wrapT:1e3,anisotropy:8}),l=(u,m)=>{let x=o.clone();return x.repeat.set(u,m),new Oe({map:x,transparent:!0,side:Mn,depthWrite:!1,color:"#c9cdf5",opacity:.85})},c=new Le(2*s,1,28,14),h=c.attributes.position;for(let u=0;u<h.count;u++){let m=h.getY(u)+.5;h.setXYZ(u,h.getX(u),m*r,-Vs+(Vs-.9)*m)}this.red=new ut(c,l(26,14)),this.red0=h.array.slice(),t.add(this.red);let f=new Le(2*s,.9),d=new ut(f,l(26,3.4));d.rotation.x=-Math.PI/2,d.position.set(0,r,-.45),t.add(d);for(let u of[-s,s]){let m=new we;m.setAttribute("position",new Jt([u,0,0,u,0,-Vs,u,r,-.9,u,r,0],3)),m.setAttribute("uv",new Jt([0,0,1,0,.47,1,0,1],2)),m.setIndex([0,1,2,0,2,3]),t.add(new ut(m,l(7,14)))}this.golpe=null}balon(){let t=1.618033988749895,e=[];for(let u of[1,-1])for(let m of[t,-t])e.push([0,u,m],[u,m,0],[m,0,u]);let n=Math.hypot(1,t);e.forEach(u=>u.forEach((m,x)=>u[x]=m/n));let s=(u,m)=>u[0]*m[0]+u[1]*m[1]+u[2]*m[2],r=e.map((u,m)=>e.map((x,g)=>[s(u,x),g]).filter(([x,g])=>g!==m&&x>.4).map(x=>x[1])),a=e.map((u,m)=>{let x=e[r[m][0]],g=s(u,x),p=x.map((y,_)=>y-u[_]*g),M=Math.hypot(...p);return p=p.map(y=>y/M),[p,[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]]]}),o=512,l=256,c=$r(o,l,u=>{let m=u.createImageData(o,l),x=Math.PI/5;for(let g=0;g<l;g++)for(let p=0;p<o;p++){let M=(g+.5)/l*Math.PI,y=(p+.5)/o*2*Math.PI,_=[-Math.cos(y)*Math.sin(M),Math.cos(M),Math.sin(y)*Math.sin(M)],T=0,A=-2;e.forEach((I,D)=>{let F=s(I,_);F>A&&(A=F,T=D)});let R=Math.acos(Math.min(1,A)),P=Math.atan2(s(a[T][1],_),s(a[T][0],_)),S=.36*Math.cos(x)/Math.cos((P%(2*x)+2*x)%(2*x)-x),b=[246,246,250];if(R<S)b=[24,20,48];else for(let I of r[T]){let D=e[I],F=e[T],G=[F[1]*D[2]-F[2]*D[1],F[2]*D[0]-F[0]*D[2],F[0]*D[1]-F[1]*D[0]],X=Math.hypot(...G);if(Math.abs(s(G,_))/X<.016&&s(D,_)>.35){b=[90,90,120];break}}m.data.set([...b,255],(g*o+p)*4)}u.putImageData(m,0,0)}),h=this.b=new ut(new ye(vi,32,20),new ne({map:Xr(c),roughness:.35}));h.castShadow=!0,h.position.copy(qr),this.s.add(h),this.bv=ge(0,0,0),this.fis=!1;let f=14;this.est=[];let d=new Oe({color:"#8ff6ec",transparent:!0,blending:Ni,depthWrite:!1});for(let u=0;u<f;u++){let m=new ut(new ye(vi*.9*(1-u/f),10,8),d.clone());m.material.opacity=0,this.s.add(m),this.est.push(m)}this.hist=[]}confeti(){let e=new Le(.13,.2),n=this.cf=new ui(e,new ne({side:Mn,roughness:.5,emissive:"#444444"}),420),s=new Lt;this.cp=Array.from({length:420},(a,o)=>(n.setColorAt(o,s.set(["#ff3d9a","#25e6d6","#ffd640","#ffffff","#7a3df0"][o%5])),{p:ge(0,-5,0),v:ge(0,0,0),r:$e(0,6),w:$e(-7,7),viva:!1})),n.frustumCulled=!1,this.s.add(n);let r=new Bt().makeTranslation(0,-9,0);for(let a=0;a<420;a++)n.setMatrixAt(a,r)}lanzarConfeti(t=ge(0,0,3),e=1,n){let s=new Lt,r=420*e;this.cp.forEach((a,o)=>{if(r--<=0)return;let l=o%2?-1:1;a.p.set(t.x+l*$e(4,5.5),$e(0,.5),t.z+$e(-1,1)),a.v.set(-l*$e(1.5,6),$e(8,14),$e(-2.5,2.5)),a.viva=!0,n&&this.cf.setColorAt(o,s.set(n[o%n.length]))}),n&&(this.cf.instanceColor.needsUpdate=!0)}armarPost(){this.comp=new Fc(this.r),this.comp.addPass(new zc(this.s,this.cam)),this.bloom=new Gr(new _t(256,256),.38,.5,.95),this.comp.addPass(this.bloom),this.comp.addPass(new Hc)}calidad(t){this.q=t;let e={alta:1,media:.65,baja:.35}[t];this.pub?.forEach((n,s)=>{n.count=Math.floor(this.nPub*e),n.visible=s<2||t!=="baja"}),this.r.shadowMap.enabled=t!=="baja",this.key.castShadow=t!=="baja",this.s.traverse(n=>{n.material&&[].concat(n.material).forEach(s=>s.needsUpdate=!0)}),this.tam()}tam(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight,s=Math.min(devicePixelRatio||1,{alta:1.5,media:1,baja:.7}[this.q]||1);this.r.setPixelRatio(s),this.r.setSize(e,n,!1),this.comp?.setPixelRatio(s),this.comp?.setSize(e,n),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}poner(t,e){this.quitar(),this.idK=t.c;let n=ae(t.c),s=ae(e.c);this.k=new Un(t.p,n,"10",{w:t.w}),this.p=new Un(e.p,Ff(s,n),"1",{w:e.w,guantes:!0,puno:s.c[0]==="#f5f7fa"||s.c[0]==="#f7f8fb"?s.c[1]:s.c[0]});for(let r of[this.k,this.p])r.g.scale.setScalar(so),this.s.add(r.g),this.actores.push(r);this.reinicio()}vitrina(t,e){this.quitar(),t.forEach((n,s)=>{let r=new Un(n.p,ae(n.c),"10",{w:n.w});r.g.scale.setScalar(so);let a=t.length,o=(s-(a-1)/2)*Math.min(3.1,11/a);r.g.position.set(o,0,e===void 0?4.5+Math.abs(o)*.1:5),r.g.rotation.y=-o*.07,e===void 0?(r.clip(s%2?"idle":"menu",{desde:s*.4}),r.cara(["alegre","guino","neutral"][s%3])):(r.clip(s===e?"fest":"triste"),r.cara(s===e?"alegre":"triste")),this.s.add(r.g),this.actores.push(r)}),this.b.visible=!1}podio(t=3){let e=[[0,1.75,"#ffc928","#12063a",1],[-2.95,1.15,"#e4e6f5","#35187a",2],[2.95,.7,"#ff8a3c","#12063a",3]],n=4.2;if(!this.pod){this.pod=new se;for(let[s,r,a,o,l]of e){let c=document.createElement("canvas");c.width=512,c.height=Math.round(512*r/2.85);let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,512,c.height),h.fillStyle="#ffffff55",h.fillRect(0,0,512,14),h.fillStyle=o,h.textAlign="center",h.textBaseline="middle",h.font=`${Math.round(c.height*.82)}px Anton`,h.fillText(l,256,c.height*.55);let f=new Gn(c);f.colorSpace=Pe,f.anisotropy=8;let d=new ne({color:a,roughness:.45}),u=new ne({map:f,roughness:.45}),m=new ut(new tn(2.9,r,2.3),[d,d,d,d,u,d]);m.position.set(s,r/2,n),m.castShadow=m.receiveShadow=!0,m.userData.k=l,this.pod.add(m)}this.s.add(this.pod)}return this.pod.visible=!0,this.pod.children.forEach(s=>{s.visible=s.userData.k<=t}),e.map(([s,r])=>[s,r,n+.1])}quitar(){this.pod&&(this.pod.visible=!1),this.tareas.clear(),this.fis=!1,this.vel=1,this.est.forEach(t=>t.material.opacity=0),this.tro&&(this.tro.visible=!1),this.actores.forEach(t=>t.fin()),this.actores=[],this.k=this.p=null}reinicio(){this.tareas.clear(),this.fis=!1,this.b.visible=!0,this.b.position.copy(qr),this.b.scale.setScalar(1),this.golpe=null,this.hist=[],this.est.forEach(t=>t.material.opacity=0),this.k&&(this.k.g.position.set(-1,0,qr.z+2.1),this.k.g.rotation.set(0,Math.PI-.42,0),this.k.clip("idle"),this.k.cara("neutral"),this.p.g.position.set(0,0,.35),this.p.g.rotation.set(0,0,0),this.p.clip("gk"),this.p.cara("enojado"))}camara(t,e,n=0,s){let r={p0:this.cam.position.clone(),m0:this.mira.clone(),f0:this.cam.fov,p:ge(...t),m:ge(...e),f:s||this.cam.fov,t:0,d:n};n?this.camObj=r:(this.cam.position.copy(r.p),this.mira.copy(r.m),this.cam.fov=r.f,this.cam.updateProjectionMatrix(),this.camObj=null)}tarea(t,e){return new Promise(n=>{let s={t:0,d:t,f:e,ok:n};this.tareas.add(s),e(0)})}espera(t){return this.tarea(t,()=>{})}async tirar(t,e,n={},s=!1){let r=t!==e,a=this.k,o=this.p,l=this.b,c=.3;this.camara([3.5,2.7,15.4],[.15,1.55,0],1,32),a.clip("run",{vel:1.25}),a.cara("enojado");let h=a.g.position.clone(),f=ge(c,0,qr.z+.62);await this.tarea(.72,M=>{a.g.position.lerpVectors(h,f,M),a.g.rotation.y=Math.PI-.42*(1-M)-.12}),a.clip("kick",{fade:.06,vel:1.15});let d=7/24/1.15;await this.espera(d),n.patada?.(),this.sac=.12;let u=pg[t].clone().add(ge($e(-.12,.12),$e(-.08,.08),0));r||(u.x*=.84,u.z=e===4?.95:1.12);let m=qr.clone(),x=.62,g=m.clone().lerp(u,.5).add(ge((u.x?Math.sign(u.x):$e(-1,1))*.8,u.y>1.5?.9:.25,0));this.lance(e,r?null:u,x),u.x<0?this.camara([2.9,2.2,6],[u.x*.3,1.75,0],.5,52):this.camara([2.7+u.x*.1,2.2,7],[u.x*.42,1.75,0],.6,46);let p=ge(-1,$e(-.6,.6),0).normalize();if(await this.tarea(x,M=>{s&&(this.vel=M>.3&&M<1?.3:1);let y=M*(1.18-.18*M),_=1-y;l.position.set(0,0,0).addScaledVector(m,_*_).addScaledVector(g,2*_*y).addScaledVector(u,y*y),l.rotateOnWorldAxis(p,.32),this.rastro()}),this.vel=1,n.contacto?.(r),this.fis=!0,r)this.bv.set(u.x*.5,u.y>1.5?1:.8,-15),this.enRed=!1,this.sac=.22;else{let M=e%3===1;this.bv.set(M?$e(-1.4,1.4):Math.sign(u.x)*$e(2.5,4),$e(2.4,4),$e(4.5,6.5)),this.sac=.2}return this.humor=1,await this.espera(.55),r}lance(t,e,n){let s=this.p,r=t%3-1,a=t<3,o=n*.12,l=s.g.position.clone(),c=(e||pg[t]).clone();if(c.z=0,e||(c.x*=.84),!r){let M=a?"salto":"bajo",y=a?11:9;s.clip(M,{fade:.08,vel:y/24/(n*.95)});let _=s.manos(M,y).multiplyScalar(so);this.tarea(1.5,T=>{let A=T*1.5,R=hf((A-o)/(n-o)),P=Gs((A-n)/.45);s.g.position.x=l.x+(c.x-_.x)*R,s.g.position.y=Math.max(0,(c.y-.1-_.y)*R*(a?1:0))*(1-P*P)});return}s.clip("vuelo",{fade:.08,vel:10/24/(n*.8)});let h=-r*(a?.95:1.42),f=s.manos("vuelo",12).multiplyScalar(so),d=Math.cos(h),u=Math.sin(h),m=f.x*d-f.y*u,x=f.x*u+f.y*d,g=c.x-m,p=Math.max(-.05,c.y-x);this.tarea(1.9,M=>{let y=M*1.9,_=hf((y-o)/(n-o)),T=Gs((y-n)/.42),A=T*T;s.g.position.x=l.x+g*_+r*.35*hf(T),s.g.position.y=p*_*(1-A)+.42*A*so+(a?0:.22*Math.sin(Math.PI*Gs((y-o)/(n-o)))),s.g.rotation.z=h*cf((y-o*.5)/(n*.75))+(-r*1.5-h)*A})}rastro(){this.hist.unshift(this.b.position.clone()),this.hist.length=Math.min(this.hist.length,28),this.est.forEach((t,e)=>{let n=this.hist[Math.min(e*1+1,this.hist.length-1)];n&&t.position.copy(n),t.material.opacity=.3*(1-e/this.est.length)})}async reaccion(t){let[e,n]=t?[this.k,this.p]:[this.p,this.k];if(e.cara("alegre"),n.cara("triste"),t){e.g.rotation.y=.35,e.clip("fest",{fade:.15,vel:1.1});let s=e.g.position;this.lanzarConfeti(ge(s.x,0,s.z),.8,[...ae(this.idK).c.slice(0,3),"#ffffff","#ffd640"]),this.camara([s.x+1.5,1.5,s.z+5],[s.x+.1,1.55,s.z],.55,42),await this.espera(.35),this.p.clip("triste",{fade:.5}),this.levanta(this.p)}else n.clip("triste",{fade:.35}),n.g.rotation.y=Math.PI*.72,await this.levanta(e,.45),e.clip("fest",{fade:.2,vel:1.1}),this.lanzarConfeti(ge(e.g.position.x*.5,0,1.2),.45,["#25e6d6","#ffffff","#ffd640"]),this.camara([e.g.position.x*.8+1.3,1.6,6.4],[e.g.position.x,1.6,.4],.55,40)}levanta(t,e=.6){let n=t.g.position.y,s=t.g.rotation.z;for(let r of[...this.tareas])r.d>1.4&&this.tareas.delete(r);return this.tarea(e,r=>{let a=cf(r);t.g.position.y=n*(1-a),t.g.rotation.z=s*(1-a)})}paso(t){this.t+=t,this.uP.t.value=this.t,this.humor+=(.15-this.humor)*t*.35,this.uP.e.value+=(this.humor-this.uP.e.value)*Math.min(1,t*6),this.ledM.forEach(n=>n.offset.x=this.t*.03);for(let n of[...this.tareas]){n.t+=t;let s=Gs(n.t/n.d);n.f(s),s>=1&&(this.tareas.delete(n),n.ok())}this.actores.forEach(n=>n.paso(t)),this.tro?.visible&&(this.tro.rotation.y+=t*.9),this.fis&&this.fisica(t),this.golpe&&this.ondaRed(t);let e=this.camObj;if(e){e.t+=t;let n=cf(e.t/e.d);this.cam.position.lerpVectors(e.p0,e.p,n),this.mira.lerpVectors(e.m0,e.m,n),this.cam.fov=e.f0+(e.f-e.f0)*n,this.cam.updateProjectionMatrix(),n>=1&&(this.camObj=null)}this.sac*=Math.exp(-t*7),this.cam.lookAt(this.mira.x+Math.sin(this.t*.6)*.03+$e(-1,1)*this.sac*.3,this.mira.y+Math.cos(this.t*.5)*.03+$e(-1,1)*this.sac*.3,this.mira.z),this.pasoConfeti(t),this.est.forEach(n=>{this.fis&&(n.material.opacity*=Math.exp(-t*6))})}fisica(t){let e=this.b,n=this.bv,s=3;for(let r=0;r<s;r++){let a=t/s;n.y-=11*a,e.position.addScaledVector(n,a),e.position.y<vi&&(e.position.y=vi,n.y<0&&(n.y*=-.52),Math.abs(n.y)<.5&&(n.y=0),n.x*=.93,n.z*=.93);let o=-Vs+(Vs-.9)*Gs(e.position.y/uf)+vi*.6;e.position.z<o&&e.position.z>-Vs-1&&Math.abs(e.position.x)<io+.1&&n.z<0&&(this.golpe||(this.golpe={x:e.position.x,y:e.position.y,t:0,f:Math.min(1,-n.z/12)}),e.position.z=Math.max(e.position.z,o-.38*this.golpe.f),n.z*=-.07,n.x*=.3,n.y*=.3),e.position.z<0&&Math.abs(e.position.x)>io-vi&&(e.position.x=Math.sign(e.position.x)*(io-vi),n.x*=-.3)}e.rotateOnWorldAxis(ge(1,0,0),n.z*t/vi*.7),e.rotateOnWorldAxis(ge(0,0,1),-n.x*t/vi*.7)}ondaRed(t){let e=this.golpe;e.t+=t;let n=this.red.geometry.attributes.position,s=this.red0,r=e.f*.75*Math.exp(-e.t*2.6)*Math.cos(e.t*9);for(let a=0;a<n.count;a++){let o=s[a*3],l=s[a*3+1],c=Math.hypot(o-e.x,l-e.y),h=Math.min(1,(io+.1-Math.abs(o))*1.6)*Math.min(1,(uf+.1-l)*1.6);n.setZ(a,s[a*3+2]-r*Math.exp(-c*c*.55)*h)}n.needsUpdate=!0,e.t>2.6&&(this.golpe=null)}pasoConfeti(t){let e=new Bt,n=new Xe,s=new yn,r=ge(1,1,1),a=!1;this.cp.forEach((o,l)=>{o.viva&&(a=!0,o.v.y-=9*t,o.v.multiplyScalar(Math.exp(-t*1.3)),o.v.y<-2.1&&(o.v.y=-2.1),o.r+=o.w*t,o.p.addScaledVector(o.v,t),o.p.x+=Math.sin(o.r)*t*.6,o.p.y<.02&&(o.p.y=.02,o.v.set(0,0,0),o.w=0),e.compose(o.p,n.setFromEuler(s.set(o.w?o.r:Math.PI/2,o.r*.7,0)),r),this.cf.setMatrixAt(l,e))}),a&&(this.cf.instanceMatrix.needsUpdate=!0)}limpiarConfeti(){this.cp.forEach(e=>{e.viva=!1});let t=new Bt().makeTranslation(0,-9,0);this.cp.forEach((e,n)=>this.cf.setMatrixAt(n,t)),this.cf.instanceMatrix.needsUpdate=!0}planoTurno(t=.9){this.camara([3.9,3,17.6],[-.1,1.75,0],t,32)}dibujar(){this.oculto||(this.q==="alta"?this.comp.render():this.r.render(this.s,this.cam))}correr(){let t=performance.now(),e=n=>{requestAnimationFrame(e);let s=(n-t)/1e3;t=n,s<1&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+s),this.avanza(Math.min(.12,s)),this.dibujar()};requestAnimationFrame(e),setInterval(()=>{let n=performance.now();n-t>200&&(this.avanza(Math.min(1.2,(n-t)/1e3)),t=n)},100)}avanza(t){let e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.paso(t/e*(this.vel||1))}mediaFps(){let t=this.fpsT&&!this.oculto?this.fpsN/this.fpsT:60;return this.fpsN=this.fpsT=0,t}trofeo(t,e){if(!this.tro){let n=this.tro=new se,s=new ne({color:"#ffbf2b",metalness:.9,roughness:.22,emissive:"#5a3300",emissiveIntensity:.5}),r=[[0,.5],[.34,.5],[.36,.58],[.16,.66],[.09,.78],[.09,.98],[.2,1.08],[.42,1.3],[.53,1.62],[.56,1.95],[.5,1.96],[.46,1.64],[.3,1.36],[0,1.25]].map(([o,l])=>new _t(o,l));n.add(new ut(new Di(r,40),s));for(let o of[-1,1]){let l=new ut(new Pn(.27,.055,12,28),s);l.position.set(o*.56,1.6,0),l.scale.y=1.15,n.add(l)}let a=new ut(new Ie(.42,.5,.5,32),new ne({color:"#2a1270",roughness:.4}));a.position.y=.25,n.add(a),n.traverse(o=>o.castShadow=!0),this.s.add(n)}this.tro.visible=!0,this.tro.position.set(t,0,e)}};var Vc=class{constructor(){this.b={},this.vm=.6,this.ve=.8,this.pide=null,this.act=null}async abrir(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.c=new t,this.c.resume?.();let e=()=>{let s=this.c.createGain();return s.connect(this.c.destination),s};this.gm=e(),this.ge=e(),this.vol(this.vm,this.ve),this.pub=this.c.createGain(),this.pub.gain.value=0,this.pub.connect(this.ge);let n=async s=>{try{this.b[s]=await this.c.decodeAudioData(await(await fetch(`s/${s}.mp3`)).arrayBuffer())}catch{}};if(await Promise.all(["silbato","patada","gol","uy"].map(n)),await n("menu"),this.musica(this.pide,!0),await n("publico"),this.b.publico){let s=this.c.createBufferSource();s.buffer=this.b.publico,s.loop=!0,s.connect(this.pub),s.start()}await n("partido"),this.musica(this.pide,!0),await n("garra"),await n("pista"),this.musica(this.pide,!0),await n("campana"),this.musica(this.pide,!0),await n("casa"),this.musica(this.pide,!0),await n("escon"),this.musica(this.pide,!0),await n("globo"),this.musica(this.pide,!0),await n("esquiva"),this.musica(this.pide,!0),await n("dibuja"),this.musica(this.pide,!0),await n("galleta"),this.musica(this.pide,!0),await n("laber"),this.musica(this.pide,!0)}vol(t,e){if(this.vm=t,this.ve=e,this.c){let n=this.c.currentTime;this.gm.gain.setTargetAtTime(t*1.05,n,.05),this.ge.gain.setTargetAtTime(e*e*1.2,n,.05)}}musica(t){if(this.pide=t,!this.c||!this.b[t]||this.act?.k===t)return;let e=this.c.currentTime;if(this.act){let r=this.act;r.g.gain.setTargetAtTime(0,e,.35),r.s.stop(e+2)}let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],n.loop=!0,s.gain.value=0,s.gain.setTargetAtTime(t==="partido"?.7:.8,e,.5),n.connect(s).connect(this.gm),n.start(),this.act={k:t,s:n,g:s}}gente(t){this.c&&this.pub.gain.setTargetAtTime(t,this.c.currentTime,.4)}toca(t,e=1){if(!this.c||!this.b[t])return;let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],s.gain.value=e,n.connect(s).connect(this.ge),n.start()}tono(t,e="square",n=.12){if(!this.c)return;let s=this.c.currentTime;for(let[r,a,o,l]of t){let c=this.c.createOscillator(),h=this.c.createGain();c.type=e,c.frequency.setValueAtTime(r,s+o),l&&c.frequency.exponentialRampToValueAtTime(l,s+o+a),h.gain.setValueAtTime(0,s+o),h.gain.linearRampToValueAtTime(n,s+o+.008),h.gain.exponentialRampToValueAtTime(5e-4,s+o+a),c.connect(h).connect(this.ge),c.start(s+o),c.stop(s+o+a+.02)}}entra(){this.tono([[523,.1,0],[784,.16,.09]],"triangle",.3)}boton(){this.tono([[420,.09,0,760]],"triangle",.28)}tic(t){this.tono([[t?1180:880,.06,0]],"square",.07)}listo(){this.tono([[660,.07,0],[990,.12,.06]],"triangle",.26)}zas(){if(!this.c)return;let t=this.c.sampleRate*.35,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let l=0;l<t;l++)n[l]=Math.random()*2-1;let s=this.c.createBufferSource(),r=this.c.createBiquadFilter(),a=this.c.createGain(),o=this.c.currentTime;s.buffer=e,r.type="bandpass",r.Q.value=1.4,r.frequency.setValueAtTime(400,o),r.frequency.exponentialRampToValueAtTime(3200,o+.22),a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.3,o+.1),a.gain.exponentialRampToValueAtTime(.001,o+.34),s.connect(r).connect(a).connect(this.ge),s.start()}bien(){this.tono([[784,.1,0],[988,.1,.09],[1319,.26,.18]],"triangle",.28)}mal(){this.tono([[330,.16,0,250],[262,.16,.16,200],[196,.5,.32,110]],"sawtooth",.14)}apesta(){this.tono([[95,.18,0,70],[88,.2,.16,60],[80,.55,.34,45]],"sawtooth",.3)}sopla(t){this.tono([[260+420*t,.06,0,330+520*t]],"triangle",.16)}pum(){if(!this.c)return;let t=this.c.sampleRate*.3,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let a=0;a<t;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/t*9);let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=e,r.gain.value=.8,s.connect(r).connect(this.ge),s.start(),this.tono([[180,.18,0,50]],"sine",.5)}chico(){this.tono([[620,.4,0,210],[500,.3,.3,120]],"sawtooth",.1)}redoble(t){if(!this.c)return;let e=this.c.sampleRate,n=Math.floor(e*(t+1.6)),s=this.c.createBuffer(1,n,e),r=s.getChannelData(0),a=0;for(;a<t;){let c=a/t,h=.22+.6*c*c,f=Math.floor(a*e),d=Math.floor(e*.07);for(let u=0;u<d&&f+u<n;u++)r[f+u]+=((Math.random()*2-1)*.75+Math.sin(u/e*6.283*185)*.5)*Math.exp(-u/d*6)*h*(.8+Math.random()*.4);a+=.062-.02*c}for(let c=Math.floor(t*e);c<n;c++){let h=(c-t*e)/e;r[c]+=(Math.random()*2-1)*Math.exp(-h*3.2)*.55+Math.sin(h*6.283*62)*Math.exp(-h*9)*.9}let o=this.c.createBufferSource(),l=this.c.createGain();o.buffer=s,l.gain.value=.75,o.connect(l).connect(this.ge),o.start()}gallo(){this.tono([[520,.12,0,700],[700,.12,.13,620],[640,.5,.27,980],[980,.4,.75,420]],"sawtooth",.1)}grillo(){for(let t=0;t<3;t++)this.tono([[4200,.03,t*.55],[4200,.03,t*.55+.06],[4200,.03,t*.55+.12]],"sine",.05)}foto(){this.tono([[2400,.03,0],[1500,.05,.05],[900,.05,.1]],"square",.16)}latido(){this.tono([[90,.12,0,60],[80,.16,.2,50]],"sine",.5)}campana(){this.tono([[1568,1.5,0],[2350,1.1,0],[3951,.5,0],[1568,1.2,.16]],"sine",.34)}carta(){this.tono([[900,.05,0,260]],"triangle",.22)}fanfarria(){this.tono([[523,.16,0],[523,.1,.17],[523,.1,.28],[659,.2,.4],[784,.2,.6],[1047,.7,.82],[784,.7,.82],[659,.7,.82]],"sawtooth",.13)}};var Wc={uva:"uvas",manzana:"manzanas",naranja:"naranjas",platano:"pl\xE1tanos"},E1=[5,3,3,2,1],mg=i=>{for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i},Gc=class{constructor(t){let e=[];for(let s=0;s<(t.length>4?2:1);s++)for(let r in Wc)E1.forEach((a,o)=>{for(let l=0;l<a;l++)e.push({f:r,n:o+1})});mg(e);let n=Math.floor(e.length/t.length);this.ids=t,this.mazo={},this.pila={},t.forEach((s,r)=>{this.mazo[s]=e.slice(r*n,(r+1)*n),this.pila[s]=[]}),this.vivos=[...t],this.fuera=[],this.turno=t[0],this.n=0,this.antes=null}encima(t){return this.pila[t].at(-1)||null}cinco(){let t={};for(let e of this.ids){let n=this.encima(e);n&&(t[n.f]=(t[n.f]||0)+n.n)}return Object.keys(t).find(e=>t[e]===5)||null}sigue(t){let e=this.ids.indexOf(t),n=this.ids.length;for(let s=1;s<=n;s++){let r=this.ids[(e+s)%n];if(this.vivos.includes(r))return r}return t}saca(t){this.vivos.includes(t)&&(this.vivos=this.vivos.filter(e=>e!==t),this.fuera.push(t),this.pila[t].unshift(...this.mazo[t].splice(0)),this.turno===t&&(this.turno=this.sigue(t)))}tira(t){return this.turno!==t||!this.vivos.includes(t)?!1:(this.antes=this.cinco(),this.pila[t].push(this.mazo[t].pop()),this.n++,this.turno=this.sigue(t),this.mazo[t].length||this.saca(t),!0)}buena(t){return this.cinco()||(t===this.n-1?this.antes:null)}enMesa(){return this.ids.reduce((t,e)=>t+this.pila[e].length,0)}gana(t){let e=this.ids.flatMap(n=>this.pila[n].splice(0));return this.mazo[t].unshift(...mg(e)),this.turno=t,this.n++,this.antes=null,e.length}paga(t){let e=0,n=t,s=this.vivos.length-1;for(let r=0;r<s&&this.mazo[t].length;r++)n=this.sigue(n),this.mazo[n].unshift(this.mazo[t].pop()),e++;return this.mazo[t].length||this.saca(t),e}total(){return this.ids.reduce((t,e)=>t+this.mazo[e].length+this.pila[e].length,0)}};var ro=new L;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ro.copy(t),ro[n]=0,ro.normalize();let c=.5*a/(a+o),h=1-ro.angleTo(i)/l;return Math.sign(ro[e])===1?h*c:o/(a+o)+c+c*(1-h)}var as=class i extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new L,g=.5/a;for(let p=0,M=0;p<f.length;p+=3,M+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[M+0]=Yn(x,c,"z","y",r,n),u[M+1]=1-Yn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[M+0]=1-Yn(x,c,"z","y",r,n),u[M+1]=1-Yn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[M+0]=1-Yn(x,c,"x","z",r,t),u[M+1]=Yn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[M+0]=1-Yn(x,c,"x","z",r,t),u[M+1]=1-Yn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[M+0]=1-Yn(x,c,"x","y",r,t),u[M+1]=1-Yn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[M+0]=Yn(x,c,"x","y",r,t),u[M+1]=1-Yn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var $c=["#ff2f92","#25c6ff","#ffc928","#8a5cf0","#ff7a1f","#35d06a","#f4f4ff","#e8303a"],vg=[{n:"jardin",cie:"#8fd3ff",p1:"#a9e06a",p2:"#9ad75c",mu:["#2f9a3f","#37a848"],fue:"#6cc04a",sol:"#fff4dc",am:1.25},{n:"dulces",cie:"#ffb8dc",p1:"#fff1dc",p2:"#ffe2ee",mu:["#ff4f9e","#b98cff"],fue:"#ff9fcb",sol:"#fff2f2",am:1.2},{n:"nieve",cie:"#1f2f78",p1:"#e6f2ff",p2:"#d3e6fb",mu:["#4aa8f0","#69bcf7"],fue:"#c4dcf6",sol:"#dfe8ff",am:1.05}],w1=.43,gg=(i,t,e)=>{let n=document.createElement("canvas");n.width=t,n.height=i,e(n.getContext("2d"));let s=new Gn(n);return s.colorSpace=Pe,s.anisotropy=8,s},qc=class{constructor(){let t=this.cv=document.createElement("canvas");t.className="pi3";let e=this.r=new mi({canvas:t,antialias:!0});e.toneMapping=qn,e.shadowMap.enabled=!0,e.shadowMap.type=fi;let n=this.s=new Cn;this.cam=new Ne(30,16/9,1,120),n.environment=new jn(e).fromScene(new gi,.04).texture,n.environmentIntensity=.4,this.am=new si("#ffffff","#b8a0c8",1.2),this.sol=new Wn("#ffffff",2),this.sol.position.set(-7,16,7),this.sol.castShadow=!0,this.sol.shadow.mapSize.set(2048,2048),this.sol.shadow.normalBias=.03,Object.assign(this.sol.shadow.camera,{left:-13,right:13,top:9,bottom:-9,near:1,far:40}),n.add(this.am,this.sol),this.g=new se,n.add(this.g),this.t=0,this.q={},this.chi=[];let s=r=>{requestAnimationFrame(s);let a=Math.min(.25,(r-(this.a||r))/1e3);this.a=r,t.isConnected&&this.paso(a)};requestAnimationFrame(s),setInterval(()=>{let r=performance.now();this.car&&r-(this.a||0)>250&&(this.a=r,this.tic?.(.25))},125)}W(t,e,n=0){return new L(t-this.car.m.w/2,n,e-this.car.m.h/2)}arma(t,e,n){for(let R in this.q)this.q[R].m.fin();this.q={},this.g.traverse(R=>{R.isInstancedMesh&&R.dispose()}),this.g.clear(),this.car=t;let s=t.m,r=n,a=this.g,o=this.geo||={h:new as(1.17,.46,.17,4,.07),caja:new as(.46,.46,.46,3,.06),l1:new tn(.48,.48,.11),l2:new tn(.11,.48,.48),bol:new ye(1,20,14),con:new Li(1,1.6,20),pal:new Ie(.09,.09,1,10),an:new Ui(.29,.4,36),hie:new as(.86,1.2,.8,3,.1),piel:new Li(.085,.34,8),chi:new tn(.11,.11,.11)},l=(R,P={})=>new ne({color:R,roughness:.75,...P});this.s.background=new Lt(r.cie),this.sol.color.set(r.sol),this.am.intensity=r.am;let c=new ut(new Le(90,60),l(r.fue));c.rotation.x=-Math.PI/2,c.position.y=-.06,c.receiveShadow=!0,a.add(c);let h=gg(s.h*40,s.w*40,R=>{for(let I=0;I<s.w;I++)for(let D=0;D<s.h;D++)R.fillStyle=(I+D)%2?r.p1:r.p2,R.fillRect(I*40,D*40,40,40);let P=s.meta,S=s.x(P)*40,b=s.y(P)*40;for(let I=0;I<5;I++)for(let D=0;D<5;D++)R.fillStyle=(I+D)%2?"#fff":"#17122e",R.fillRect(S+I*8,b+D*8,8,8);R.fillStyle="rgba(37,230,214,.75)",R.fillRect(s.x(s.sal)*40,s.y(s.sal)*40,40,40)}),f=new ut(new Le(s.w,s.h),l("#ffffff",{map:h,roughness:.9}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,a.add(f);let d=[[],[]];for(let R=0;R<s.p.length;R++)for(let P of[0,1,2,3]){if(s.libre(R,P))continue;let S=s.x(R),b=s.y(R);P===2&&b<s.h-1||P===1&&S<s.w-1||d[(S+b)%2].push(P%2?[S+(P===1?1:0),b+.5,Math.PI/2]:[S+.5,b+(P===2?1:0),0])}let u=new Bt,m=new Xe,x=new L(0,1,0),g=new L(1,1,1);d.forEach((R,P)=>{let S=new ui(o.h,l(r.mu[P],{roughness:r.n==="dulces"?.35:.8}),R.length);R.forEach(([b,I,D],F)=>S.setMatrixAt(F,u.compose(this.W(b,I,.21),m.setFromAxisAngle(x,D),g))),S.castShadow=S.receiveShadow=!0,a.add(S)});let p=7,M=()=>(p=p*16807%2147483647)/2147483647,y=[l("#8a5a34"),l(r.n==="jardin"?"#2f9a3f":r.n==="nieve"?"#2f7f78":"#ff5fa8",{roughness:.5}),l(r.n==="dulces"?"#25c6c0":r.n==="nieve"?"#ffffff":"#ffd23a")];for(let R=0;R<46;R++){let P=R%4,S=P<2?M()*34-17:(P===2?-1:1)*(12.2+M()*5),b=P===0?-7-M()*4:P===1?7+M()*1.5:M()*13-6.5,I=.55+M()*.5,D=new se,F=(G,X,$,j,k=j)=>{let nt=new ut(G,X);nt.position.y=$,nt.scale.set(j,k,j),nt.castShadow=!0,D.add(nt)};F(o.pal,y[0],.4,1.4,.8),r.n==="nieve"?(F(o.con,y[1],1.2,.75,.75),F(o.con,y[2],1.75,.52,.5)):(F(o.bol,R%3?y[1]:y[2],1.25,.72),r.n==="jardin"&&F(o.bol,y[1],1.75,.5)),D.position.set(S,0,b),D.scale.setScalar(I),a.add(D)}let _=(R,P,S)=>{let b=s.x(R),I=s.y(R),D=new se,F=l(P);for(let X of[-.46,.46]){let $=new ut(o.pal,F);$.scale.set(.8,1.5,.8),$.position.set(0,.75,X),$.castShadow=!0,D.add($)}let G=new ut(new Le(2.1,.56),new Oe({map:gg(68,256,X=>{X.fillStyle=P,X.fillRect(0,0,256,68),X.fillStyle="#fff",X.font="50px Anton",X.textAlign="center",X.fillText(S,128,54)}),side:2,toneMapped:!1}));G.position.set(S==="META"?-.25:.25,1.75,0),G.rotation.x=-.7,D.add(G),D.position.copy(this.W(b+(S==="META"?.95:.05),I+.5)),a.add(D)};_(s.sal,"#10a99d","SALIDA"),_(s.meta,"#ff2f92","META");let T=["#25b8ff","#ff4f9a","#8a5cf0"].map(R=>l(R,{roughness:.35})),A=l("#ffd23a",{roughness:.3});this.caj=t.caj.map((R,P)=>{let S=new se;for(let[b,I]of[[o.caja,T[P%3]],[o.l1,A],[o.l2,A]]){let D=new ut(b,I);D.castShadow=!0,S.add(D)}for(let b of[-1,1]){let I=new ut(o.bol,A);I.scale.set(.11,.07,.06),I.position.set(b*.1,.28,0),I.rotation.z=b*.5,S.add(I)}return S.position.copy(this.W(R.x,R.y,.36)),a.add(S),S}),this.pie=[],this.mp=l("#ffd21f"),this.chi=[],e.forEach((R,P)=>{let S=new Un(R.p,ae(R.c),"10",{w:R.w}),b=new se,I=new ut(o.an,new Oe({color:$c[P],transparent:!0,opacity:.95})),D=new ut(o.hie,new ne({color:"#9fe4ff",transparent:!0,opacity:.55,roughness:.05}));S.g.scale.setScalar(w1),I.rotation.x=-Math.PI/2,I.position.y=.03,D.position.y=.58,D.visible=!1,b.add(S.g,I,D),a.add(b),this.q[R.id]={m:S,o:b,an:I,hi:D,k:P,cl:"",giro:0}}),this.lis=0}chispas(t,e,n=14){let s=this.q[t];if(s)for(let r=0;r<n;r++){let a=new ut(this.geo.chi,new Oe({color:Array.isArray(e)?e[r%e.length]:e,toneMapped:!1})),o=r/n*6.28+Math.random(),l=1.2+Math.random()*1.6;a.position.copy(s.o.position).y+=.5,this.g.add(a),this.chi.push({o:a,v:new L(Math.cos(o)*l,2.4+Math.random()*1.8,Math.sin(o)*l),t:0})}}tam(){let t=this.cv.clientWidth,e=this.cv.clientHeight,n=Math.min(devicePixelRatio||1,1.5);if(!t||!e||!this.car)return;let s=t+"x"+e;if(this.lis===s)return;this.lis=s,this.r.setPixelRatio(n),this.r.setSize(t,e,!1);let r=this.cam;r.aspect=t/e,r.updateProjectionMatrix();let a=new L(0,.87,.49).normalize(),o=this.car.m.w/2+.35,l=this.car.m.h/2+.3,c=[[-o,-l,.9],[o,-l,.9],[-o,l,0],[o,l,0]],h=8,f=90,d=0,u=0;for(let m=0;m<26;m++){let x=(h+f)/2;r.position.copy(a).multiplyScalar(x),r.lookAt(0,0,0),r.updateMatrixWorld();let g=c.map(([p,M,y])=>new L(p,y,M).project(r));d=Math.min(...g.map(p=>p.y)),u=Math.max(...g.map(p=>p.y)),Math.max(...g.map(p=>Math.abs(p.x)))<=.985&&u-d<=1.7?f=x:h=x}r.projectionMatrix.elements[9]-=-.97-d+Math.max(0,(1.7-(u-d))/2),r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}lugar(t){let e=this.q[t];if(!e)return null;let n=e.o.position.clone();return n.y+=1.6,n.project(this.cam),[(n.x+1)*50,(1-n.y)*50]}paso(t){this.tic?.(t),this.tam(),this.t+=t;let e=this.car;if(e){for(e.caj.forEach((n,s)=>{let r=this.caj[s],a=n.t>0?Math.max(0,1-n.t/.4):1;r.scale.setScalar(a||.001),r.visible=a>0,r.rotation.y=this.t*1.5+s,r.position.y=.36+Math.sin(this.t*3+s)*.05});this.pie.length<e.cas.length;){let n=new se;for(let r=0;r<4;r++){let a=new ut(this.geo.piel,this.mp),o=r*1.57;a.position.set(Math.cos(o)*.13,.06,Math.sin(o)*.13),a.rotation.set(0,-o,-1.25,"YXZ"),a.castShadow=!0,n.add(a)}let s=new ut(this.geo.bol,this.mp);s.scale.set(.09,.07,.09),s.position.y=.1,n.add(s),this.g.add(n),this.pie.push(n)}this.pie.forEach((n,s)=>{let r=e.cas[s];n.visible=!!r,r&&n.position.copy(this.W(r.x,r.y))});for(let n in this.q){let s=this.q[n],r=e.q[n],a=this.W(r.x,r.y);s.o.position.copy(a);let o=r.lug===1?"fest":r.lug?"menu":r.hielo>0||r.cae>0?"idle":r.mov>.35&&!r.quieto||r.sal?"run":"idle";o!==s.cl&&(s.cl=o,s.m.clip(o,{fade:.1}));let l=r.hielo>0||r.cae>0?"triste":r.lug||r.vel>0||r.sal?"alegre":"neutral";s.m.exp!==l&&s.m.cara(l),s.m.act&&(s.m.act.vel=o==="run"?Math.max(.8,Math.min(2.2,r.mov/2.1)):1);let h=(r.lug?0:Math.atan2(Math.cos(r.a),Math.sin(r.a)))-s.giro;h=Math.atan2(Math.sin(h),Math.cos(h)),s.giro+=h*Math.min(1,t*14),s.m.g.rotation.y=s.giro+(r.cae>0?this.t*15:0),s.m.g.rotation.x=r.cae>0?-.75:0,s.m.g.position.y=r.sal?Math.sin(Math.min(1,r.sal.t)*Math.PI)*1.25:0,r.hielo>0||s.m.paso(t),s.hi.visible=r.hielo>0,s.an.scale.setScalar(r.vel>0?1.25+.2*Math.sin(this.t*22):1),r.vel>0&&Math.random()<t*22&&this.chispas(n,"#ffe14a",1)}this.chi=this.chi.filter(n=>(n.t+=t,n.v.y-=9*t,n.o.position.addScaledVector(n.v,t),n.o.rotation.x+=t*9,n.o.scale.setScalar(Math.max(.01,1-n.t/.9)),n.t>.9?(n.o.material.dispose(),n.o.removeFromParent(),!1):!0)),this.r.render(this.s,this.cam),this.luego?.()}}};var df=i=>Math.floor(Math.random()*i),ff=i=>i[df(i.length)],Xc=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=df(e+1);[t[e],t[n]]=[t[n],t[e]]}return t},jr=[[0,-1],[1,0],[0,1],[-1,0]],T1=.27,A1=2.05,R1=[10,7,5,4,3,2,1,1],C1={veloz:["S\xFAper velocidad",3,4],salto:["Saltar pared",3,4],cascara:["C\xE1scara",4,2],hielo:["Congelar",0,3],cambio:["Cambiar lugar",0,2]},ao=class{constructor(t=21,e=11){this.w=t,this.h=e;for(let a=0;a<90&&(this.p=new Uint8Array(t*e).fill(15),this.cava(),this.sal=this.c(0,e>>1),this.meta=this.c(t-1,e>>1),this.dist=this.lejos(this.meta),!(this.dist[this.sal]>=50&&this.dist[this.sal]<=72));a++);let n=t*e,s=Xc([...Array(n).keys()].filter(a=>this.dist[a]>3&&this.dist[a]<this.dist[this.sal]+14&&Math.abs(this.x(a))+Math.abs(this.y(a)-(e>>1))>2)),r=[];for(let a of s){if(r.length>=18)break;r.every(o=>Math.abs(this.x(a)-this.x(o))+Math.abs(this.y(a)-this.y(o))>2)&&r.push(a)}this.cajas=r}c(t,e){return e*this.w+t}x(t){return t%this.w}y(t){return Math.floor(t/this.w)}va(t,e){let n=this.x(t)+jr[e][0],s=this.y(t)+jr[e][1];return n<0||s<0||n>=this.w||s>=this.h?-1:this.c(n,s)}abre(t,e){let n=this.va(t,e);n<0||(this.p[t]&=~(1<<e),this.p[n]&=~(1<<(e+2)%4))}libre(t,e){return!(this.p[t]>>e&1)}cava(){let t=new Set([df(this.w*this.h)]),e=[...t];for(;e.length;){let n=Math.random()<.82?e.at(-1):ff(e),s=Xc([0,1,2,3]).find(a=>{let o=this.va(n,a);return o>=0&&!t.has(o)});if(s===void 0){e.splice(e.indexOf(n),1);continue}let r=this.va(n,s);this.abre(n,s),t.add(r),e.push(r)}for(let n of Xc([...Array(this.w*this.h).keys()])){let s=[0,1,2,3].filter(r=>!this.libre(n,r));if(s.length===3&&Math.random()<.5){let r=s.filter(a=>this.va(n,a)>=0);r.length&&this.abre(n,ff(r))}}}lejos(t){let e=new Int16Array(this.w*this.h).fill(-1),n=[t];e[t]=0;for(let s of n)for(let r=0;r<4;r++)if(this.libre(s,r)){let a=this.va(s,r);e[a]<0&&(e[a]=e[s]+1,n.push(a))}return e}},jc=class{constructor(t,e=new ao){this.m=e,this.js=[...t],this.t=0,this.ll=[],this.cas=[],this.ev=[],this.caj=e.cajas.map(r=>({c:r,x:e.x(r)+.5,y:e.y(r)+.5,t:0}));let n=(e.h>>1)+.5,s=t.length;this.q=Object.fromEntries(Xc(t).map((r,a)=>[r,{i:r,x:.3+a%2*.34,y:n+(s>1?(Math.floor(a/2)/Math.max(1,Math.ceil(s/2)-1)-.5)*.42:0),a:0,vx:0,vy:0,jx:0,jy:0,co:0,can:1,sin:!1,pod:null,hielo:0,cae:0,vel:0,sal:null,inm:0,mano:0,lug:0}]))}celda(t){return this.m.c(Math.max(0,Math.min(this.m.w-1,Math.floor(t.x))),Math.max(0,Math.min(this.m.h-1,Math.floor(t.y))))}falta(t){return t.lug?-100+t.lug:this.m.dist[this.celda(t)]}orden(){return Object.values(this.q).sort((t,e)=>this.falta(t)-this.falta(e))}mueve(t,e,n,s){let r=this.q[t];if(!r)return;let a=Math.hypot(e,n);if(!(a>=0))return;let o=a>1?1/a:1;r.jx=e*o,r.jy=n*o,r.co=s?1:0}avisa(t,e,n){this.ev.push({t,i:e,x:n})}puntero(t){return this.orden().find(e=>e.i!==t&&!e.lug)}usa(t){let e=this.q[t];if(!e||!e.pod||e.lug||e.hielo>0||e.cae>0||e.sal)return!1;let n=e.pod;if(n==="veloz")e.vel=3;else if(n==="cascara")this.cas.push({x:e.x-Math.cos(e.a)*.34,y:e.y-Math.sin(e.a)*.34,de:t,t:.7}),this.cas.length>24&&this.cas.shift();else if(n==="salto"){let s=this.celda(e),r=Math.abs(Math.cos(e.a))>Math.abs(Math.sin(e.a))?Math.cos(e.a)>0?1:3:Math.sin(e.a)>0?2:0,a=[r,(r+1)%4,(r+3)%4].find(l=>!this.m.libre(s,l)&&this.m.va(s,l)>=0);if(a===void 0)return!1;let o=this.m.va(s,a);e.sal={x0:e.x,y0:e.y,x1:this.m.x(o)+.5,y1:this.m.y(o)+.5,t:0},e.a=Math.atan2(jr[a][1],jr[a][0])}else{let s=this.puntero(t);if(!s||s.sal)return!1;if(n==="hielo"){if(s.inm>0)return!1;s.hielo=2.4,this.avisa("helado",s.i,t)}else[e.x,e.y,s.x,s.y]=[s.x,s.y,e.x,e.y],e.vx=e.vy=s.vx=s.vy=0,this.avisa("cambiado",s.i,t)}return e.pod=null,this.avisa(n,t),!0}da(t){let e=this.orden().filter(a=>!a.lug),n=e.length>1?e.indexOf(t)/(e.length-1):.3,s=Object.entries(C1).map(([a,[,o,l]])=>[a,this.js.length<2&&(a==="hielo"||a==="cambio")?0:o+(l-o)*n]),r=Math.random()*s.reduce((a,o)=>a+o[1],0);for(let[a,o]of s)if(r-=o,r<=0&&o)return a;return"veloz"}choca(t){let e=this.m,n=T1,s=Math.max(0,Math.min(e.w-1,Math.floor(t.x))),r=Math.max(0,Math.min(e.h-1,Math.floor(t.y))),a=e.c(s,r),o=.08;e.libre(a,0)||(t.y=Math.max(t.y,r+n+o)),e.libre(a,2)||(t.y=Math.min(t.y,r+1-n-o)),e.libre(a,3)||(t.x=Math.max(t.x,s+n+o)),e.libre(a,1)||(t.x=Math.min(t.x,s+1-n-o));for(let[l,c]of[[s,r],[s+1,r],[s,r+1],[s+1,r+1]]){let h=t.x-l,f=t.y-c,d=Math.hypot(h,f);d<n+o&&d>1e-6&&(t.x=l+h/d*(n+o),t.y=c+f/d*(n+o))}}paso(t){this.t+=t;let e=this.m;for(let n of this.caj)n.t>0&&(n.t-=t);for(let n of this.cas)n.t>0&&(n.t-=t);for(let n of Object.values(this.q)){if(n.inm>0&&(n.inm-=t),n.vel>0&&(n.vel-=t),n.lug){n.vx=n.vy=0;continue}if(n.sal){let g=n.sal;g.t+=t/.55;let p=Math.min(1,g.t);n.x=g.x0+(g.x1-g.x0)*p,n.y=g.y0+(g.y1-g.y0)*p,p>=1&&(n.sal=null,n.vx=n.vy=0);continue}if(n.hielo>0){n.hielo-=t,n.hielo<=0&&(n.inm=3),n.vx=n.vy=0;continue}if(n.cae>0){n.cae-=t,n.cae<=0&&(n.inm=1.2),n.x+=n.vx*t*.5,n.y+=n.vy*t*.5,n.vx*=Math.exp(-t*5),n.vy*=Math.exp(-t*5),this.choca(n);continue}let s=Math.hypot(n.jx,n.jy),r=s>.18,a=r?A1*Math.min(1,.35+s*.75):0;n.co&&r&&!n.sin?(a*=1.42,n.can-=t/2.6,n.can<=0&&(n.can=0,n.sin=!0)):(n.can=Math.min(1,n.can+t/4.5),n.sin&&n.can>.35&&(n.sin=!1)),n.vel>0&&(a*=1.75);let l=n.x,c=n.y,h=r?n.jx/s*a:0,f=r?n.jy/s*a:0,d=1-Math.exp(-t*14);if(n.vx+=(h-n.vx)*d,n.vy+=(f-n.vy)*d,r){let g=this.celda(n),p=Math.abs(n.jx)>Math.abs(n.jy),M=p?n.jx>0?1:3:n.jy>0?2:0,y=Math.min(1,t*a*2.6);e.libre(g,M)&&e.va(g,M)>=0&&(p?n.y+=(Math.floor(n.y)+.5-n.y)*y:n.x+=(Math.floor(n.x)+.5-n.x)*y)}let u=Math.ceil(Math.hypot(n.vx,n.vy)*t/.15)||1;for(let g=0;g<u;g++)n.x+=n.vx*t/u,n.y+=n.vy*t/u,this.choca(n);let m=n.x-l,x=n.y-c;n.mov=Math.hypot(m,x)/t,r&&(n.a=Math.atan2(n.jy,n.jx));for(let g of this.caj)g.t<=0&&Math.hypot(g.x-n.x,g.y-n.y)<.5&&(g.t=6,n.pod||(n.pod=this.da(n)),this.avisa("caja",n.i,n.pod));if(n.inm<=0&&n.vel<=0){let g=this.cas.findIndex(p=>p.t<=0&&Math.hypot(p.x-n.x,p.y-n.y)<.36);if(g>=0){let[p]=this.cas.splice(g,1);n.cae=1.25,this.avisa("resbala",n.i,p.de)}}this.celda(n)===e.meta&&n.x>e.w-.62&&(this.ll.push(n.i),n.lug=this.ll.length,n.pod=null,this.avisa("meta",n.i,n.lug))}}puntos(){return Object.fromEntries(this.ll.map((t,e)=>[t,R1[e]||1]))}},Yc=class{constructor(t,e,n=.62+Math.random()*.16){this.c=t,this.i=e,this.tino=n,this.obj=null,this.ant=-1,this.esp=1+Math.random()*2,this.vel=.58+Math.random()*.2,this.vis=new Map}paso(t){let e=this.c,n=e.m,s=e.q[this.i];if(!s||s.lug)return;let r=e.celda(s);if(s.sal||s.hielo>0||s.cae>0){this.obj=null;return}r===n.meta&&(this.obj=n.meta);let a=this.obj!==null&&this.obj!==r&&![0,1,2,3].some(h=>n.libre(r,h)&&n.va(r,h)===this.obj);if(r!==n.meta&&(this.obj===null||a||r===this.obj&&Math.hypot(s.x-n.x(r)-.5,s.y-n.y(r)-.5)<.22)){this.vis.set(r,(this.vis.get(r)||0)+1);let h=[0,1,2,3].filter(x=>n.libre(r,x)).map(x=>n.va(r,x)),f=h.filter(x=>x!==this.ant),d=f.length?f:h,u=!s.pod&&d.find(x=>e.caj.some(g=>g.c===x&&g.t<=0)),m=h.reduce((x,g)=>n.dist[g]<n.dist[x]?g:x);u&&Math.random()<.6?m=u:d.length>1&&Math.random()>this.tino&&(this.vis.get(r)||0)<2&&(m=ff(d)),this.ant=r,this.obj=m}let o=n.x(this.obj)+(this.obj===n.meta?.75:.5)-s.x,l=n.y(this.obj)+.5-s.y,c=Math.hypot(o,l)||1;if(e.mueve(this.i,o/c*this.vel,l/c*this.vel,s.can>.95&&Math.random()<.004||s.co&&!s.sin),s.pod&&(this.esp-=t,this.esp<=0)){if(s.pod==="salto"){let h=[0,1,2,3].filter(f=>!n.libre(r,f)&&n.va(r,f)>=0&&n.dist[n.va(r,f)]<n.dist[r]-5)[0];if(h===void 0){this.esp=.25,(this.tar=(this.tar||0)+.25)>9&&(this.tar=0,s.pod=null);return}s.a=Math.atan2(jr[h][1],jr[h][0]),this.obj=null}e.usa(this.i)?(this.esp=1.2+Math.random()*3,this.tar=0):this.esp=.8}}};function P1(i,t=16){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let y of i)for(let _=0;_+1<y.length;_+=2)e=Math.min(e,y[_]),s=Math.max(s,y[_]),n=Math.min(n,y[_+1]),r=Math.max(r,y[_+1]);let a=new Float32Array(784);if(s<e)return a;let o=Math.max(s-e,r-n,1e-6),l=255/o,c=28/304,h=(256-(s-e)*l)/2+24,f=(256-(r-n)*l)/2+24,d=t/2*c,u=5,m=new Uint8Array(784*u*u),x=28*u,g=(y,_,T,A)=>{let R=T-y,P=A-_,S=R*R+P*P,b=Math.max(0,Math.floor((Math.min(y,T)-d)*u)),I=Math.min(x-1,Math.ceil((Math.max(y,T)+d)*u)),D=Math.max(0,Math.floor((Math.min(_,A)-d)*u)),F=Math.min(x-1,Math.ceil((Math.max(_,A)+d)*u));for(let G=D;G<=F;G++)for(let X=b;X<=I;X++){let $=(X+.5)/u,j=(G+.5)/u,k=S?Math.max(0,Math.min(1,(($-y)*R+(j-_)*P)/S)):0,nt=$-y-k*R,ht=j-_-k*P;nt*nt+ht*ht<=d*d&&(m[G*x+X]=1)}},p=y=>((y-e)*l+h)*c,M=y=>((y-n)*l+f)*c;for(let y of i){if(y.length<4){y.length>1&&g(p(y[0]),M(y[1]),p(y[0]),M(y[1]));continue}for(let _=0;_+3<y.length;_+=2)g(p(y[_]),M(y[_+1]),p(y[_+2]),M(y[_+3]))}for(let y=0;y<x;y++)for(let _=0;_<x;_++)m[y*x+_]&&(a[Math.floor(y/u)*28+Math.floor(_/u)]+=1/(u*u));return a}var pf=(i,t,e,n,s,r,a)=>{let o=new Float32Array(t*t*a),l=(r-1)/2;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let f=(c*t+h)*a;for(let d=0;d<a;d++)o[f+d]=s[d];for(let d=0;d<r;d++){let u=c+d-l;if(!(u<0||u>=t))for(let m=0;m<r;m++){let x=h+m-l;if(x<0||x>=t)continue;let g=(u*t+x)*e,p=(d*r+m)*e*a;for(let M=0;M<e;M++){let y=i[g+M];if(y)for(let _=0,T=p+M*a;_<a;_++)o[f+_]+=y*n[T+_]}}}for(let d=0;d<a;d++)o[f+d]<0&&(o[f+d]=0)}return o},mf=(i,t,e)=>{let n=t>>1,s=new Float32Array(n*n*e);for(let r=0;r<n;r++)for(let a=0;a<n;a++)for(let o=0;o<e;o++)s[(r*n+a)*e+o]=Math.max(i[(2*r*t+2*a)*e+o],i[(2*r*t+2*a+1)*e+o],i[((2*r+1)*t+2*a)*e+o],i[((2*r+1)*t+2*a+1)*e+o]);return s},xg=(i,t,e,n)=>{let s=e.length,r=Float32Array.from(e);for(let a=0;a<i.length;a++){let o=i[a];if(o)for(let l=0,c=a*s;l<s;l++)r[l]+=o*t[c+l]}if(n)for(let a=0;a<s;a++)r[a]<0&&(r[a]=0);return r},Jc=class{constructor(t,{e,p:n,d:s}){let r=new Int8Array(t),a=n.length,o=0;this.p=n,this.d=s;let l=[800,32,9216,32,18432,64,576*512,512,512*a,a].map((c,h)=>{let f=new Float32Array(c);for(let d=0;d<c;d++)f[d]=r[o++]*e[h];return f});this.w=[0,2,4,6,8].map(c=>[l[c],l[c+1]])}mira(t){let e=this.w,n=mf(pf(P1(t),28,1,...e[0],5,32),28,32);n=mf(pf(n,14,32,...e[1],3,32),14,32),n=mf(pf(n,7,32,...e[2],3,64),7,64);let s=xg(xg(n,...e[3],!0),...e[4],!1),r=Math.max(...s),a=0;for(let o of s)a+=Math.exp(o-r);return this.p.map((o,l)=>[o,Math.exp(s[l]-r)/a]).sort((o,l)=>l[1]-o[1])}dibujo(t,e=Math.random){let n=this.d[t],s=n[Math.floor(e()*n.length)],r=s.flatMap(y=>y.filter((_,T)=>T%2===0)),a=s.flatMap(y=>y.filter((_,T)=>T%2)),o=Math.min(...r),l=Math.max(...r),c=Math.min(...a),h=Math.max(...a),f=Math.min(700/(l-o||1),760/(h-c||1))*(.8+e()*.3),d=(e()-.5)*.3,u=Math.cos(d),m=Math.sin(d),x=500+(e()-.5)*120,g=540+(e()-.5)*120,p=e()*6,M=e()*6;return s.map(y=>{let _=[];for(let T=0;T<y.length;T+=2){let A=(y[T]-(o+l)/2)*f,R=(y[T+1]-(c+h)/2)*f,P=7*Math.sin(R*.021+p),S=7*Math.sin(A*.023+M);_.push(Math.round(x+A*u-R*m+P),Math.round(g+A*m+R*u+S))}return _})}};var I1=(i,t,e)=>new L(i,t,e),L1=2*Math.atan(18/33),D1=2*Math.atan(18/33*9/16),U1=["#ff4f9a","#25c6c0","#ffb928","#8a5cf0","#58c04a","#3f86f5","#ff8a3c","#e8404a"],Zc=class{constructor(){let t=this.cv=document.createElement("canvas");t.className="sal3";let e=this.r=new mi({canvas:t,antialias:!0,alpha:!0});e.setClearColor(0,0),e.toneMapping=qn,e.shadowMap.enabled=!0,e.shadowMap.type=fi;let n=this.s=new Cn;this.cam=new Ne(35,16/9,.5,60),this.cam.position.set(0,9.6,15),this.cam.lookAt(0,2.5,0),n.environment=new jn(e).fromScene(new gi,.04).texture,this.am=new si("#ffffff","#c98a60",1),this.sol=new Wn("#fff2dc",1),this.sol.position.set(-4,11,13),this.sol.castShadow=!0,this.sol.shadow.mapSize.set(2048,2048),this.sol.shadow.normalBias=.04,Object.assign(this.sol.shadow.camera,{left:-9,right:9,top:9,bottom:-9,far:40}),this.fue=new Ds("#ff7a2a",0,0,1.6),this.fue.position.set(0,2.2,-5.2),n.add(this.am,this.sol,this.fue);let s=new ut(new Le(40,40),new Va({opacity:.28}));s.rotation.x=-Math.PI/2,s.position.y=.14,s.receiveShadow=!0,n.add(s),this.som=s.material,this.g=new se,n.add(this.g),this.n=1,this.meta=1,this.q=[],this.t=0,this.tx={};let r=a=>{requestAnimationFrame(r);let o=Math.min(.1,(a-(this.a||a))/1e3);this.a=a,t.isConnected&&this.paso(o)};requestAnimationFrame(r)}arma(t){for(let a of this.q)a.m?.fin();this.g.clear();let e=t.length,n=e<6?.92:e<7?.86:e<8?.8:.76,s=this.geo||={co:new ye(1,36,20),pl:new Di([[0,0],[.42,0],[.66,.1],[.68,.13],[.42,.05],[0,.05]].map(a=>new _t(...a)),40),ga:new Ie(.25,.25,.1,24),ch:new ye(.045,8,6),an:new Ui(1.32,1.6,48)},r=this.mt||={pl:new ne({color:"#ffffff",roughness:.3}),ga:new ne({color:"#d98f45",roughness:.8}),ch:new ne({color:"#4a2412",roughness:.6}),an:new Oe({color:"#ffc928",transparent:!0,opacity:.95})};this.q=t.map((a,o)=>{let l=-Math.PI/2+o/e*2*Math.PI,c=(e>6?6.6:6.1)*Math.cos(l),h=3.9*Math.sin(l)+.3,f={k:o,x:c,z:h,g:new se};f.g.position.set(c,.13,h),this.g.add(f.g);let d=new ut(s.co,new ne({color:U1[o%8],roughness:.85}));if(d.scale.set(1.28*n,.3*n,1.16*n),d.position.y=.2*n,d.receiveShadow=d.castShadow=!0,f.g.add(d),a.j){let p=f.m=new Un(a.j.p,ae(a.j.c),"10",{w:a.j.w});p.sienta(),p.clip("idle",{desde:o*.7,fade:0}),p.g.scale.setScalar(n),p.g.position.y=.38*n,p.g.rotation.y=Math.max(-1.05,Math.min(1.05,Math.atan2(-c,-h+(h>0?9:5)))),f.g.add(p.g),f.al=3*n}else{let p=2.75*n,M=this.tx[a.u]||=Object.assign(new $a().load(a.u),{colorSpace:Pe}),y=f.b=new ut(new Le(p,p).translate(0,p/2,0),new Oe({map:M,transparent:!0,alphaTest:.3,toneMapped:!1}));y.rotation.x=-.44,y.position.set(0,.3*n,.35),f.g.add(y),f.al=p}let u=(c<-.5?-1:1)*1.72*n,m=.4,x=new se;x.position.set(u,.03,m);let g=new ut(s.pl,r.pl);g.castShadow=g.receiveShadow=!0,x.add(g),f.ga=new se,[[-.2,.1,.1],[.2,.1,.12],[0,.1,-.2],[.02,.2,.02]].forEach(([p,M,y],_)=>{let T=new ut(s.ga,r.ga);T.position.set(p,M,y),T.rotation.set(.08*(_-1),_,.1*(_-2)),T.castShadow=!0;for(let A=0;A<5;A++){let R=new ut(s.ch,r.ch),P=A*1.3+_;R.position.set(Math.cos(P)*.14*(A?1:0),.055,Math.sin(P)*.14*(A?1:0)),T.add(R)}f.ga.add(T)}),x.add(f.ga),f.g.add(x),f.mi=new se;for(let p=0;p<16;p++){let M=new ut(s.ch,r.ga);M.position.set(u*.5+(Math.random()-.5)*2.4,.05,m*.6+(Math.random()-.3)*1.3),M.scale.setScalar(.8+Math.random()*1.1),f.mi.add(M)}return f.mi.visible=!1,f.g.add(f.mi),f.an=new ut(s.an,r.an),f.an.rotation.x=-Math.PI/2,f.an.position.y=.04,f.an.visible=!1,f.g.add(f.an),f})}pon(t,e){let n=this.q[t];n&&(n.m&&n.m.exp!==e.cara&&n.m.cara(e.cara),n.ga.visible=e.plato,n.mi.visible=e.migas,n.an.visible=e.marca,n.gris=e.triste,n.salta=e.salta)}noche(t,e){this.meta=t?1:0,e&&(this.n=this.meta)}lugar(t,e){let n=this.q[t],s=I1(n.x,e?n.al+.55:.1,n.z+(e?0:1.25)).project(this.cam);return[(s.x+1)*50,(1-s.y)*50]}tam(){let t=this.cv.clientWidth,e=this.cv.clientHeight,n=Math.min(devicePixelRatio||1,1.5);if(!t||!e)return;(this.cv.width!==Math.floor(t*n)||this.cv.height!==Math.floor(e*n))&&(this.r.setPixelRatio(n),this.r.setSize(t,e,!1));let s=t/e;(Math.abs(this.cam.aspect-s)>.001||!this.lis)&&(this.lis=!0,this.cam.aspect=s,this.cam.fov=(s>16/9?2*Math.atan(Math.tan(L1/2)/s):D1)*180/Math.PI,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.nuevo?.())}paso(t){this.tam(),this.t+=t,this.n+=Math.sign(this.meta-this.n)*Math.min(Math.abs(this.meta-this.n),t/1.4);let e=this.n,n=1-e,s=1+.16*Math.sin(this.t*9)*Math.sin(this.t*5.3);this.s.environmentIntensity=.12+.55*n,this.am.intensity=.55+1.5*n,this.am.color.setRGB(.55+.45*n,.6+.4*n,1),this.sol.intensity=.35+1.65*n,this.sol.color.setRGB(.5+.5*n,.6+.35*n,1-.14*n),this.fue.intensity=(16+34*e)*s;for(let r of this.q){if(r.m&&r.m.paso(t*(e>.6?.55:1)),r.b){r.b.scale.y=1+.012*Math.sin(this.t*2.2+r.k);let a=r.gris?.62:1;r.b.material.color.setRGB(a*(.52+.48*n+.1*e*s),a*(.46+.54*n),a*(.6+.4*n))}r.g.position.y=.13+(r.salta?Math.abs(Math.sin(this.t*7+r.k))*.28:0),r.g.position.x=r.x,r.an.visible&&r.an.scale.setScalar(1+.06*Math.sin(this.t*6))}this.r.render(this.s,this.cam)}};function _g(i,t=Math.random){let e=[];for(let n=0;n<i;n+=3){let s=Math.min(3,i-n),r=Math.floor(t()*3);r<s&&e.push(n+r)}return e}function oo(i,t){return i.rb[t]||i.x||i.k>=i.t||!(t in i.pts)?[]:Object.keys(i.pts).filter(e=>e!==t&&i.pts[e]>0)}function gf(i,t,e){return oo(i,t).includes(e)?(i.pts[e]--,i.pts[t]++,i.rb[t]=1,!0):!1}var xi=i=>i[Math.floor(Math.random()*i.length)],vf=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},yg={ladron:"Ladr\xF3n de galletas",abuela:"Abuelita",detective:"Detective",vecino:"Vecino"},Kc=class{constructor(t,e=[]){if(this.uni=t.length===1,this.pis=[],this.gente=[...t],this.bots=[...e],this.todos=vf([...t,...e]),this.vivos=[...this.todos],this.n=0,this.fin=null,this.libres=[],this.hist=[],this.ultAb=null,this.uni){let r=vf(e);[this.det,this.lad,this.abu]=[r[0],r[1],r[2]],this[xi(["det","lad","abu"])]=t[0];return}let n=vf(t);this.det=n[0];let s=this.todos.filter(r=>r!==this.det);this.lad=e.length?n.length>1&&Math.random()<.55?n[1]:xi(e):xi(s),this.abu=xi(s.filter(r=>r!==this.lad))}rol(t){return t===this.lad?"ladron":t===this.abu?"abuela":t===this.det?"detective":"vecino"}humanos(){return this.vivos.filter(t=>this.gente.includes(t))}vive(t){return this.vivos.includes(t)}noche(){this.n++,this.elige={},this.voto={},this.salta={},this.acusa=void 0,this.robado=null,this.salvado=null;for(let t of this.vivos)if(this.bots.includes(t)){let e=this.blancos(t);this.elige[t]=t===this.lad?xi(this.n<2&&e.some(n=>this.bots.includes(n))?e.filter(n=>this.bots.includes(n)):e.filter(n=>n!==this.det).concat(e)):xi(e)}}blancos(t){return t===this.abu?this.vivos.filter(e=>e!==this.ultAb):this.vivos.filter(e=>e!==t)}toca(t,e){return!this.vive(t)||this.elige[t]||!this.blancos(t).includes(e)?!1:(this.elige[t]=e,!0)}listos(t=this.humanos()){return t.every(e=>this.elige[e])}amanece(){let t=this.vive(this.lad)?this.elige[this.lad]||=xi(this.blancos(this.lad)):null,e=this.vive(this.abu)&&this.elige[this.abu]||null;this.ultAb=e;let n=t&&t===e;return this.hist.push({n:this.n,lad:this.lad,v:t,abu:e?this.abu:null,a:e,salva:!!n}),t&&!n?(this.robado=t,this.vivos=this.vivos.filter(s=>s!==t),this.libres=this.libres.filter(s=>s!==t)):this.salvado=t,this.revisa(),this.robado}solo(){return this.vive(this.det)}sospechosos(t){return this.vivos.filter(e=>e!==t&&!this.libres.includes(e))}votan(){return this.solo()?this.gente.includes(this.det)?[this.det]:[]:this.uni&&this.gente[0]===this.lad?[]:this.humanos()}cabe(t){let e=this.todos.length;return this.pis.every(n=>{let s=Math.abs(this.todos.indexOf(t)-this.todos.indexOf(n));return Math.min(s,e-s)<2})}corazonada(){if(this.uni&&this.gente[0]===this.lad){let e=this.vivos.filter(n=>(!this.solo()||n!==this.det)&&!this.libres.includes(n));return Math.random()<.62?xi(e):null}let t=this.vivos.filter(e=>(!this.solo()||e!==this.det)&&!this.libres.includes(e)&&this.cabe(e));return t.length&&Math.random()<[1,1,.75,.5,.3][Math.min(4,t.length)]?xi(t):null}vota(t,e){return this.voto[t]!==void 0||!this.votan().includes(t)||e!=="nadie"&&!this.sospechosos(t).includes(e)?!1:(this.voto[t]=e,!0)}juicio(){let t=null;if(!this.votan().length)t=this.corazonada();else if(this.solo())t=this.voto[this.det];else{let n=this.humanos(),s={};for(let r of n)this.voto[r]&&this.voto[r]!=="nadie"&&(s[this.voto[r]]=(s[this.voto[r]]||0)+1);t=Object.keys(s).find(r=>s[r]>n.length/2)}(!t||t==="nadie")&&(t=null);let e=t===this.lad;return this.hist.at(-1).acu=t,t&&!e&&this.libres.push(t),e?this.fin="pueblo":this.revisa(),{x:t,ok:e}}revisa(){this.fin||(this.vive(this.lad)?(this.vivos.length<=2||!(this.uni?this.humanos().length:this.humanos().some(t=>t!==this.lad)))&&(this.fin="ladron"):this.fin="pueblo")}migajas(){let t=this.todos,e=t.length,n=t.indexOf(this.lad),s=[-1,0,1].map(a=>t[(n+a+e)%e]),r=xi(s.filter(a=>!this.pis.includes(a)).concat(this.pis.length>2?s:[]));return this.pis.push(r),{x:r}}saca(t){this.vivos=this.vivos.filter(e=>e!==t),t===this.lad?this.fin||="pueblo":this.revisa()}ganan(){return this.fin==="ladron"?this.gente.filter(t=>t===this.lad):this.gente.filter(t=>t!==this.lad)}};var Yr=null,xf=null,N1=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>e(new Error("No carg\xF3 "+i)),document.head.append(n)}),Qc=class{constructor(){this.v=document.createElement("video"),this.v.muted=!0,this.v.playsInline=!0,this.lm=null,this.t=0,this.on=!1,this.ms=0,this.im=document.createElement("canvas"),this.hay=!1}get ar(){return this.v.videoWidth?this.v.videoWidth/this.v.videoHeight:16/9}async abre(){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error("sin c\xE1mara"),{name:"NotFoundError"});if(this.s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"}}),this.fin){this.cierra();return}if(this.v.srcObject=this.s,await this.v.play(),this.on=!0,!Yr){xf||=(async()=>{let t=new URL("v/",document.baseURI).href;window.Pose||await N1(t+"pose.js");let e=new window.Pose({locateFile:n=>t+n});return e.setOptions({modelComplexity:1,smoothLandmarks:!0,minDetectionConfidence:.55,minTrackingConfidence:.5}),await e.initialize(),e})();try{Yr=await xf}catch(t){throw xf=null,t}}Yr.reset?.(),Yr.onResults(t=>{this.lm=t.poseLandmarks||null,this.t=performance.now();let e=t.image?.width,n=t.image?.height;e&&this.on&&((this.im.width!==e||this.im.height!==n)&&(this.im.width=e,this.im.height=n),this.im.getContext("2d").drawImage(t.image,0,0),this.hay=!0)}),this.gira()}async gira(){let t=0,e=!1;for(;this.on;){if(this.v.readyState>=2){let n=performance.now();try{await Yr.send({image:this.v})}catch(s){console.warn(s),await new Promise(r=>setTimeout(r,400))}this.ms+=(performance.now()-n-this.ms)*.15,!e&&++t>40&&this.ms>130&&(e=!0,Yr.setOptions({modelComplexity:0}))}await new Promise(n=>setTimeout(n,16))}}cuadro(){return this.hay?this.im:this.v}puntos(){return performance.now()-this.t<900?this.lm:null}cierra(){this.on=!1,this.fin=!0,this.s?.getTracks().forEach(t=>t.stop()),this.v.srcObject=null,this.lm=null}};var lo=(i,t)=>i+Math.random()*(t-i),th=i=>i[Math.floor(Math.random()*i.length)],qs=(i,t,e)=>Math.max(t,Math.min(e,i)),_f=Math.hypot,Ws=(i,t,e=.5)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],co=3,yf=45,os=3.1;function Sg(i,t){if(!i||i.length<29)return null;let e=i.map(u=>[(1-u.x)*t,u.y]),n=u=>(i[u].visibility??1)>.5,s=u=>e[u][0]>-.02&&e[u][0]<t+.02&&e[u][1]>-.03&&e[u][1]<1.03;if(![11,12,23,24].some(u=>n(u)&&s(u))||!(n(0)||n(7)||n(8)))return null;let r=Ws(e[11],e[12]),a=Ws(e[23],e[24]),o=Math.max(.045,Math.min(.34,Math.max(_f(e[11][0]-e[12][0],e[11][1]-e[12][1]),_f(r[0]-a[0],r[1]-a[1])*.6))),l=Ws(Ws(e[7],e[8]),e[0],.3),c=[{n:"cabeza",a:[l[0],l[1]-o*.1],b:[l[0],l[1]+o*.08],r:o*.36}],h=(u,m,x,g)=>{n(m)&&n(x)&&c.push({n:u,a:e[m],b:e[x],r:o*g})};c.push({n:"torso",a:Ws(e[11],e[23],.08),b:e[23],r:o*.2},{n:"torso",a:Ws(e[12],e[24],.08),b:e[24],r:o*.2},{n:"torso",a:r,b:a,r:o*.3});for(let u of[0,1])h("brazo",11+u,13+u,.15),h("brazo",13+u,15+u,.13),n(15+u)&&n(19+u)&&c.push({n:"mano",a:e[15+u],b:Ws(e[15+u],e[19+u],1.25),r:o*.12}),h("pierna",23+u,25+u,.2),h("pierna",25+u,27+u,.15),n(27+u)&&n(31+u)&&e[31+u]&&c.push({n:"pie",a:e[27+u],b:e[31+u],r:o*.11});let f=c.flatMap(u=>[u.a[0]-u.r,u.a[0]+u.r,u.b[0]-u.r,u.b[0]+u.r]),d=c.flatMap(u=>[u.a[1]-u.r,u.a[1]+u.r,u.b[1]-u.r,u.b[1]+u.r]);return{p:e,v:n,l:c,w:o,cab:l,h:r,c:a,x0:Math.min(...f),x1:Math.max(...f),y0:Math.min(...d),y1:Math.max(...d),manos:[15,16].filter(n).map(u=>e[u]),entero:n(27)&&n(28)&&s(27)&&s(28)&&s(0),dentro:s(0)&&(s(23)||s(24))}}function Eg(i,t){let e=(i.h[1]-t.y)/t.w,n=(s,r)=>i.v(s)&&i.v(r)?Math.atan2(i.p[s][1]-i.p[r][1],i.p[r][0]-i.p[s][0]):null;return{x:qs((i.h[0]-t.x)/t.w*1.75,-os,os),ag:qs((e-.14)/.85,0,1),sa:qs((-e-.1)*2.1,0,1.7),inc:qs(Math.atan2(i.h[0]-i.c[0],Math.max(.02,i.c[1]-i.h[1])),-.7,.7),cab:qs(Math.atan2(i.p[8][1]-i.p[7][1],Math.abs(i.p[8][0]-i.p[7][0])+.001)*-.8,-.5,.5),br:[[n(11,13),n(13,15)],[n(12,14),n(14,16)]]}}var Mf=()=>({x:0,ag:0,sa:0,inc:0,cab:0,br:[[null,null],[null,null]]});function Mg(i){let t=1-.42*i.ag,e=Math.sin(i.inc);return[{n:"cabeza",x:i.x+e*1.5*t,y:2.32*t+i.sa,r:.62},{n:"panza",x:i.x+e*.6,y:1.2*t+i.sa,r:.5}]}var bg=["pastel","pastel","tomate","pelota","sandia"],O1={pastel:.46,tomate:.32,pelota:.42,sandia:.62},eh=class{constructor(){this.t=0,this.l=[],this.ev=[],this.sig=1.4,this.barra=8.5,this.vida=co,this.bien=0,this.inm=0,this.hist=[],this.id=0,this.racha=0}get nivel(){return Math.min(1,this.t/38)}lanza(t,e,n,s,r=null){let a={id:++this.id,k:t,x:e,y:n,r:O1[t]||.3,dur:s,t:0,de:r};return this.l.push(a),this.ev.push({t:"lanza",o:a}),a}ataca(t,e,n,s){let r=(e-1)*2.1,a=[2.25,1.3,.7][n];return this.lanza("pastel",Math.abs(r-s.x)<1.15?s.x+(r-s.x)*.35:r,a,1.45,t)}paso(t,e){for(this.t+=t,this.inm>0&&(this.inm-=t),this.hist.push([this.t,e.sa,Mg(e)[0].y+.55]);this.hist.length&&this.hist[0][0]<this.t-.32;)this.hist.shift();let n=this.nivel,s=1.95-.75*n;if(this.t>this.barra){this.barra=this.t+lo(5.5,8)-2*n;let r=Math.random()<.55?"alto":"bajo";this.lanza(r,0,r==="alto"?2.3:.3,s+.35),this.sig=this.t+1.15}else if(this.t>this.sig){this.sig=this.t+(1.5-.85*n)*lo(.8,1.2);let r=this.t+s;if(!this.l.some(o=>(o.k==="alto"||o.k==="bajo")&&Math.abs(this.t+o.dur*(1-o.t)-r)<.7)){let o=Math.random()<.68?qs(e.x+lo(-.55,.55),-os,os):lo(-os,os),l=th(bg);if(this.lanza(l,o,th([2.25,2.1,1.3,1.2,.8]),s),n>.45&&Math.random()<.35){let c=o+(o>0?-1:1)*lo(2.7,3.6);this.lanza(th(bg),qs(c,-os,os),th([2.2,1.3]),s+.12)}}}for(let r of this.l){if(r.t+=t/r.dur,r.t<1||r.ya)continue;r.ya=!0;let a=null;r.k==="alto"?this.hist.every(o=>o[2]>2.02)&&(a="cabeza"):r.k==="bajo"?this.hist.every(o=>o[1]<.34)&&(a="pies"):a=Mg(e).find(o=>_f(o.x-r.x,o.y-r.y)<(o.r+r.r)*.8)?.n||null,a&&this.inm<=0?(this.vida--,this.inm=1.1,this.racha=0,r.pego=a,this.ev.push({t:"pega",o:r,g:a})):a||(this.bien++,this.racha++,this.ev.push({t:"libra",o:r}))}return this.l=this.l.filter(r=>r.pego?!1:r.t<1.35),this.vida>0}};var bn=(i=0,t=0,e=0)=>new L(i,t,e),_i=-25,ho=bn(0,0,1),B1=bn(1,0,0),F1={arm_stretch:1,c_arm_twist_offset:1,forearm_stretch:2,forearm_twist:2,hand:2},Jr=(i,t,e)=>new Bt().makeTranslation(i.x,i.y,i.z).multiply(new Bt().makeRotationAxis(t,e)).multiply(new Bt().makeTranslation(-i.x,-i.y,-i.z)),nh=i=>Math.atan2(Math.sin(i),Math.cos(i));function z1(i,t,e){let n=i.base||=i.sk.boneInverses.map(f=>f.clone().invert()),s=i.nom||=i.nombres(),r=bn(0,.8,0),a=Jr(r,ho,t.inc),o=bn(0,1.62,0),l=[],c=f=>{let d=f==="l"?1:-1,u=f==="l"?0:1,m=bn(.4*d,1.42,0),x=bn(.7*d,1.357,0),g=Math.atan2(-.065,d),p=t.br[u][0],M=t.br[u][1],y=e[f]||={a:d>0?-1.25:-Math.PI+1.25,f:d>0?-1.15:-Math.PI+1.15},_=p===null?d>0?-1.25:-Math.PI+1.25:Math.atan2(Math.sin(p),-Math.cos(p)),T=M===null?_:Math.atan2(Math.sin(M),-Math.cos(M));y.a+=nh(_-y.a)*e.k,y.f+=nh(T-y.f)*e.k;let A=a.clone().multiply(Jr(m,ho,nh(y.a-g-t.inc)));return[A,A.clone().multiply(Jr(x,ho,nh(y.f-y.a)))]},h={l:c("l"),r:c("r")};for(let f in s){let d=s[f],[u,m]=f.split("."),x=F1[u],g;if(x&&(m==="l"||m==="r"))g=h[m][x-1];else if(/^(thigh|leg|foot|toes)/.test(f)){let p=m==="l"?1:-1;g=Jr(bn(.28*p,.66,0),ho,p*(.1+.42*t.ag)+(e.paso||0)*.22*p).multiply(Jr(bn(.28*p,.66,0),B1,(e.anda||0)*p*.5))}else f==="c_head.x"?g=a.clone().multiply(Jr(o,ho,t.cab)):f==="c_root_master.x"?g=new Bt:g=a;l.push([d,g])}for(let[f,d]of l){let u=i.h[f];new Bt().multiplyMatrices(d,n[f]).decompose(u.position,u.quaternion,u.scale)}}var ih=class{constructor(){let t=this.cv=document.createElement("canvas");t.className="pi3";let e=this.r=new mi({canvas:t,antialias:!0});e.toneMapping=qn,e.shadowMap.enabled=!0,e.shadowMap.type=fi;let n=this.s=new Cn;n.background=new Lt("#ffcf8f"),n.fog=new Cs("#ffcf8f",30,58),this.cam=new Ne(46,16/9,.2,90),n.environment=new jn(e).fromScene(new gi,.04).texture,n.environmentIntensity=.5,n.add(new si("#ffffff","#e0a070",1.35));let s=new Wn("#fff3df",2);s.position.set(-6,14,9),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.04,Object.assign(s.shadow.camera,{left:-11,right:11,top:12,bottom:-16,near:1,far:50}),s.target.position.set(0,0,-5),n.add(s,s.target);let r=this.mat=(m,x={})=>new ne({color:m,roughness:.7,...x}),a=(m,x,g,p,M,y,_,T=.12)=>{let A=new ut(new as(p,M,y,3,T),typeof _=="string"?r(_):_);return A.position.set(m,x,g),A.castShadow=A.receiveShadow=!0,n.add(A),A},o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d");l.fillStyle="#fff6e6",l.fillRect(0,0,128,128),l.fillStyle="#ff9db8",l.fillRect(0,0,64,64),l.fillRect(64,64,64,64);let c=new Gn(o);c.colorSpace=Pe,c.wrapS=c.wrapT=Mr,c.repeat.set(12,14),c.anisotropy=8;let h=new ut(new Le(42,50),r("#ffffff",{map:c,roughness:.55}));h.rotation.x=-Math.PI/2,h.position.z=-10,h.receiveShadow=!0,n.add(h);let f=new ut(new Le(60,24),r("#5fc9c0"));f.position.set(0,12,_i-6),f.receiveShadow=!0,n.add(f);for(let m of[-1,1]){let x=new ut(new Le(50,24),r("#7ad6cd"));x.position.set(m*17,12,-8),x.rotation.y=-m*Math.PI/2,n.add(x),a(m*13.6,1.5,-12,3.4,3,30,"#fff3dd"),a(m*13.5,3.12,-12,3.9,.3,30.4,"#c98a52");for(let g=0;g<7;g++){a(m*11.85,1.5,0-g*4,.1,2.2,3.3,"#ff7a9a",.05);let p=1-g*4.1,M=g%3;if(M===0){let y=new ut(new Ie(.75,.6,1.1,28),r(["#ff5b7f","#3f9bf0","#ffc02e"][g%3]));y.position.set(m*13.4,3.85,p),y.castShadow=!0,n.add(y)}else if(M===1){let y=this.pastel(1.7);y.position.set(m*13.3,3.6,p),n.add(y)}else a(m*13.5,4.1,p,1.3,1.7,1.3,"#ff9f3f",.2)}}a(0,1.3,_i+1.9,23,2.6,1.6,"#ff6f91"),a(0,2.72,_i+1.9,23.6,.3,2.1,"#fff6e6");for(let m=0;m<9;m++){let x=new ut(new Li(.62,1.3,4),r(["#ffc928","#ffffff","#25c6c0"][m%3]));x.rotation.x=Math.PI,x.position.set(-12+m*3,11.2-Math.sin(m/8*Math.PI)*1.2,_i-4),n.add(x)}let d=m=>{a(m,9.4,_i-5.9,6.4,5.2,.3,"#ffffff",.1);let x=new ut(new Le(5.6,4.4),new Oe({color:"#bfeaff"}));x.position.set(m,9.4,_i-5.7),n.add(x),a(m,9.4,_i-5.6,.2,4.4,.1,"#ffffff",.03),a(m,9.4,_i-5.6,5.6,.2,.1,"#ffffff",.03)};d(-9),d(9),this.g=new se,n.add(this.g),this.ob=new Map,this.par=[],this.su={},this.t=0,this.sac=0;let u=m=>{requestAnimationFrame(u);let x=Math.min(.4,(m-(this.a||m))/1e3);this.a=m,t.isConnected&&this.paso(x)};requestAnimationFrame(u)}pastel(t=1){let e=new se,n=this.mp||={b:this.mat("#d9964a"),c:this.mat("#fffaf0",{roughness:.45}),r:this.mat("#e8203f",{roughness:.25})},s=this.gp||={b:new Ie(.5,.36,.24,26),c:new ye(.2,16,12),r:new ye(.11,14,10),t:new ye(.46,24,12,0,6.3,0,1.6)},r=(a,o,l,c,h)=>{let f=new ut(a,o);return f.position.set(l,c,h),f.castShadow=!0,e.add(f),f};r(s.b,n.b,0,0,0),r(s.t,n.c,0,.1,0).scale.y=.55;for(let a=0;a<7;a++)r(s.c,n.c,Math.cos(a*.9)*.34,.2,Math.sin(a*.9)*.34);return r(s.c,n.c,0,.36,0),r(s.r,n.r,0,.58,0),e.scale.setScalar(t),e}cosa(t){if(t==="pastel")return this.pastel(1.05);let e=new se,n=(s,r,a=0)=>{let o=new ut(s,r);return o.position.y=a,o.castShadow=!0,e.add(o),o};if(t==="tomate"){n(new ye(.34,22,16),this.mat("#ee2b2b",{roughness:.25})).scale.y=.86;let s=n(new Li(.17,.14,5),this.mat("#2f9a3f"),.3);s.rotation.x=Math.PI}else if(t==="pelota"){n(new ye(.43,26,18),this.mat("#25b8ff",{roughness:.35}));for(let s of[0,1.05,2.1]){let r=n(new Pn(.432,.035,8,40),this.mat("#ffffff"));r.rotation.y=s}}else if(t==="sandia"){n(new ye(.62,26,18),this.mat("#2f9a3f",{roughness:.4}));for(let s=0;s<5;s++){let r=n(new Pn(.6,.06,8,36),this.mat("#176b2b",{roughness:.4}));r.rotation.y=s*.63}}else{let s=n(new Ie(.33,.33,9.6,26),this.mat("#e0a662"));s.rotation.z=Math.PI/2;for(let r of[-1,1]){let a=n(new Ie(.17,.17,1.3,18),this.mat("#b5462f"));a.rotation.z=Math.PI/2,a.position.x=r*5.3}}return e}arma(t,e){this.yo?.fin();for(let s of this.riv||[])s.m.fin();for(let s of this.ob.values())s.g.removeFromParent();this.ob.clear();for(let s of this.par)s.o.removeFromParent();this.par=[],this.g.clear(),this.su={},this.out=0,this.sac=0;let n=this.yo=new Un(t.p,ae(t.c),"10",{w:t.w});n.nombres=()=>n.huesos,this.piv=new se,this.piv.add(n.g),n.g.rotation.y=Math.PI,this.g.add(this.piv),this.man=[],this.riv=e.map((s,r)=>{let a=e.length,o=new Un(s.p,ae(s.c),"10",{w:s.w});return o.clip("idle",{desde:r*.6}),o.g.scale.setScalar(1.4),o.g.position.set((r-(a-1)/2)*Math.min(4.4,19/a),1.75,_i-.2),this.g.add(o.g),{id:s.id,m:o,t:0}}),this.cam.position.set(0,4.3,8.6),this.mi=bn(0,2.2,-8)}lanza(t){let e=this.riv,n=e.find(l=>l.id===t.de)||e.reduce((l,c)=>Math.abs(c.m.g.position.x-t.x*2.4)+c.t*6<Math.abs(l.m.g.position.x-t.x*2.4)+l.t*6?c:l,e[0]),s=t.k==="alto"||t.k==="bajo",r=this.cosa(t.k);n&&(n.t=1,n.m.clip("kick",{fade:.08,vel:1.4})),this.g.add(r);let a=s?"#ff2f92":t.de?"#8a5cf0":"#ff2222",o=new ut(s?new Le(9.6,.8):new Ui(.86,1,40),new Oe({color:a,transparent:!0,opacity:0,depthTest:!1,side:2}));o.position.set(t.x,t.y,0),o.renderOrder=5,this.g.add(o),this.ob.set(t.id,{o:t,g:r,an:o,x0:s?0:n?n.m.g.position.x:0,y0:5})}revienta(t,e,n,s){let r={pastel:["#fffaf0","#fff0d8","#e8203f"],tomate:["#ee2b2b","#ff6a4a"],pelota:["#25b8ff","#ffffff"],sandia:["#ff4b5c","#2f9a3f","#ff8a8a"]}[t]||["#e0a662","#ffffff"];for(let a=0;a<26;a++){let o=new ut(this.gb||=new ye(.13,10,8),new ne({color:r[a%r.length],roughness:.4})),l=Math.random()*6.28,c=2+Math.random()*4;o.position.set(e,n,s),this.g.add(o),this.par.push({o,v:bn(Math.cos(l)*c,1.5+Math.sin(l)*c,1+Math.random()*3),t:0})}}pega(t,e){let n=this.c||{x:0};if(this.revienta(t.k,e==="pies"?n.x:(t.x+n.x)/2,t.y,-.5),this.sac=.5,t.k==="alto"||t.k==="bajo")return;let s=this.yo,r=e==="cabeza",a=s.huesos[r?"c_head.x":"spine_02.x"],o=new se,l={pastel:"#fffaf0",tomate:"#e5262b",pelota:"#fffaf0",sandia:"#ff4b5c"}[t.k];for(let c=0;c<7;c++){let h=new ut(this.gb||=new ye(.13,10,8),this.mat(l,{roughness:.4})),f=c*1.1+this.man.length,d=c?.16+Math.random()*.2:0,u=(Math.random()-.5)*.1+Math.cos(f)*d+(this.man.length%3-1)*.32,m=Math.sin(f)*d+(r?2.42-this.man.length%2*.3:1.3),x=r?.8:.5;h.position.set(u,m,Math.sqrt(Math.max(.05,x*x-u*u*(r?.9:.5)-(r?(m-2.25)**2*.9:0)))),h.scale.set(1.5+Math.random(),1.3+Math.random(),.8),o.add(h)}o.matrixAutoUpdate=!1,o.matrix.copy(s.sk.boneInverses[a]),s.h[a].add(o),this.man.push(o)}tam(){let t=this.cv.clientWidth,e=this.cv.clientHeight,n=Math.min(devicePixelRatio||1,1.5),s=t+"x"+e;!t||!e||this.lis===s||(this.lis=s,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t/e<1.6?52:46,this.cam.updateProjectionMatrix())}paso(t){if(this.tam(),this.t+=t,this.tic?.(t),!this.yo)return;let e=this.c;if(e){let l=this.sv||={x:0},c=(e.x-l.x)/Math.max(t,.008);l.x=e.x,this.ve=(this.ve||0)+(c-(this.ve||0))*Math.min(1,t*8),this.su.k=Math.min(1,t*20),this.su.anda=Math.sin(this.t*13)*Math.min(1,Math.abs(this.ve)/5),z1(this.yo,e,this.su),this.piv.position.set(e.x,e.sa,0);let h=1-.42*e.ag;this.piv.scale.set(1+.12*e.ag,h,1+.12*e.ag),this.out&&(this.out=Math.min(1,this.out+t*1.6),this.yo.g.rotation.y=Math.PI*(1-this.out)),this.yo.sk.boneTexture&&(this.yo.sk.boneTexture.needsUpdate=!0)}for(let l of this.riv)l.t>0&&(l.t-=t*1.5,l.t<=0&&l.m.clip("idle",{fade:.2})),l.m.paso(t);for(let[l,c]of this.ob){let h=c.o,f=h.t,d=h.k==="alto"||h.k==="bajo",u=(_i+1.5)*(1-f)*(f>1?.9:1);c.g.position.set(c.x0+(h.x-c.x0)*Math.min(1,f)+(f>1&&!d?(h.x-c.x0)*(f-1):0),d?c.y0+(h.y-c.y0)*Math.min(1,f*2.2):c.y0+(h.y-c.y0)*f+Math.sin(Math.min(1,f)*Math.PI)*2.1,u),d?c.g.rotation.x+=t*9:(c.g.rotation.x+=t*5,c.g.rotation.z+=t*3);let m=c.an.material;m.opacity=f>1?0:Math.min(d?.42:.95,Math.max(0,(f-.25)*1.8)),d?c.an.scale.y=1+.12*Math.sin(this.t*16):c.an.scale.setScalar(h.r*(1+(1-Math.min(1,f))*2.6)),(h.pego||f>=1.33||!this.vive?.(l))&&(c.g.removeFromParent(),c.an.removeFromParent(),m.dispose(),this.ob.delete(l))}this.par=this.par.filter(l=>(l.t+=t,l.v.y-=11*t,l.o.position.addScaledVector(l.v,t),l.o.scale.setScalar(Math.max(.01,1.3-l.t/.8)),l.t>1?(l.o.material.dispose(),l.o.removeFromParent(),!1):!0)),this.sac>0&&(this.sac-=t);let n=this.sac>0?this.sac*.5:0,s=e?e.x*.35*(1-(this.out||0))+(this.out?e.x*this.out:0):0,r=this.out?bn(s,2.5,6.4):bn(s,4.3,8.6),a=this.out?bn(s,1.75,0):bn(s*.6,2.1,-8);this.cam.position.lerp(r,Math.min(1,t*5)),this.mi.lerp(a,Math.min(1,t*5));let o=this.cam.position.clone();this.cam.position.x+=(Math.random()-.5)*n,this.cam.position.y+=(Math.random()-.5)*n,this.cam.lookAt(this.mi),this.r.render(this.s,this.cam),this.cam.position.copy(o)}};var wg=(i,t)=>i+Math.random()*(t-i),H1=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},Tg=(i,t)=>{let e=H1(i);if(e.length<=2)return e.map(s=>[s]);e.length%2&&e.push(t);let n=[];for(let s=0;s<e.length;s+=2)n.push([e[s],e[s+1]]);return n},sh=class{constructor(t){this.eq=t.map(e=>({m:e,inf:0,n:0,pum:0,chi:0,esp:0,ev:null,k:0})),this.eq.forEach(e=>this.nuevo(e))}nuevo(t){t.l=0,t.quieto=0,t.min=wg(50,72),t.max=Math.min(99,t.min+wg(19,27))}de(t){return this.eq.find(e=>e.m.includes(t))}infla(t){return t.m[t.inf%t.m.length]}amarra(t){return t.m[(t.inf+1)%t.m.length]}toca(t,e){let n=this.de(t);return!n||this.infla(n)!==t||n.esp>0||!(e>0)?null:(n.quieto=0,n.l+=Math.min(e,12)*2.5,n.l>n.max?(n.pum++,this.sale(n,"pum")):null)}ata(t){let e=this.de(t);return!e||this.amarra(e)!==t||e.esp>0||e.l<10?null:e.l<e.min?(e.chi++,this.sale(e,"chico")):(e.n++,this.sale(e,"bien"))}sale(t,e){return t.ev={t:e,l:Math.min(t.l,100),k:++t.k},t.esp=e==="bien"?.55:.9,this.nuevo(t),t.ev}paso(t){for(let e of this.eq){if(e.esp>0){e.esp-=t;continue}e.quieto+=t,e.quieto>.45&&(e.l=Math.max(0,e.l-7*t))}}cambia(){for(let t of this.eq)t.m.length>1&&t.inf++}orden(){return[...this.eq].sort((t,e)=>e.n-t.n)}gana(){let t=this.orden();return t.length<2||t[0].n>t[1].n?t[0]:null}};var Kr=8,k1=8e3,V1=25e3,G1="bot",Ag=["bot","bot2","bot3","bot4","bot5","bot6","bot7"],W1=["conejo","panda","pato","tigre"],ct=()=>Date.now(),Wt=+(new URLSearchParams(location.search).get("ritmo")||1),q1=(i,t)=>{try{sessionStorage.setItem(i,JSON.stringify(t))}catch{}},$1=i=>{try{return JSON.parse(sessionStorage.getItem(i))}catch{return null}},v={cod:"",f:"sala",jug:{},orden:[],cfg:{...vh},modo:"penales",m:null,T:null,cola:[],listos:{},sel:{},tn:"",lim:0,ack:{},u:null,g:null,pron:{},run:0,orden2:null,instr:!1,camp:null,F:null,sac:[]},gn=null,tt=null,O=new Vc,Tf=null,Ug=!1,fo=!1,zi=!1,me=null;var Ng=0,Af="",H=i=>v.jug[i],vn=()=>v.orden.filter(i=>H(i)&&!H(i).fuera),Ze=i=>i.bot||ct()-i.visto<k1,ls=()=>(v.gano&&H(v.gano)&&!H(v.gano).fuera&&!H(v.gano).bot&&Ze(H(v.gano))?v.gano:null)||vn().find(i=>Ze(H(i)))||vn()[0],oh=i=>v.m&&(v.m.a===i?"a":v.m.b===i?"b":null),ah=i=>i==="a"?"b":"a";function X1(){let i=v.m;return{v:1,f:v.f,q:Math.max(0,v.lim-ct()),seg:v.cfg.seg,tn:v.tn,js:vn().concat(Object.keys(v.jug).filter(t=>H(t).bot)).map(t=>{let e=H(t);return{i:t,n:e.n,p:e.p,c:e.c,w:e.w||0,o:Ze(e)?1:0}}),h:ls(),ack:v.ack,modo:v.modo,cfg:v.cfg,m:i&&{a:i.a,b:i.b,t:i.turno,ga:$i(i,"a"),gb:$i(i,"b"),ti:i.tiros,k:i.r.a.length+i.r.b.length},ls:Object.keys(v.listos),sel:Object.keys(v.sel),u:v.u,g:v.g,cola:v.cola,T:v.T&&{r:v.T.rondas.map(t=>t.map(e=>[e.a,e.b,e.g])),n:v.nr},instr:v.instr,camp:v.camp,pr:Object.keys(v.pron),F:v.F&&ob(v.F),mj:v.mj?1:0,R:v.R&&{t:v.R.t,k:v.R.k,id:v.R.id,pts:v.R.pts,g:v.R.g,x:v.R.x?1:0,op:v.R.op,ver:v.R.ver??0,d:v.R.d,q:v.f==="tabla"?Object.fromEntries(Object.keys(v.R.pts).map(t=>[t,oo(v.R,t)])):{}},sac:v.sac}}var bf=0,Bn=()=>{bf||(bf=setTimeout(()=>{bf=0,Ng=ct(),Tf?.enviar(X1())},100))};function ot(){Bn(),Zr(),j1()}function j1(){q1("jgt",{cod:v.cod,jug:v.jug,orden:v.orden,cfg:v.cfg,T:v.T,modo:v.modo,instr:v.instr})}function Y1(i){if(!i||typeof i.id!="string"||i.id.length>40||/^bot\d?$/.test(i.id))return;if(i.t==="v"){Bn();return}if(i.t==="h")return J1(i);let t=H(i.id);if(!(!t||t.fuera)){if(t.visto=ct(),i.t==="r")return Q1(t,i.e);if(i.t==="x"){if(v.f==="laber")return Rb(i);if(v.f==="dibuja"){let e=v.F;e.P&&i.id===e.P.dib&&i.k===e.P.r&&["dibuja","lista"].includes(e.et)&&qf(e.tr,i);return}if(v.f==="globo"){if(v.F.et==="juega"&&v.F.js.includes(i.id)&&i.g>0&&i.k===v.F.jk){let e=v.F,n=e.tap[i.id]||0;i.g>n&&(e.tap[i.id]=i.g,Jg(i.id,i.g-n))}return}if(v.f==="casa"&&v.F.k&&i.k===v.F.k&&i.id===v.F.tu&&i.s&&typeof i.s=="object"){v.F.buf.push([ct(),i.s]),v.F.buf.length>6&&v.F.buf.shift(),v.F.ini=1;return}v.f==="garra"&&gn&&v.F.js.includes(i.id)&&i.x>=0&&i.x<=1&&gn.mueve(v.F.js.indexOf(i.id),+i.x);return}if(i.t==="a"){if(!(i.n>(v.ack[i.id]||0))){Bn();return}v.ack[i.id]=i.n,Z1(t,i.k,i.v),Bn()}}}function J1(i){let t=H(i.id),e=hd(i.n)||"Jugador",n=Js.some(c=>c.id===i.p)?i.p:"leon",s=ds.some(c=>c.id===i.c)?i.c:null,r=new Set(vn().filter(c=>c!==i.id).map(c=>H(c).c));for(let c in v.jug)H(c).bot&&r.add(H(c).c);if(i.vuelve&&(v.sac=v.sac.filter(c=>c!==i.id)),t?.fuera&&!i.vuelve||v.sac.includes(i.id)){Bn();return}if(!t||t.fuera){if(vn().length>=Kr){Bn();return}let c=!t;return t=v.jug[i.id]={id:i.id,n:e,p:n,c:s&&!r.has(s)?s:ds.find(h=>!r.has(h.id)).id,visto:ct()},(i.n0>0||c)&&(v.ack[i.id]=i.n0||0),v.orden=v.orden.filter(h=>h!==i.id).concat(i.id),v.f!=="sala"&&v.modo==="penales"&&v.cola.push(i.id),O.entra(),v.f==="sala"&&tt&&(tt.humor=.7),ot()}let a=Ze(t);t.visto=ct();let o=!a;(v.ack[i.id]||0)>(i.n0||0)+1e3&&(v.ack[i.id]=i.n0),!(v.f!=="sala"&&(oh(i.id)||v.T||v.F))&&(t.n!==e||t.p!==n||s&&s!==t.c&&!r.has(s))&&(t.n=e,t.p=n,s&&!r.has(s)&&(t.c=s),o=!0),o&&ot()}function Z1(i,t,e){let n=i.id===ls(),s=oh(i.id);if(t==="zona"&&v.f==="turno"&&s&&e?.tn===v.tn&&!v.sel[s]&&e.z>=0&&e.z<6)v.sel[s]={z:e.z|0},O.listo(),ot();else if(t==="listo"&&v.f==="versus"&&s)v.listos[s]=1,O.listo(),ot();else if(t==="listo"&&v.f==="intro"&&v.F.js.includes(i.id))v.listos[i.id]=1,O.listo(),ot();else if(t==="baja"&&v.f==="garra"&&gn&&v.F.js.includes(i.id)){let r=v.F.js.indexOf(i.id);e?.x>=0&&e.x<=1&&gn.mueve(r,+e.x),gn.baja(r)&&O.boton(),Bn()}else if(t==="tira"&&v.f==="campana"&&v.F.et==="juega"&&e?.n===v.F.M.n&&v.F.M.turno===i.id)v.F.tirar=i.id;else if(t==="campana"&&v.f==="campana"&&v.F.et==="juega"&&v.F.M.vivos.includes(i.id))v.F.tq[i.id]??={n:+e?.n||0,ms:Math.max(120,Math.min(6e4,+e?.ms||6e4))};else if(t==="toca"&&v.f==="pista"&&e?.n===v.F.n&&v.F.et==="juega"&&v.F.si.includes(e.a)&&v.F.js.includes(i.id))v.F.tq[i.id]??={a:e.a,ms:Math.max(150,Math.min(6e4,+e.ms||6e4))};else if(t==="mal"&&v.f==="pista"&&e?.n===v.F.n)v.F.mal[i.id]=(v.F.mal[i.id]||0)+1,O.tono([[190,.16,0,120]],"square",.08),ot();else if(t==="bots"&&v.f==="sala"&&i.id===ls())zg(e);else if(t==="abre"&&v.f==="sala"&&i.id===ls())v.mj=e?1:0,O.boton(),ot();else if(t==="cuantos"&&v.f==="cuantos"&&i.id===ls())$g(+e);else if(t==="seguir"&&v.f==="tabla")i.id===ls()&&(me="seguir");else if(t==="tira2"&&v.f==="esquiva")Bb(i.id,e);else if(t==="quien"&&v.f==="esquiva"&&v.F.et==="quien"&&v.F.falt.includes(e))v.F.quien=e;else if(t==="robo"&&v.f==="tabla"&&v.R&&H(e)){let r=v.R;gf(r,i.id,e)&&(r.cola.push({a:i.id,b:e}),ot())}else if(t==="gal"&&v.F?.modo==="galleta"&&v.F.C&&e)gb(i.id,e);else if(t==="dib"&&v.f==="dibuja"&&v.F.P&&i.id===v.F.P.dib&&e?.k===v.F.P.r&&Array.isArray(e.t)&&["dibuja","adivina"].includes(v.F.et))v.F.tr=e.t.slice(0,200);else if(t==="adi"&&v.f==="dibuja"&&e?.r===v.F.P?.r&&["dibuja","adivina"].includes(v.F.et))v.F.P.prueba(i.id,String(e.t||"").slice(0,40))==="no"&&(v.F.nop[i.id]=(v.F.nop[i.id]||0)+1,O.tono([[240,.09,0,200]],"triangle",.14)),ot();else if(t==="glo"&&v.f==="globo"&&v.F.et==="juega"&&e?.jk===v.F.jk)If(v.F.G.ata(i.id));else if(t==="esc"&&v.F?.modo==="escon"&&v.F.X&&e?.n===v.F.X.r){let r=v.F.X;v.F.et==="esconde"&&r.esconde(i.id,e.l)?(O.listo(),ot()):v.F.et==="busca"&&i.id===r.busca&&!v.F.pide&&e.k===r.abiertos.length&&r.libres().includes(e.l)&&(v.F.pide=e.l)}else t==="cas"&&v.F?.modo==="casa"&&v.F.C&&e?eS(i.id,e):t==="pron"&&v.f==="turno"&&!s&&e?.tn===v.tn?(v.pron[i.id]=e.g?1:0,ot()):t==="salir"?(v.sac.push(i.id),Rf(i.id)):t==="fin"&&["rev","sig","menu"].includes(e)&&(n||s)&&(v.f==="fin"||v.f==="campeon"||v.f==="podio"||v.f==="final"||v.f==="rey")&&!(v.R&&v.f!=="rey")?me=e:n&&t==="seguir"&&v.f==="llave"?me="seguir":n&&t==="jugar"?Fg(e):n&&t==="menu"?Ve():n&&t==="sacar"&&H(e)?(v.sac.push(e),Rf(e)):n&&t==="cfg"&&e&&sd(e.k,e.v)&&Og(e.k,e.v)}function Rf(i){let t=H(i);t&&(t.fuera=!0,v.cola=v.cola.filter(e=>e!==i),v.f==="sala"&&(delete v.jug[i],v.orden=v.orden.filter(e=>e!==i)),ot())}function Og(i,t){v.cfg[i]=t,(i==="mus"||i==="efe")&&(O.vol(v.cfg.mus/10,v.cfg.efe/10),i==="efe"&&O.boton()),i==="cal"&&(tt?.calidad(t==="auto"?"alta":t),tt?.mediaFps()),ot()}var K1=["alegre","enojado","triste","guino"];function Q1(i,t){if(!K1.includes(t)||ct()-(i.ur||0)<350)return;i.ur=ct();let e=document.createElement("div");e.className="burbuja",e.style.left=6+Math.random()*84+"%",e.innerHTML=`<img src="${Ge(i,t)}" alt=""><b style="--c:${ae(i.c).c[0]}">${Rt(i.n)}</b>`,gt("#burbujas").append(e),setTimeout(()=>e.remove(),3200),O.tono([[300+Math.random()*200,.08,0,620]],"triangle",.16),tt&&(tt.humor=Math.max(tt.humor,.5))}var po=class extends Error{},dt=(i,t)=>te(()=>!1,i,t);function te(i,t,e){let n=ct()+t*Wt;return new Promise((s,r)=>{let a=setInterval(()=>{v.run!==e?(clearInterval(a),r(new po)):i()?(clearInterval(a),s(!0)):ct()>=n&&(clearInterval(a),s(!1))},40)})}var tb=i=>{if(v.run!==i)throw new po};function Ve(){v.run++,Bg()}function Bg(){v.f="sala",v.m=v.T=v.u=v.g=v.camp=v.F=v.R=null,v.mj=0,Pf(),v.cola=[],v.listos={},v.sel={},v.lim=0,ch();for(let i of v.orden)H(i)?.fuera&&delete v.jug[i];v.orden=v.orden.filter(i=>H(i)),zi=!1,tt?.quitar(),tt?.limpiarConfeti(),tt&&(tt.b.visible=!1,tt.letrero("Jueguitos"),tt.camara([0,4.2,15],[0,4.4,0],1.2,46)),O.musica("menu"),O.gente(.25),ot()}async function Fg(i){if(v.f!=="sala"||!tt)return;let t=vn().filter(n=>Ze(H(n)));if(!t.length||!["torneo","penales","garra","pista","campana","casa","escon","globo","esquiva","dibuja","galleta","laber","rey"].includes(i))return;let e=++v.run;v.modo=i,O.boton(),zi=!1;try{i==="torneo"?await ib(t,e):i==="penales"?await nb(t,e):i==="rey"?await Db(t,e):i==="casa"?await Kg(t,e):i==="galleta"?await Wg(t,e):await Gg(i,t,e)}catch(n){n instanceof po||(console.error(n),v.run===e&&Ve())}}var ch=()=>{for(let i in v.jug)H(i).bot&&delete v.jug[i]},zg=i=>{v.cfg.bots=Math.max(-1,Math.min(7,Math.round(+i)||0)),O.boton(),ot()},En=i=>!!H(i)?.bot,js=i=>i.filter(t=>!En(t));function hh(i){for(let t of Ag.slice(0,i)){if(H(t))continue;let e=Object.values(v.jug).filter(l=>!l.fuera),n=(l,c)=>l.filter(h=>!e.some(f=>f[c]===h.id)),s=n(Js.filter(l=>W1.includes(l.id)),"p"),r=s.length?s:n(Js,"p"),a=n(ds,"c"),o=ys(r.length?r:Js)[0];v.jug[t]={id:t,bot:!0,n:e.some(l=>l.n===o.n)?o.n+" 2":o.n,p:o.id,c:ys(a.length?a:ds)[0].id}}return Ag.slice(0,i)}function eb(i,t){let e=v.cfg.bots??-1,n={casa:i<4?5-i:0,galleta:5-i,torneo:4-i,rey:i<2?3:0,escon:i<2?3:0,laber:i<2?3:0}[t]??2-i,s={casa:4,galleta:4,torneo:3}[t]||2;return Math.max(0,Math.min(Kr-i,e<0?t==="torneo"&&i>2?0:n:Math.max(e,s-i)))}function uh(i,t){return v.R?i:(i=js(i),ch(),i.concat(hh(eb(i.length,t))))}function Hg(i,t){let e=js(i),n=i.length-e.length,s=v.R?hh(Math.max(n,Math.min(Kr-e.length,t==="casa"?e.length<4?5-e.length:0:5-e.length))):uh(e,t).filter(En);return[e,Object.fromEntries(s.map(r=>[r,{n:H(r).n,im:Ge(H(r),"neutral")}]))]}var Rg=()=>hh(1)[0];async function nb(i,t){v.cola=i.slice(2);let e=i[0],n=i[1]||Rg();for(;;){let s=await Vg(e,n,t),r=s==="a"?e:n,a=s==="a"?n:e;!H(a)?.fuera&&!H(a)?.bot&&v.cola.push(a),v.cola=v.cola.filter(h=>H(h)&&!H(h).fuera&&h!==r),await kg(r,a,t),me=null;let o=v.cola.some(h=>h!==a);v.haySig=o,v.lim=o?ct()+25e3*Wt:0,ot(),await te(()=>me,o?25e3:6e8,t);let l=me||"sig";if(O.boton(),l==="menu")return Ve();if(l==="rev"&&!H(r)?.fuera&&!H(a)?.fuera){v.cola=v.cola.filter(h=>h!==a),[e,n]=[n,e];continue}let c=()=>{for(;v.cola.length;){let h=v.cola.shift();if(H(h)&&!H(h).fuera&&Ze(H(h)))return h}return null};if(e=H(r)&&!H(r).fuera&&!H(r).bot?r:c(),!e)return Ve();n=c()||Rg(),n!==G1&&ch()}}async function ib(i,t){for(;;){i=uh(i,"torneo");let e=v.T=dp(i);v.camp=null;let n;for(;n=Lo(e);){if(H(n.a).bot&&H(n.b).bot){let l=Math.random()<.5?n.a:n.b;Io(e,n.r,n.k,l),v.camp=l;continue}v.m=null,v.prox=n,v.nr=Vh(e,n.r),v.f="llave",me=null,v.lim=ct()+9e3*Wt,tt.quitar(),tt.b.visible=!1,tt.camara([0,4.2,15],[0,4.4,0],1,46),O.musica("menu"),ot(),await te(()=>me,9e3,t);let a=await Vg(n.a,n.b,t),o=a==="a"?n.a:n.b;if(Io(e,n.r,n.k,o),Lo(e)){if(await kg(o,a==="a"?n.b:n.a,t),v.lim=ct()+6e3*Wt,me=null,ot(),await te(()=>me,6e3,t),me==="menu")return Ve()}else v.camp=o}go([v.camp]),v.f="campeon",v.g=v.camp,v.lim=0;let s=H(v.camp);tt.letrero("Campe\xF3n"),tt.vitrina([s],0),tt.actores[0].g.position.set(-.9,0,5),tt.trofeo(1.25,5.1),tt.camara([-1.8,1.4,11.5],[.1,1.9,5],0,38),tt.camara([1.6,2.4,11],[.1,1.9,5],9,38),tt.humor=1,O.fanfarria(),O.toca("gol",.9),O.gente(.6),O.musica("menu"),ot(),me=null;let r=setInterval(()=>{if(v.run!==t||v.f!=="campeon")return clearInterval(r);tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...ae(s.c).c,"#ffc928","#ffffff"]),tt.humor=1},3600);if(tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...ae(s.c).c,"#ffc928","#ffffff"]),await te(()=>me,6e8,t),clearInterval(r),O.boton(),me!=="rev"||(i=vn().filter(a=>Ze(H(a))),!i.length))return Ve()}}var Sf=0;function go(i){let t=[...new Set(i)].map(H).filter(s=>s&&!s.bot&&!s.fuera);t.length&&(v.gano=ys(t)[0].id);for(let s of t)s.w=(s.w||0)+1;let e=t.filter(s=>s.w<=6);if(!e.length)return;let n=gt("#pre");n||(n=document.createElement("div"),n.id="pre",document.body.append(n)),clearTimeout(Sf),Sf=setTimeout(()=>{n.innerHTML=e.map(s=>`<div><img src="${Ge(s,"alegre")}" alt=""><p><b>${Rt(s.n)}</b> se gan\xF3 ${od[s.w]}</p></div>`).join(""),Sf=setTimeout(()=>{n.innerHTML=""},5500)},1300)}async function kg(i,t,e){v.T||go([i]),v.f="fin",v.g=i,v.lim=0,v.haySig=!1;let n=H(i),s=H(t);tt.letrero(`${ae(n.c).n} gana`),tt.vitrina([n,s],0),tt.actores[0].g.position.set(-1.7,0,5.4),tt.actores[1].g.position.set(1.9,0,4.4),tt.camara([-.6,1.7,13],[0,1.9,4.5],0,36),tt.camara([.5,2,12.4],[0,1.9,4.5],6,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...ae(n.c).c,"#ffc928","#ffffff"]),O.fanfarria(),O.gente(.5),O.musica("menu"),ot(),await dt(1200,e)}var Be=i=>{let t=H(i);return!t||t.fuera||!t.bot&&ct()-t.visto>V1};async function Vg(i,t,e){let n=v.m=fp(i,t,v.cfg.tiros),s=Math.random().toString(36).slice(2,6);Object.assign(v,{f:"versus",listos:{},sel:{},u:null,g:null,pron:{},lim:ct()+15e3*Wt}),H(i).bot&&(v.listos.a=1),H(t).bot&&(v.listos.b=1),tt.letrero([ae(H(i).c).n,ae(H(t).c).n],sb(ae(H(i).c).c),"#25e6d6"),tt.vitrina([H(i),H(t)]),tt.actores[0].g.position.set(-2.5,0,5),tt.actores[1].g.position.set(2.5,0,5),tt.actores[0].g.rotation.y=.35,tt.actores[1].g.rotation.y=-.35,tt.camara([0,1.6,15],[0,1.95,4.5],0,34),tt.camara([0,1.9,13.6],[0,1.95,4.5],2,34),tt.actores.forEach(l=>l.cara("enojado")),O.musica("partido"),O.gente(.4),O.zas(),ot(),await te(()=>v.listos.a&&v.listos.b||Be(i)||Be(t),15e3,e),v.instr=!0,await dt(350,e);let r=()=>Be(i)?"b":Be(t)?"a":null,a=0,o=!1;for(;;){if(r())return v.wo=!0,r();v.wo=!1;let l=n.turno,c=ah(l);fa(n)&&n.r.a.length===n.r.b.length&&!o&&(o=!0,cs("Muerte s\xFAbita","ms"),O.toca("silbato",.5),await dt(1700,e),cs("")),tt.poner(H(n[l]),H(n[c])),a?tt.planoTurno(0):(tt.camara([-7,3.4,16],[0,2,0],0,38),tt.planoTurno(1.6)),tt.limpiarConfeti(),Object.assign(v,{f:"turno",tn:`${s}-${a++}`,sel:{},pron:{},u:null,lim:ct()+v.cfg.seg*1e3*Wt});for(let p of[l,c])H(n[p]).bot&&setTimeout(()=>{v.run===e&&v.f==="turno"&&!v.sel[p]&&(v.sel[p]={z:Math.floor(Math.random()*6)},ot())},(900+Math.random()*1800)*Wt);if(O.toca("silbato",.45),ot(),await te(()=>v.sel.a&&v.sel.b||r(),v.cfg.seg*1e3+1300,e),r())continue;for(let p of"ab")v.sel[p]||={z:Math.floor(Math.random()*6),az:1};let f=v.sel[l].z,d=v.sel[c].z,u=f!==d,m=structuredClone(n),x=!!kh(m,u)||fa(n);v.f="tiro",v.lim=0,ot(),await dt(420,e),await tt.tirar(f,d,{patada:()=>{O.toca("patada",1),O.zas()},contacto:p=>{p?(O.toca("gol",1),O.gente(.9)):(O.toca("patada",.7),O.toca("uy",.9),O.gente(.7)),cs(p?"\xA1Gol!":"\xA1Atajada!",p?"gol":"ata")}},x&&!document.hidden),tb(e);let g=kh(n,u);if(v.f="res",v.u={gol:u?1:0,t:n[l],d:n[c],w:g?n[g]:null},ot(),tt.reaccion(u),await dt(2700,e),cs(""),O.gente(.4),g)return g}}var sb=i=>i.find(t=>[1,3,5].reduce((e,n)=>e+parseInt(t.slice(n,n+2),16),0)<430)||"#ff2f92",rb={garra:"Garra de peluches",pista:"Encuentra el personaje",campana:"Campanazo",casa:"Impostor: Cuida al H\xE1mster",escon:"Escondidas",globo:"Infla el globo",esquiva:"\xA1Esquiva!",dibuja:"Dibuja y adivina",galleta:"El ladr\xF3n de galletas",laber:"Carrera de laberinto"},ab={garra:3,pista:5,campana:0,escon:10,globo:0,esquiva:0,dibuja:6},ob=i=>i.modo==="casa"?tS(i):i.modo==="escon"?jb(i):i.modo==="globo"?Wb(i):i.modo==="dibuja"?_b(i):i.modo==="galleta"?mb(i):i.modo==="laber"?Ab(i):i.modo==="esquiva"?{mo:"esquiva",js:i.js,pts:i.pts,meta:0,et:i.et,tu:i.tu||null,falt:i.falt||[],vida:i.vida,js2:i.js.length,eqg:i.eqg||null,orden:i.orden}:{mo:i.modo,js:i.js,pts:i.pts,meta:i.meta,...i.modo==="campana"?{msg:i.msg,et:i.et,...i.M?{n:i.M.n,tu:i.M.turno,vi:i.M.vivos,mz:Object.fromEntries(i.js.map(t=>[t,i.M.mazo[t].length]))}:{}}:i.modo==="garra"?{lib:i.js.map((t,e)=>gn?.libre(e)?1:0),msg:i.msg}:{n:i.n,et:i.et,ops:i.et==="juega"||i.et==="ya"?i.ops:null,si:i.et==="juega"||i.et==="ya"?i.si:null,gan:i.gan},orden:i.orden},lb={},oi=i=>lb[i]||=new Promise(t=>{let e=new Image;e.onload=e.onerror=()=>t(e),e.src=i}),lh=i=>Promise.all(Object.keys(ph).map(t=>oi(`p/${t}${i?"":"-m"}.webp`)));function Pf(){gn?.fin(),gn=null,tt&&(tt.oculto=!1)}async function Gg(i,t,e){for(;;){i==="esquiva"?t=js(t):t=uh(t,i);let n=v.F={modo:i,js:t.slice(0,Kr),pts:Object.fromEntries(t.map(r=>[r,0])),meta:ab[i],n:0,et:"",msg:{},mal:{},tq:{}};v.listos={};for(let r of n.js)H(r).bot&&(v.listos[r]=1);v.g=null,v.f="intro",v.lim=ct()+15e3*Wt,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,O.musica(i),O.gente(0),O.zas(),ot(),await te(()=>n.js.every(r=>v.listos[r]||!Ze(H(r))||H(r).fuera),15e3,e),await Promise.race([i==="esquiva"||i==="dibuja"||i==="laber"?null:i==="globo"?Promise.all(["g/feria.webp","g/meta.webp",...mo.map(r=>`g/${r[0]}.webp`)].map(oi)):i==="escon"?Promise.all(["m/mapa.webp",...n.js.flatMap(r=>[ms(H(r)),ms(H(r),"t")])].map(oi)):i==="campana"?ub():Promise.all([lh(0),i==="pista"&&lh(1)]),dt(9e3,e)]),await dt(400,e);let s=i==="garra"?await cb(n,e):i==="pista"?await hb(n,e):i==="escon"?await Yb(n,e):i==="globo"?await qb(n,e):i==="esquiva"?await Fb(n,e):i==="dibuja"?await Sb(n,e):i==="laber"?await Cb(n,e):await fb(n,e);if(!s)return v.R?null:Ve();if(await lS(n,s,e),v.R)return await dt(4500,e),n.eqg||[s];if(me=null,await te(()=>me,6e8,e),O.boton(),me!=="rev"||(t=vn().filter(r=>Ze(H(r))),!t.length))return Ve()}}var Jn=i=>i.js.filter(t=>!Be(t)&&!H(t).bot),hs=i=>[...i.js].sort((t,e)=>i.pts[e]-i.pts[t]);async function cb(i,t){let e=null,n=(a,o)=>{i.msg[i.js[a]]={n:(i.msg[i.js[a]]?.n||0)+1,t:o}};gn=new Vf(gt("#c2"),i.js.length,(a,o,l)=>{if(v.run!==t)return;let c=i.js[o];a==="baja"&&O.tono([[520,.5,0,240]],"triangle",.14),a==="cierra"&&O.tono([[240,.05,0],[180,.07,.05]],"square",.1),a==="nada"&&n(o,"nada"),a==="cae"&&(n(o,"cae"),O.tono([[500,.28,0,150]],"triangle",.22)),a==="ajeno"&&(n(o,"ajeno"),O.tono([[200,.14,0],[160,.2,.15]],"square",.1)),a==="punto"&&(i.pts[c]++,i.pre[c].push(l),n(o,"punto"),O.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3),i.pts[c]>=i.meta&&!e&&(e=c)),ot()}),i.pre=Object.fromEntries(i.js.map(a=>[a,[]])),window.JGM2=gn,v.f="garra",v.lim=ct()+18e4*Wt,ot();let s={},r=setInterval(()=>{if(v.run!==t||!gn||v.f!=="garra")return clearInterval(r);i.js.forEach((a,o)=>{if(!En(a)||ct()<(s[a]||=ct()+2500+Math.random()*2500)||!gn.libre(o))return;let l=gn.alcance(o);if(!l.length)return;let c=l[Math.floor(Math.random()*l.length)];gn.garras[o].tx=c.x+(Math.random()+Math.random()-1)*c.r*.8,s[a]=ct()+5200+Math.random()*2500,setTimeout(()=>gn?.baja(o),1100)})},200);if(await te(()=>e||!Jn(i).length,18e4,t),!e){let a=hs(i);i.pts[a[0]]===i.pts[a[1]]&&Jn(i).length&&(v.lim=0,ot(),await te(()=>{let o=hs(i);return e||i.pts[o[0]]!==i.pts[o[1]]||!Jn(i).length},12e4,t))}return await dt(900,t),clearInterval(r),e||hs(i)[0]}async function hb(i,t){let e=[];for(;;){e.length||(e=kf());let n=Hf(e.pop());Object.assign(i,{n:i.n+1,et:"lista",ops:n.ops,si:n.si,txt:n.t,gan:null,mal:{},tq:{}}),v.f="pista",v.lim=0,ot(),O.zas(),await dt(1500,t),i.et="juega",v.lim=ct()+12e3*Wt,O.listo(),ot();for(let r of i.js.filter(En)){let a=i.n,o=3400+Math.random()*6500;setTimeout(()=>{v.run===t&&i.n===a&&i.et==="juega"&&(i.tq[r]??={a:n.si[Math.floor(Math.random()*n.si.length)],ms:o})},o*Wt)}if(await te(()=>Object.keys(i.tq).length||!Jn(i).length,12600,t),Object.keys(i.tq).length&&await dt(350,t),!Jn(i).length)return hs(i)[0];let s=Object.entries(i.tq).sort((r,a)=>r[1].ms-a[1].ms)[0];if(i.et="ya",v.lim=0,i.gan=s?{i:s[0],a:s[1].a}:null,s?(i.pts[s[0]]++,O.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3)):O.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),ot(),await dt(s?2900:3300,t),s&&i.pts[s[0]]>=i.meta)return s[0]}}var ub=()=>Promise.all([...Object.keys(Wc).map(i=>oi(`p/f-${i}.webp`)),oi("p/campana.webp")]);async function fb(i,t){let e=i.M=new Gc(i.js),n=(h,f,d)=>{i.msg[h]={n:(i.msg[h]?.n||0)+1,t:f,v:d}},s=ct()+3e5*Wt,r=()=>{for(let h of i.js)i.pts[h]=e.mazo[h].length};i.et="juega",i.fin=s,i.no5=0,r(),v.f="campana",v.lim=0,ot(),O.toca("silbato",.4),await dt(900,t);let a=ct(),o=-1,l=()=>{if(o===e.n)return;let h=o=e.n;for(let f of e.vivos.filter(En))if(e.turno===f&&setTimeout(()=>{v.run===t&&i.et==="juega"&&e.n===h&&e.turno===f&&(i.tirar=f)},(1100+Math.random()*900)*Wt),e.cinco()?Math.random()<.8:Math.random()<.012){let d=1e3+Math.random()*1900;setTimeout(()=>{v.run===t&&i.et==="juega"&&e.n===h&&(i.tq[f]??={n:h,ms:d})},d*Wt)}};for(;e.vivos.length>1&&ct()<s&&Jn(i).length;){for(let d of[...e.vivos])Be(d)&&(e.saca(d),n(d,"fuera"));if(e.vivos.length<2)break;i.tq={},i.tirar=null,l(),r(),ot();let h=e.turno,f=e.n;if(await te(()=>Object.keys(i.tq).length||i.tirar===h&&ct()-a>750||Be(h),Math.max(60,a+5400*Wt-ct())/Wt,t),Object.keys(i.tq).length){await dt(300,t);let d=Object.entries(i.tq).map(([m,x])=>({i:m,ms:x.ms,f:e.buena(x.n)})).filter(m=>e.vivos.includes(m.i)).sort((m,x)=>m.ms-x.ms),u=d.find(m=>m.f)||d[0];if(!u)continue;if(O.campana(),i.et="ya",i.res={i:u.i,f:u.f,c:e.enMesa(),k:0},u.f){cs(`\xA15 ${Wc[u.f]}!`,"cinco");for(let m of i.js)n(m,m===u.i?"gano":"otro",m===u.i?i.res.c:H(u.i)?.n);ot(),await dt(1500,t),cs(""),i.res={...i.res,k:1},O.zas(),ot(),await dt(750,t),e.gana(u.i),O.entra()}else{O.tono([[220,.25,.25],[160,.4,.5]],"square",.12),cs("No hab\xEDa 5","no5");let m=e.vivos.filter(g=>g!==u.i),x=e.paga(u.i);i.res.c=x,n(u.i,"mal",x);for(let g of m)n(g,"regalo",H(u.i)?.n);r(),ot(),await dt(1900,t),cs("")}v.run===t&&!e.vivos.includes(u.i)&&n(u.i,"fuera"),i.res=null,i.et="juega",a=ct(),r(),ot();continue}e.n===f&&e.turno===h&&e.vivos.includes(h)&&(e.tira(h),O.carta(),e.vivos.includes(h)||(n(h,"fuera"),O.tono([[300,.2,.1],[200,.35,.3]],"triangle",.2)),a=ct())}r();let c=[...e.vivos].sort((h,f)=>e.mazo[f].length-e.mazo[h].length);return i.rank=[...c,...e.fuera.reverse()],i.et="ya",ot(),await dt(1100,t),i.rank.find(h=>H(h)&&!H(h).fuera)||i.rank[0]}function db(i){let t=i.js.length;return`<div class="mesa m${t}"><div class="pano"></div>${i.js.map((e,n)=>{let s=t===2?n?0:Math.PI:Math.PI/2+n/t*Math.PI*2,r=80+Math.cos(s)*(t>4?60:54),a=45.5+Math.sin(s)*(t>4?30:28);return`<div class="silla" id="si${n}" style="left:${r.toFixed(1)}rem;top:${a.toFixed(1)}rem" data-x="${r}" data-y="${a}"><div class="pl"></div><div class="mz"></div><div class="ct"></div></div>`}).join("")}<div class="cam"><img src="p/campana.webp" alt=""></div><div class="dicho"></div><div class="crono"></div></div>`}function pb(){let i=v.F,t=i.M,e=gt(".mesa");if(!t||!e)return;let n=i.res,s=n&&n.k?gt("#si"+i.js.indexOf(n.i)):null;i.js.forEach((r,a)=>{let o=gt("#si"+a),l=H(r),c=t.vivos.includes(r),h=i.et==="juega"&&c&&t.turno===r&&t.vivos.length>1,f=t.encima(r),d=t.mazo[r].length;o.className=`silla ${c?"":"muerta"} ${h?"tu":""} ${n?.i===r?n.f?"bien":"mala":""}`,Kt(gt(".pl",o),`<img src="${Ge(l,n?.i===r?n.f?"alegre":"triste":c?"neutral":"triste")}" alt=""><b>${Rt(l?.n)}</b><em>${c?d:"Fuera"}</em>${h?`<i class="cu" data-n="${t.n}" style="animation-duration:${5*Wt}s"></i>`:""}`),Kt(gt(".mz",o),d?`<div class="do" style="--g:${Math.min(10,Math.ceil(d/3))}"></div>`:"");let u=gt(".ct",o);Kt(u,f?`<div class="cf" data-q="${t.pila[r].length}"><div class="fr f${f.n}">${`<img src="p/f-${f.f}.webp" alt="">`.repeat(f.n)}</div></div>`:""),u.classList.toggle("es",!!(n?.f&&f?.f===n.f)),u.classList.toggle("va",!!s),s&&(u.style.setProperty("--dx",s.dataset.x-o.dataset.x+"rem"),u.style.setProperty("--dy",s.dataset.y-o.dataset.y+"rem"))}),gt(".cam").classList.toggle("suena",i.et==="ya"&&!!n),Kt(gt(".dicho"),n?`<span class="${n.f?"":"malo"}">${Rt(H(n.i)?.n)} ${n.f?`se lleva ${n.c} cartas`:`paga ${n.c} ${n.c===1?"carta":"cartas"}`}</span>`:"")}function Cg(){let i=v.F?.C;v.F?.modo!=="galleta"||!i||!On?.lis||i.todos.forEach((t,e)=>{let n=gt("#cc"+e);if(!n)return;let[s,r]=On.lugar(e,0),[a,o]=On.lugar(e,1);n.style.cssText=`--x:${s.toFixed(2)}%;--y:${Math.min(97,r).toFixed(2)}%;--u:${a.toFixed(2)}%;--w:${o.toFixed(2)}%`})}var On=null,rh=()=>v.F.C.humanos().filter(i=>!Be(i));function mb(i){let t=i.C,e={mo:"galleta",js:i.js,pts:{},meta:0,bots:i.bots,et:i.et};if(!t)return e;let n={};for(let s of t.gente){let r=t.vive(s);n[s]={rol:t.rol(s),bl:i.et==="noche"&&r?t.blancos(s):[],sel:t.elige?.[s]||null,sos:i.et==="acusa"&&r?t.sospechosos(s):[],pue:i.et==="acusa"&&r&&t.votan().includes(s)?1:0,hist:r&&i.et!=="final"?null:t.hist.filter(a=>!i.tapa||a.n<t.n).slice(-6)}}return{...e,pr:n,r:t.n,viv:t.vivos,todos:t.todos,sal:Object.keys(t.salta||{}),vot:Object.keys(t.voto||{}),solo:t.solo()?1:0,uni:t.uni?1:0,voy:t.votan().length?1:0,rob:i.et==="dia"?t.robado:null,fin:i.et==="final"?{g:t.fin,lad:t.lad,abu:t.abu,det:t.det}:null}}function gb(i,t){let e=v.F,n=e.C;t.r!==n.n||!n.vive(i)||(t.q==="noche"&&e.et==="noche"?n.toca(i,t.x)&&(O.boton(),ot()):t.q==="salta"&&e.et==="habla"?(n.salta[i]=1,O.boton(),ot()):t.q==="acusa"&&e.et==="acusa"&&n.vota(i,t.x)&&(O.boton(),ot()))}async function Wg(i,t){for(;;){let[e,n]=Hg(i,"galleta"),s=v.F={modo:"galleta",js:e,pts:{},meta:0,bots:n,et:"",msg:{},mal:{},tq:{}};v.listos={},v.g=null,v.f="intro",v.lim=ct()+3e4*Wt,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,O.musica("galleta"),O.gente(0),O.zas(),ot(),await te(()=>e.every(l=>v.listos[l]||!Ze(H(l))||H(l).fuera),3e4,t),await Promise.race([Promise.all(["c/sala-noche.webp","c/sala-dia.webp"].map(oi)),dt(9e3,t)]),await dt(300,t),On||=new Zc;let r=s.C=new Kc(e,Object.keys(n));window.JGP=r,v.f="galleta";let a=(l,c)=>{s.et=l,s.lt=c,v.lim=c?ct()+c*1e3*Wt:0,ot()},o=()=>{for(let l of r.humanos())Be(l)&&r.saca(l);return r.fin||!rh().length};for(a("papel",9),O.tono([[262,.3,0],[311,.3,.3],[370,.6,.6]],"triangle",.2),await dt(9e3,t);!r.fin&&!(o()||(r.noche(),s.jui=null,s.pista=null,s.tapa=1,a("noche",25),O.grillo(),await te(()=>r.listos(rh())||o(),25e3,t),r.fin)||(await dt(900,t),r.amanece(),s.tapa=0,s.ver=0,O.gallo(),a("dia",0),await dt(2600,t),s.ver=1,r.robado?O.mal():O.bien(),ot(),await dt(4200,t),r.fin)||(Object.keys(n).length&&(s.pista=r.migajas()),o())||(r.votan().length?(a("habla",60),O.toca("silbato",.3),await te(()=>{let c=rh();return c.filter(h=>r.salta[h]).length>c.length/2||o()},6e4,t)):(a("habla",0),await dt(4800,t)),r.fin));){O.zas();let l=r.votan();if(a("acusa",l.length?30:0),l.length?await te(()=>l.every(c=>r.voto[c]!==void 0||Be(c))||o(),3e4,t):await dt(3200,t),r.fin)break;await dt(400,t),s.jui={...r.juicio(),v:0},a("juicio",0),s.jui.x?(O.redoble(1.7),await dt(2e3,t),s.jui.v=1,s.jui.ok?(O.fanfarria(),O.toca("gol",.6)):O.mal(),ot()):O.zas(),await dt(3400,t)}if(!rh().length&&!r.fin)return v.R?null:Ve();if(r.fin||="pueblo",go(r.ganan()),s.et="final",v.f="final",v.lim=0,s.jui=null,s.pista=null,r.fin==="pueblo"?(O.fanfarria(),O.toca("gol",.7)):(O.mal(),O.toca("uy",.8)),O.musica("menu"),ot(),await dt(1500,t),v.R)return await dt(6e3,t),r.todos.filter(l=>l===r.lad==(r.fin==="ladron"));if(me=null,await te(()=>me,6e8,t),O.boton(),me!=="rev"||(i=vn().filter(l=>Ze(H(l))),!i.length))return Ve()}}var vb=()=>`<div class="cie"></div><div class="cie di"></div><div class="csa"></div><div class="cap">${(v.F.C?.todos||[]).map((i,t)=>`<div class="cca" id="cc${t}"></div>`).join("")}</div><div class="ctx"></div><div class="cti"></div>`;function xb(){let i=v.F,t=i.C;if(!t||!On||!gt(".csa"))return;let e=i.et,n=e==="noche"||e==="papel",s=h=>Rt(sn(h).n),r=e==="final",a=n||e==="dia"&&!i.ver;document.body.classList.toggle("denoche",a),i.sal!==t&&(i.sal=t,On.arma(t.todos.map(h=>({j:H(h)||{p:"leon",c:"MEX"}}))),On.noche(a,!0),On.nuevo=Cg),On.cv.isConnected||(gt(".csa").append(On.cv),On.lis=!1),On.noche(a),t.todos.forEach((h,f)=>{let d=t.vive(h),u=e==="dia"&&i.ver&&t.robado===h,m=t.gente.includes(h)&&d&&(e==="habla"&&t.salta[h]||e==="acusa"&&!t.solo()&&t.voto[h]!==void 0),x=i.jui?.x===h,g=r?t.rol(h):null,p=r&&g==="ladron"==(t.fin==="ladron");On.pon(f,{cara:r?p?"alegre":"triste":d?n?"alegre":x?i.jui.v&&!i.jui.ok?"alegre":"enojado":"neutral":"triste",plato:d||r&&g==="ladron",migas:e==="habla"&&i.pista?.x===h,marca:x||u,triste:!d&&!r,salta:p}),Kt(gt("#cc"+f),`<b>${s(h)}</b>${r?`<em class="r-${g}">${yg[g]}</em>`:d?e==="noche"?'<em class="zz">Zzz</em>':t.libres.includes(h)?'<em class="ino">Inocente</em>':m?`<em class="ino">${e==="habla"?"Saltar":"Listo"}</em>`:"":'<em class="sg">Sin galletas</em>'}`)}),Cg();let o=i.jui,l=t.solo()?"El detective":"El pueblo",c="";e==="papel"?c="<h2>Mira tu celular en secreto</h2><p>Ah\xED dice qui\xE9n eres</p>":e==="noche"?c=`<h2>Noche ${t.n}</h2><p>Todos escogen algo en su celular. No hagan ruido</p>`:e==="dia"?c=i.ver?t.robado?`<h2 class="ma">\xA1A ${s(t.robado)} le robaron las galletas!</h2>`:'<h2 class="bi">\xA1La abuelita salv\xF3 a alguien!</h2><p>Nadie se qued\xF3 sin galletas</p>':"<h2>Ya amaneci\xF3\u2026</h2>":e==="habla"?c=`<h2>\xBFQui\xE9n fue?</h2><p>${i.pista?`Hay migajas junto a <b>${s(i.pista.x)}</b>. Fue esa persona o alguien de junto`:"Platiquen. El detective los est\xE1 escuchando"}</p>`:e==="acusa"?c=t.solo()?"<h2>El detective est\xE1 decidiendo</h2>":"<h2>\xA1Voten todos!</h2><p>El detective ya no tiene galletas</p>":e==="juicio"?c=o.x?o.v?o.ok?`<h2 class="bi">\xA1${s(o.x)} era el ladr\xF3n!</h2>`:`<h2 class="ma">${s(o.x)} es inocente</h2><p>El ladr\xF3n sigue suelto</p>`:`<h2>${l} cree que fue\u2026 ${s(o.x)}</h2>`:`<h2>${l} no acus\xF3 a nadie</h2>`:r&&(c=`<h2 class="${t.fin==="pueblo"?"bi":"ma"}">${t.fin==="pueblo"?"\xA1Atraparon al ladr\xF3n!":"\xA1El ladr\xF3n se comi\xF3 todo!"}</h2><p>Era <b>${s(t.lad)}</b></p>`),Kt(gt(".ctx"),c),Kt(gt(".cti"),`${v.lim?'<div id="reloj"></div>':""}${r&&!v.R?`<div class="bts">${Sn("fin","Revancha","oro","rev")}${Sn("fin","Men\xFA","","menu")}</div>`:""}`)}function _b(i){let t=i.P,e={mo:"dibuja",js:i.js,pts:i.pts,meta:i.meta,et:i.et,eqg:i.eqg||null,orden:i.orden};return t?{...e,r:t.r,dib:t.dib,pr:["lista","dibuja"].includes(i.et)?{[t.dib]:t.pal}:{},pal:i.et==="fin"?t.pal:null,gano:t.gana,nop:i.nop||{},ad:t.adivinan}:e}var Pg=null,yb=()=>Pg||=Promise.all([fetch("o/ojo.bin").then(i=>i.arrayBuffer()),fetch("o/ojo.json").then(i=>i.json())]).then(([i,t])=>new Jc(i,t)).catch(i=>{throw Pg=null,i});function Mb(i,t,e){let n=e.dibujo(t.pal),s=n.reduce((c,h)=>c+h.length/2,0),r=t.r,a=ct(),o=11e3*Wt,l=setInterval(()=>{if(v.F!==i||t.r!==r||!["dibuja","adivina"].includes(i.et))return clearInterval(l);let c=Math.ceil((ct()-a)/o*s);i.tr=[];for(let h of n){if(c<1)break;i.tr.push([Wf[0],16,h.slice(0,c*2)]),c-=h.length/2}ct()-a>o&&clearInterval(l)},60)}function bb(i,t,e,n,s){let r=t.r,a=new Set,o=0,l=ct(),c=l,h=setInterval(()=>{if(v.F!==i||t.r!==r||t.gana||!["dibuja","adivina"].includes(i.et))return clearInterval(h);let f=i.tr.map(p=>p[2]).filter(p=>p.length>3),d=f.reduce((p,M)=>p+M.length,0),u=(ct()-c)/Wt;if(d<20||ct()-l<2600*Wt||u<s)return;let[m,x]=e.mira(f).find(p=>!a.has(p[0]));if(d===o&&a.size>5||x<(u<9e3?.45:u<14e3?.2:0))return;l=ct(),o=d,a.add(m),i.dice[n]=m,t.prueba(n,m)==="no"&&(i.nop[n]=(i.nop[n]||0)+1,O.tono([[240,.09,0,200]],"triangle",.14)),ot()},250)}async function Sb(i,t){let e=i.js.some(En),n=e?await Promise.race([yb(),dt(2e4,t)]).catch(()=>null):null;if(e&&!n)return null;let s=i.P=new Gf(i.js,i.meta);i.pts=s.pts,window.JGD=s;let r=(a,o)=>{i.et=a,i.lt=o,v.lim=o?ct()+o*1e3*Wt:0,ot()};for(;;){let a=i.js.filter(c=>!Be(c));if(!Jn(i).length)return null;if(a.length<2)return hs(i)[0];s.nueva(a,n?n.p:void 0),i.dice={},i.tr=[],i.nop={},v.f="dibuja",O.zas(),r("lista",0),await dt(4e3,t);let o=()=>s.gana||Be(s.dib)||s.adivinan.every(Be);if(O.toca("silbato",.35),r("dibuja",15),n){En(s.dib)&&Mb(i,s,n);let c=s.adivinan.some(h=>!En(h))?8e3:4e3;s.adivinan.filter(En).forEach((h,f)=>bb(i,s,n,h,c+f*1300+Math.random()*1200))}await te(o,15e3,t),!s.gana&&!o()&&(O.listo(),r("adivina",20),await te(o,2e4,t)),s.gana?(O.fanfarria(),O.toca("gol",.4)):O.toca("uy",.7),r("fin",0),await dt(4600,t);let l=s.ganador();if(l)return l.length>1&&(i.eqg=l),l[0]}}var Eb=()=>'<div class="ptab"><canvas id="lpiz" width="960" height="1056"></canvas></div><div class="ptx"></div><div class="pca"></div><div class="pre"></div><div class="egen pju"></div>';function wb(){let i=v.F,t=i.P;if(!t||!gt(".ptab"))return;let e=r=>Rt(H(r)?.n||""),n=i.et==="fin",s=t.dib;Kt(gt(".pca"),`<img src="${Ge(H(s),n?t.gana?"alegre":"triste":"neutral")}" alt=""><small>Dibuja</small><b>${e(s)}</b>`),Kt(gt(".ptx"),i.et==="lista"?"<h2>Prep\xE1rense</h2>":i.et==="dibuja"?"<h2>\xBFQu\xE9 es?</h2><p>Escriban en su celular</p>":i.et==="adivina"?"<h2>\xA1\xDAltimos segundos!</h2><p>\xBFQu\xE9 dibuj\xF3?</p>":""),Kt(gt(".pre"),`${v.lim?'<div id="reloj"></div>':""}${n?`<div class="pfi ${t.gana?"bi":""}"><small>Era</small><b>${Rt(t.pal)}</b><em>${t.gana?`\xA1${e(t.gana)} le atin\xF3!`:"Nadie le atin\xF3"}</em></div>`:""}`),Kt(gt(".pju"),i.js.filter(r=>H(r)).map(r=>{let a=n&&t.gana&&(r===t.gana||r===s);return`<div class="${r===s?"bu":""}"><img src="${Ge(H(r),a?"alegre":"neutral")}" alt=""><b>${e(r)}</b><strong>${i.pts[r]}</strong>${a?"<u>+1</u>":""}${r===s?"<em>Dibuja</em>":!n&&i.nop[r]?`<em>${i.dice?.[r]?`\xBF${Rt(i.dice[r])}?`:`${i.nop[r]} ${i.nop[r]===1?"intento":"intentos"}`}</em>`:""}</div>`}).join(""))}function qg(){if(requestAnimationFrame(qg),v.f!=="dibuja"||!v.F?.tr)return;let i=gt("#lpiz");i&&$f(i,v.F.tr)}requestAnimationFrame(qg);var dn=null,Tb={veloz:"26a1",salto:"1f998",cascara:"1f34c",hielo:"1f9ca",cambio:"1f504"};function Ab(i){let t=i.car,e={mo:"laber",js:i.js,pts:i.pts,meta:0,et:i.et,n:i.n,jk:i.jk,eqg:i.eqg||null,orden:i.orden};return t?{...e,pr:Object.fromEntries(i.js.map(n=>{let s=t.q[n];return[n,{p:s?.pod||null,l:s?.lug||0,e:i.avi[n]||null,g:i.gan1?.[n]||0}]}))}:e}function Rb(i){let t=v.F,e=t.car;if(!e||i.k!==t.jk||!e.q[i.id])return;t.vis[i.id]=ct(),t.et==="corre"&&e.mueve(i.id,+i.x||0,+i.y||0,i.c);let n=t.toq[i.id]||0;i.p>n&&(t.toq[i.id]=+i.p,t.et==="corre"&&e.usa(i.id))}async function Cb(i,t){dn||=new qc;let e=(l,c)=>{i.et=l,i.lt=c,v.lim=c?ct()+c*1e3*Wt:0,ot()},n=ys(vg);i.TOT=3,i.avi={};let s=0,r=(l,c,h)=>{i.avi[l]=[++s,c,h||null]};for(i.n=1;i.n<=i.TOT;i.n++){if(!Jn(i).length)return null;let l=i.car=new jc(i.js.filter(m=>H(m)),new ao);window.JGL=l,i.jk=Math.random().toString(36).slice(2,7),i.toq={},i.vis={},i.gan1=null,i.avi={},i.tema=n[(i.n-1)%3],dn.tic=null,dn.arma(l,l.js.map(H),i.tema);let c=l.js.filter(En).map(m=>new Yc(l,m));for(v.f="laber",O.zas(),e("lista",0),await dt(3e3,t),i.cu=3;i.cu>0;i.cu--)e("cuenta",0),O.tic(!1),await dt(850,t);O.toca("silbato",.5);let h=0,f=0;dn.tic=m=>{if(!(v.F!==i||i.et!=="corre")){for(h=Math.min(.5,h+m/Wt);h>=1/60;){h-=1/60;for(let x of c)x.paso(1/60);for(let x of l.js)!En(x)&&ct()-(i.vis[x]||0)>1500&&l.mueve(x,0,0,0);l.paso(1/60)}l.ev.length&&Pb(i,l.ev.splice(0),r)}},e("corre",0);let d=()=>l.js.filter(m=>!Be(m)),u=ct();await te(()=>(l.ll.length&&!f&&(f=ct(),i.lt=15,v.lim=f+15e3*Wt,ot()),d().every(m=>l.q[m].lug)||f&&ct()-f>15e3*Wt||ct()-u>12e4*Wt||!Jn(i).length),14e4,t),dn.tic=null,O.toca("silbato",.5),i.gan1=l.puntos(),i.ant={...i.pts};for(let m in i.gan1)i.pts[m]+=i.gan1[m];for(let m of l.js)l.q[m].quieto=1;e("llego",0),await dt(1900,t),l.ll.length&&O.fanfarria(),e("puntos",0),await dt(i.n<i.TOT?6e3:4200,t)}let a=i.car.ll,o=[...i.js].sort((l,c)=>i.pts[c]-i.pts[l]||(a.indexOf(l)+1||99)-(a.indexOf(c)+1||99));return i.rank=o,o[0]}function Pb(i,t,e){let n=!1;for(let s of t){let r=H(s.i)?.n,a=H(s.x)?.n;if(n=!0,s.t==="caja")O.tono([[660,.07,0],[990,.12,.07]],"triangle",.16),dn.chispas(s.i,["#ffd23a","#ff4f9a","#25b8ff"]);else if(s.t==="veloz")O.tono([[300,.35,0,1200]],"sawtooth",.07);else if(s.t==="salto")O.tono([[320,.3,0,900]],"triangle",.2);else if(s.t==="cascara")O.tono([[500,.1,0,300]],"triangle",.14);else if(s.t==="helado")e(s.i,"hielo",a),O.tono([[1800,.1,0],[1400,.1,.08],[2200,.25,.16]],"sine",.16),dn.chispas(s.i,"#bff0ff",16),i.voz=[`${a} congel\xF3 a ${r}`,ct()];else if(s.t==="resbala")e(s.i,"resbala",s.x===s.i?null:a),O.tono([[900,.5,0,180]],"triangle",.2),dn.chispas(s.i,"#ffe14a",10);else if(s.t==="cambiado"){e(s.i,"cambio",a),O.tono([[400,.2,0,900],[900,.2,.18,400]],"square",.09);for(let o of[s.i,s.x])dn.chispas(o,["#b06cff","#ffffff"],16);i.voz=[`${a} cambi\xF3 de lugar con ${r}`,ct()]}else s.t==="meta"&&(e(s.i,"meta",s.x),s.x===1?(O.bien(),O.toca("gol",.6)):O.tono([[660,.1,0],[880,.16,.1]],"triangle",.22),dn.chispas(s.i,["#ffc928","#ff2f92","#25e6d6","#ffffff"],26))}n&&ot()}var Ib=()=>`<div class="lpi"></div><div class="lno">${v.F.js.map((i,t)=>`<b id="ln${t}" style="--c:${$c[t]}">${Rt(H(i)?.n||"")}</b>`).join("")}</div><div class="lba"></div><div class="lre"></div><div class="lce"></div>`;function Lb(){let i=v.F,t=i.car,e=gt(".lpi");if(!e||!t||!dn)return;dn.cv.isConnected||(e.append(dn.cv),dn.lis=0);let n=r=>Rt(H(r)?.n||"");Kt(gt(".lba"),`<h2>Carrera ${i.n}<small>de ${i.TOT}</small></h2><div class="lfi f${i.js.length}">${i.js.filter(r=>H(r)).map(r=>{let a=i.js.indexOf(r),o=t.q[r];return`<div style="--c:${$c[a]}"><img src="${Ge(H(r),o?.hielo>0||o?.cae>0?"triste":"neutral")}" alt=""><b>${n(r)}</b><strong>${o?.lug?`${o.lug}\xBA`:i.pts[r]}</strong>${o?.pod?`<i><img src="h/${Tb[o.pod]}.webp" alt=""></i>`:""}</div>`}).join("")}</div>`),Kt(gt(".lre"),v.lim&&i.et==="corre"?'<div id="reloj"></div>':"");let s="";if(i.et==="lista")s=`<h2 class="gba">Carrera ${i.n}</h2>`;else if(i.et==="cuenta")s=`<i hidden>${i.cu}</i><h2 class="lcu">${i.cu}</h2>`;else if(i.et==="llego")s=`<h2 class="gba">${t.ll.length?`\xA1Gan\xF3 ${n(t.ll[0])}!`:"\xA1Se acab\xF3 el tiempo!"}</h2>`;else if(i.et==="puntos"){let r=[...i.js].filter(a=>H(a)).sort((a,o)=>i.pts[o]-i.pts[a]);s=`<div class="lta"><h2>${i.n<i.TOT?`Van ${i.n} de ${i.TOT} carreras`:"Resultado final"}</h2><ol class="rta n${r.length}">${r.map((a,o)=>`<li class="${o?"":"pri"}" style="animation-delay:${o*.07}s"><em>${o+1}</em><img src="${Ge(H(a),i.gan1[a]?"alegre":"triste")}" alt=""><b>${n(a)}</b>${i.gan1[a]?`<u>+${i.gan1[a]}</u>`:""}<strong>${i.pts[a]}</strong></li>`).join("")}</ol></div>`}else i.et==="corre"&&i.voz&&ct()-i.voz[1]<2600&&(s=`<p class="lvo">${Rt(i.voz[0])}</p>`);Kt(gt(".lce"),s),dn.luego=()=>{v.F!==i||v.f!=="laber"||(i.js.forEach((r,a)=>{let o=gt("#ln"+a),l=i.et==="puntos"?null:dn.lugar(r);o&&(o.style.display=l?"":"none",l&&(o.style.transform=`translate(-50%,-100%) translate(${(l[0]*1.6).toFixed(2)}rem,${(l[1]*.9).toFixed(2)}rem)`))}),i.voz&&ct()-i.voz[1]>2600&&(i.voz=null,Zr()))}}var $g=i=>{v.f==="cuantos"&&v.R?.op.includes(i)&&(v.R.t=i,v.R.dob=_g(i),O.listo())},Cf=()=>Object.keys(v.R.pts).filter(i=>H(i)).sort((i,t)=>v.R.pts[t]-v.R.pts[i]);async function Db(i,t){for(;;){v.R=null,i=uh(i,"rey");let e=i.filter(En),n=v.R={t:0,k:0,id:null,us:[],pts:Object.fromEntries(i.map(d=>[d,0])),g:[],x:!1,d:0,dob:[],rb:{},cola:[],rob:null,op:[3,5,ea(js(i).length,i.length).length].filter((d,u,m)=>m.indexOf(d)===u&&d<=ea(js(i).length,i.length).length)},s=d=>{v.F=null,v.m=null,v.g=null,v.f=d,v.lim=0,v.listos={},Pf(),tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,ot()};s("cuantos"),O.musica("menu"),await te(()=>n.t,6e8,t);let r=0,a=null;for(;!a;){if(i=vn().filter(y=>Ze(H(y))),!i.length)return Ve();i=i.concat(e).slice(0,Kr);for(let y of i)n.pts[y]??=0;let d=ea(js(i).length,i.length).filter(y=>!n.us.includes(y.id));d.length||(n.us=n.us.slice(-1),d=ea(js(i).length,i.length).filter(y=>!n.us.includes(y.id)));let u=ys(d)[0];n.us.push(u.id),n.id=null,n.d=0,O.musica("menu"),s("sorteo");for(let y=0;y<15;y++){let _=_o[1+y%(_o.length-1)],T=gt("#rul");T&&Kt(T,Xg(_)),O.tic(!1),await dt(90+y*9,t)}n.id=u.id,O.bien(),ot(),await dt(2300,t),!n.x&&n.dob.includes(n.k)&&(n.d=1,O.fanfarria(),ot(),await dt(3e3,t));let m=u.id==="casa"?await Kg(i,t):u.id==="galleta"?await Wg(i,t):await Gg(u.id,i,t);if(v.run!==t)return;if(!m){if(++r>6)return Ve();continue}n.k++,n.g=m.filter(y=>y in n.pts);for(let y of n.g)n.pts[y]+=n.d?2:1;let x=Cf(),g=n.pts[x[0]],p=x.filter(y=>n.pts[y]===g);if(n.x=n.k>=n.t&&p.length>1,me=null,O.musica("menu"),n.k>=n.t&&p.length===1){a=p[0];break}n.cola=[],n.rob=null,n.qui=0,s("tabla"),O.fanfarria();let M=ct()+(n.x?6e3:Object.keys(n.pts).some(y=>oo(n,y).length)?2e4:12e3)*Wt;for(let y of e)Math.random()<.3&&setTimeout(()=>{let _=v.R===n&&v.f==="tabla"?oo(n,y):[],T=_.sort((A,R)=>n.pts[R]-n.pts[A])[0];T&&gf(n,y,T)&&(n.cola.push({a:y,b:T}),ot())},(4e3+Math.random()*4e3)*Wt);for(;await te(()=>n.cola.length||me||ct()>M,6e8,t),!!n.cola.length;)n.qui=1,n.rob=n.cola.shift(),n.g=[],me=null,O.pum(),O.toca("uy",.7),ot(),await dt(3200,t),n.rob=null,ot(),M=Math.max(M,ct()+9e3*Wt)}let o=Cf(),l=H(a),c=Math.min(3,o.length),h=d=>{n.ver=d,ot()};s("rey"),n.ver=0,tt.oculto=!1,tt.letrero("\xBFQui\xE9n ser\xE1?"),tt.vitrina(o.slice(0,3).map(H),0),tt.podio(c).forEach((d,u)=>tt.actores[u]?.g.position.set(...d)),tt.actores.forEach((d,u)=>{d.g.rotation.y=0,d.g.visible=!1,u&&(d.clip("idle"),d.cara("neutral"))});let f=d=>{let u=tt.actores[d];if(!u)return;u.g.visible=!0;let m=u.g.position.y;tt.tarea(.5,x=>{u.g.position.y=m+Math.sin(Math.min(1,x)*Math.PI)*.9}),d&&u.cara("alegre")};if(tt.camara([0,2.9,17.4],[.1,3.05,4.3],0,36),ot(),O.latido(),await dt(2600,t),c>2&&(f(2),O.bien(),h(3),await dt(3600,t)),f(1),O.bien(),h(2),await dt(3800,t),h(9),O.musica(null),tt.camara([0,3,14.2],[0,3.25,4.3],3.4,34),O.redoble(3.4),await dt(3400,t),v.g=a,f(0),tt.letrero("El Rey"),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...ae(l.c).c,"#ffffff"]),En(a)||(v.gano=a),O.fanfarria(),O.toca("gol",.8),h(1),await dt(4200,t),O.musica("menu"),tt.camara([1.1,3.1,19.4],[1.6,2.55,4.3],2,36),tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...ae(l.c).c,"#ffffff"]),h(4),await dt(600,t),me=null,await te(()=>me,6e8,t),O.boton(),me!=="rev"||(i=vn().filter(d=>Ze(H(d))),!i.length))return Ve()}}var Xg=i=>`<div class="rcu" style="background:${i.c}"><img src="${i.im}" alt=""><b>${i.n}</b></div>`;function Ub(){let i=v.R,t=Cf();if(v.f==="cuantos")return`<div class="rfo"><img class="rco" src="h/1f451.webp" alt=""><h2>Rey de los Jueguitos</h2><p>\xBFCu\xE1ntos juegos van a jugar?</p><p class="rpo">Cada quien puede <b>robar</b> un juego ganado, una sola vez. Algunas rondas valen <b>doble</b></p><div class="rop">${i.op.map(s=>`<button data-a="cuantos" data-v="${s}"><b>${s}</b>${s===i.op.at(-1)&&s>5?"Todos":"juegos"}</button>`).join("")}</div></div>`;if(v.f==="sorteo")return`<div class="rfo"><h2>${i.x?"\xA1Empate! Juego extra":i.k+1>=i.t?i.t>1?"\xA1\xDAltimo juego!":"El juego es":`Juego ${i.k+1} de ${i.t}`}</h2><div id="rul" class="${i.id?"ya":""}">${i.id?Xg(Xf(i.id)):""}</div>${i.d?'<div class="rdo"><b>\xA1Ronda doble!</b><span>El que gane se lleva 2</span></div>':""}</div>`;if(v.f==="tabla"){let s=0,r=null;return`<div class="rfo ta"><h2>Tabla de posiciones</h2><p>${i.x?"Hay empate, viene un juego extra":i.k>=i.t?"Se acabaron los juegos":`Van ${i.k} de ${i.t} juegos`}</p><ol class="rta n${t.length} ${i.qui?"qui":""}">${t.map((a,o)=>{i.pts[a]!==r&&(s=o+1,r=i.pts[a]);let l=i.g.includes(a);return`<li class="${s===1&&r?"pri":""}" style="animation-delay:${.08*o}s"><em>${s}</em><img src="${Ge(H(a),l?"alegre":"neutral")}" alt=""><b>${Rt(H(a).n)}</b>${l?`<u>+${i.d?2:1}</u>`:""}<strong>${r}<small>${r===1?"juego":"juegos"}</small></strong></li>`}).join("")}</ol>${i.k<i.t||i.x?Sn("seguir","Siguiente juego","oro rsi","seguir"):""}${i.rob?`<div class="rro"><div><img src="${Ge(H(i.rob.a),"alegre")}" alt=""><i>1</i><img src="${Ge(H(i.rob.b),"triste")}" alt=""></div><b>\xA1${Rt(H(i.rob.a)?.n)} le rob\xF3 un juego a ${Rt(H(i.rob.b)?.n)}!</b></div>`:""}</div>`}let e=s=>`${s} ${s===1?"juego ganado":"juegos ganados"}`,n=i.ver;return n?n===9?'<h2 class="rmi tam">Y el Rey de los Jueguitos es\u2026</h2>':n===3||n===2?`<div class="rlg" data-l="${n}"><small>${n===3?"3er lugar":"2do lugar"}</small><b>${Rt(H(t[n-1])?.n||"")}</b><em>${e(i.pts[t[n-1]])}</em></div>`:n===1?`<div class="rlg rey"><small>Rey de los Jueguitos</small><b>${Rt(H(v.g).n)}</b><em>${e(i.pts[v.g])}</em></div>`:`<h2 class="ganador camp" style="--c:#ffc928">${Rt(H(v.g).n)}<small>Rey de los Jueguitos</small></h2><ol class="lugares rlu">${t.map(s=>`<li><b>${Rt(H(s).n)}</b><span>${i.pts[s]}</span></li>`).join("")}</ol><div class="bts">${Sn("fin","Otra vez","oro","rev")}${Sn("fin","Men\xFA","","menu")}</div>`:'<h2 class="rmi">\xBFQui\xE9n ser\xE1 el Rey?</h2>'}var Hi=null,Je=null,Nb=2600,Ob={pastel:"un pastel",tomate:"un tomate",pelota:"una pelota",sandia:"una sand\xEDa",alto:"el palo de arriba",bajo:"el palo de abajo"};function Bb(i,t){let e=v.F;e.et!=="va"||!e.L||i===e.tu||!e.js.includes(i)||e.cd[i]>ct()||![0,1,2].includes(t?.c)||![0,1,2].includes(t.f)||(e.cd[i]=ct()+Nb*(e.js.length>5?1.5:1)*Wt-250,e.L.ataca(i,t.c,t.f,e.ctl))}async function Fb(i,t){let e=(s,r)=>{i.et=s,i.lt=r,v.lim=r?ct()+r*1e3*Wt:0,ot()};Object.assign(i,{falt:[...i.js],tu:null,vida:co,cd:{},L:null,ctl:Mf()}),v.f="esquiva",Hi?.cierra();let n=Hi=new Qc;Je||=new ih;try{e("camara",0);let s=null;if(n.abre().then(()=>{s=1},l=>{console.warn(l),s=l}),await te(()=>s,9e4,t),s!==1)return i.err=s?.name==="NotAllowedError"?"permiso":s?.name==="NotFoundError"?"no hay":"falla",e("sincam",0),await dt(9e3,t),null;for(;i.falt.length&&(i.falt=i.falt.filter(M=>H(M)&&!H(M).fuera),!!i.falt.length);){Object.assign(i,{tu:null,vida:co,quien:null,L:null,msj:null}),i.falt.length===1?i.quien=i.falt[0]:(e("quien",0),O.zas(),await te(()=>i.quien&&i.falt.includes(i.quien),6e8,t)),i.tu=i.quien,i.falt=i.falt.filter(M=>M!==i.tu),O.listo(),e("lugar",0);let l=0,c=ct();await te(()=>{let M=ct(),y=i.q;if(l=y?.dentro&&y.y0>-.02?l+M-c:0,l&&y){let _=i.med||={x:y.h[0],y:y.h[1],w:y.w};_.x+=(y.h[0]-_.x)*.1,_.y+=(y.h[1]-_.y)*.1,_.w+=(y.w-_.w)*.1}else i.med=null;return c=M,i.bien=Math.min(1,l/1800),l>1800},6e8,t);let h=i.L=new eh,f=i.js.filter(M=>M!==i.tu&&H(M)).map(H),d=Js.filter(M=>["conejo","panda","pato","tigre"].includes(M.id)&&M.id!==H(i.tu).p&&!f.some(y=>y.p===M.id));for(;f.length<3&&d.length;){let M=d.pop();f.push({id:"x-"+M.id,p:M.id,c:ds[(f.length*3+2)%ds.length].id})}window.JGE=i,i.ctl=Mf(),Je.arma(H(i.tu),f.slice(0,7)),Je.vive=M=>h.l.some(y=>y.id===M),i.sinq=0,i.cd={},i.pts[i.tu]||=0;let u=i.pts[i.tu],m=0;for(Je.tic=M=>{let y=i.ctl,_=i.q;if(i.robo)Object.assign(y,i.robo(h,y,M));else if(_?.dentro){i.sinq=0;let A=Eg(_,i.med),R=1-Math.exp(-M*20);for(let P of["x","ag","sa","inc","cab"])y[P]+=(A[P]-y[P])*R;y.br=A.br,Math.abs(_.h[1]-i.med.y)<i.med.w*.16&&(i.med.y+=(_.h[1]-i.med.y)*Math.min(1,M*.35))}else i.sinq+=M;if(Je.c=y,i.et!=="va")return;let T=i.sinq>.7;if(T!==i.fuera&&(i.fuera=T,ot()),!T){for(m=Math.min(.5,m+M/Wt);m>=1/60&&h.vida>0;)m-=1/60,h.paso(1/60,y);h.ev.length&&zb(i,h.ev.splice(0),u)}},e("cuenta",0),i.cu=3;i.cu>0;i.cu--)ot(),O.tic(!1),await dt(800,t);O.toca("silbato",.4),i.fuera=!1,e("va",yf);let x=ct(),g=0,p=x;await te(()=>{let M=ct();return i.fuera&&(g+=M-p,v.lim+=M-p),p=M,h.vida<=0||M-x-g>yf*1e3*Wt||!H(i.tu)||H(i.tu).fuera},24e4,t),i.salvo=h.vida>0,Je.out=.01,Je.vive=()=>!1,e("turno",0),Je.yo.cara(i.salvo?"alegre":"triste"),i.salvo?(O.fanfarria(),O.toca("gol",.5)):O.toca("uy",.7),await dt(5200,t),Je.tic=null}let r=hs(i),a=i.pts[r[0]],o=r.filter(l=>i.pts[l]===a);return r.length>1&&o.length>1&&(i.eqg=o),r[0]}finally{n.cierra(),Hi===n&&(Hi=null),i.q=null,Je&&(Je.tic=null)}}function zb(i,t,e){let n=!1;for(let s of t){let r=s.o;s.t==="lanza"?(Je.lanza(r),O.tono([[260,.22,0,620]],"triangle",.1)):s.t==="libra"?(i.pts[i.tu]++,n=!0,O.tono([[700+Math.min(12,i.L.racha)*45,.07,0]],"triangle",.13)):(i.vida=i.L.vida,Je.pega(r,s.g),O.pum(),i.vida&&O.mal(),r.de&&H(r.de)&&(i.pts[r.de]=(i.pts[r.de]||0)+5),i.msj=[++i.nm||(i.nm=1),r.de&&H(r.de)?`\xA1${H(r.de).n} te atin\xF3!`:`\xA1Te peg\xF3 ${Ob[r.k]}!`,ct()],i.pego=r.de||null,n=!0)}n&&ot()}var Hb=(i,t,e,n)=>{i.save(),i.translate(t+e,0),i.scale(-1,1),i.drawImage(Hi.cuadro(),0,0,e,n),i.restore()},uo=i=>Rt(H(i)?.n||""),kb=i=>["camara","sincam","quien","lugar"].includes(i),Vb=()=>'<div class="lpi"></div><canvas id="ecam" width="1280" height="720"></canvas><div class="qca"></div><div class="qtx"></div><div class="lre"></div>';function jg(){let i=v.F,t=gt(".qca"),e=gt(".qtx");if(!t)return;let n=i.et,s=i.tu&&!kb(n),r=gt(".lpi");Je&&!Je.cv.isConnected&&(r.append(Je.cv),Je.lis=0),r.style.visibility=s?"":"hidden",gt("#ecam").classList.toggle("chi",!!s),Je&&s&&n==="va"&&Je.yo?.cara(i.fuera?"triste":"enojado"),Kt(t,s?`<div class="qju"><img src="${Ge(H(i.tu),"neutral")}" alt=""><b>${uo(i.tu)}</b></div><div class="qvi">${Array.from({length:co},(a,o)=>`<img class="${o<i.vida?"":"no"}" src="h/${o<i.vida?"2764":"1f494"}.webp" alt="">`).join("")}</div><div class="qpu">${i.pts[i.tu]}</div>`:""),Kt(gt(".lre"),n==="va"?'<div id="reloj"></div>':""),Kt(e,n==="camara"?'<div class="qpa"><h2>Preparando la c\xE1mara</h2><p>Si la laptop pregunta, toca <b>Permitir</b>. El video no sale de la laptop.</p></div>':n==="sincam"?`<div class="qpa"><h2>No se pudo usar la c\xE1mara</h2><p>${i.err==="permiso"?"Falta el permiso. Toca el candado junto a la direcci\xF3n, permite la c\xE1mara y recarga la p\xE1gina.":i.err==="no hay"?"Esta computadora no tiene c\xE1mara, o est\xE1 apagada.":"Revisa que ning\xFAn otro programa la est\xE9 usando e intenta otra vez."}</p></div>`:n==="quien"?`<h2 class="qar">\xBFQui\xE9n es este jugador?</h2><div class="qno">${i.falt.map(a=>`<button data-a="quien" data-v="${Rt(a)}"><img src="${Ge(H(a),"alegre")}" alt=""><b>${uo(a)}</b></button>`).join("")}</div>`:n==="lugar"?`<h2 class="qar">Turno de ${uo(i.tu)}</h2><h2 class="qar ab">P\xE1rate derecho y que se vea desde tu cabeza hasta tu cadera</h2>`:n==="cuenta"?`<i hidden>${i.cu}</i><h2 class="lcu">${i.cu}</h2>`:n==="va"?i.fuera?'<h2 class="gba">\xA1Regresa a la c\xE1mara!</h2>':i.msj&&ct()-i.msj[2]<1500?`<i hidden>${i.msj[0]}</i><h2 class="qme ma">${Rt(i.msj[1])}</h2>`:i.bar?`<h2 class="qba">${i.bar==="alto"?"\xA1Ag\xE1chate!":"\xA1Salta!"}</h2>`:"":n==="turno"?`<h2 class="qar">${i.salvo?`\xA1${uo(i.tu)} aguant\xF3 todo!`:`\xA1Quedaste lleno, ${uo(i.tu)}!`}</h2><h2 class="qar ab">${i.falt.length?"Pasa el siguiente jugador":`${i.pts[i.tu]} ${i.pts[i.tu]===1?"punto":"puntos"}`}</h2>`:"")}function Yg(i){requestAnimationFrame(Yg);let t=v.F;if(v.f!=="esquiva"||!t||!Hi)return;let e=gt("#ecam");if(!e)return;if(t.et==="va"&&t.L){let f=t.L.l.find(u=>(u.k==="alto"||u.k==="bajo")&&u.t>.3&&u.t<1.02)?.k||null,d=!!(t.msj&&ct()-t.msj[2]<1500);(f!==t.bar||d!==t.ms)&&(t.bar=f,t.ms=d,jg())}let n=e.getContext("2d"),s=1280,r=720;if(n.fillStyle="#12063a",n.fillRect(0,0,s,r),Hi.v.readyState<2)return;let o=Hi.ar,l=o*r,c=(s-l)/2;Hb(n,c,l,r),t.q=Sg(Hi.puntos(),o),t.X=c;let h=t.q;h&&t.et!=="camara"&&Gb(n,h,r,c,h.dentro?"#5dff6e":"#ffc928"),t.et==="lugar"&&(n.fillStyle="#ffffff55",n.fillRect(s*.3,r-46,s*.4,20),n.fillStyle="#5dff6e",n.fillRect(s*.3,r-46,s*.4*(t.bien||0),20))}function Gb(i,t,e,n,s,r){i.lineCap="round";for(let[a,o]of[[8,"#12063a55"],[0,null]])for(let l of t.l){let c=r?.includes(l);l.n==="torso"&&!c||(i.strokeStyle=o||(c?"#ff1f4b":s),i.globalAlpha=o?.6:.5,i.lineWidth=Math.max(5,(c?l.r*2:l.r*.5)*e)+a,i.beginPath(),i.moveTo(n+l.a[0]*e,l.a[1]*e),i.lineTo(n+l.b[0]*e+.1,l.b[1]*e),i.stroke())}i.globalAlpha=1}requestAnimationFrame(Yg);var mo=[["rosa","#ff2f92"],["aqua","#12b8aa"],["oro","#f5a300"],["vio","#7a45e8"]];function Wb(i){let t=i.G,e={mo:"globo",js:i.js,pts:i.pts,meta:0,et:i.et,bots:i.bots,orden:i.orden,eqg:i.eqg||null};return t?{...e,jk:i.jk,eq:t.eq.map((n,s)=>({m:n.m,inf:t.infla(n),ata:t.amarra(n),n:n.n,ev:n.ev&&[n.ev.t,n.ev.k],c:s}))}:e}function If(i){if(!i)return;i.t==="bien"?O.bien():i.t==="pum"?O.pum():O.chico();let t=v.F;for(let e of t.G.eq)for(let n of e.m)t.pts[n]=e.n;ot()}function Jg(i,t){let e=v.F.G,n=e.de(i),s=n?.l,r=e.toca(i,t);r?If(r):n&&n.l!==s&&ct()-(v.F.ts||0)>70&&(v.F.ts=ct(),O.sopla(n.l/100))}async function qb(i,t){i.bots={};let e=Object.keys(v.jug).filter(En).length,n=i.js.length>2&&i.js.length%2?hh(e+1).at(-1):null;n&&(i.bots[n]={n:H(n).n,im:Ge(H(n),"neutral")});let s=i.G=new sh(Tg(i.js,n));window.JGG=s,i.tap={},i.jk=Math.random().toString(36).slice(2,7),v.f="globo",i.lt=60;let r=(u,m)=>{i.et=u,m&&(i.lt=m),v.lim=m?ct()+m*1e3*Wt:0,ot()};r("equipos",0),await dt(4200,t),r("juega",60),O.toca("silbato",.4);let a=s.eq.some(u=>u.m.length>1),o=new Map,l=u=>u in i.bots||H(u)?.bot||Be(u),c=ct(),h=!a,f=()=>{let u=ct(),m=Math.min(.3,(u-c)/1e3);c=u,s.paso(m),!h&&v.lim&&v.lim-u<3e4*Wt&&(h=!0,s.cambia(),i.cam=1,O.toca("silbato",.4),ot(),setTimeout(()=>{i.cam=0,v.F===i&&Zr()},2200));for(let x of s.eq){let g=o.get(x)||{u:0,k:-1};if(o.set(x,g),g.k!==x.k&&(g.k=x.k,g.v=x.min+3+Math.random()*(Math.random()<.12?30:13)),l(s.infla(x)))for(g.u+=m*6.3;g.u>1;)g.u--,(x.l<g.v||x.m.length>1)&&Jg(s.infla(x),1);l(s.amarra(x))&&x.l>=g.v&&If(s.ata(s.amarra(x)))}};await te(()=>(f(),!Jn(i).length),6e4,t),!s.gana()&&Jn(i).length&&(r("empate",0),i.et="juega",i.emp=1,ot(),c=ct(),await te(()=>(f(),s.gana()),25e3,t));let d=s.gana()||s.orden().sort((u,m)=>m.n-u.n||u.pum-m.pum)[0];return i.eqg=d.m,i.emp=0,i.rank=[d,...s.orden().filter(u=>u!==d)].flatMap(u=>u.m),O.toca("silbato",.5),r("fin",0),await dt(2600,t),d.m.find(u=>H(u))}var $b=()=>{let i=v.F,t=i.G;return`<div class="feria"></div><div class="geq g${t.eq.length}">${t.eq.map((n,s)=>`<div class="gco" style="--c:${mo[s][1]}"><div class="gnu" id="gn${s}"></div><div class="gzo"><img class="gme" id="gm${s}" src="g/meta.webp" alt=""><img class="ggl" id="gg${s}" src="g/${mo[s][0]}.webp" alt=""><div class="gbo"></div><div class="gev" id="ge${s}"></div></div><div class="gju" id="gj${s}"></div></div>`).join("")}</div><div class="gti"></div><div class="gav"></div>`};function Xb(){let i=v.F,t=i.G;if(!t||!gt(".geq"))return;let e=s=>s.map(r=>Rt(sn(r).n)).join(" y ");t.eq.forEach((s,r)=>{let a=s.m.length>1;Kt(gt("#gn"+r),`<span>${s.n}</span>`),Kt(gt("#gj"+r),s.m.map(l=>{let c=t.infla(s)===l;return`<div class="${c?"in":"am"}"><img src="${sn(l).im}" alt=""><b>${Rt(sn(l).n)}</b><em>${a?c?"Infla":"Amarra":"Infla y amarra"}</em></div>`}).join(""));let o=s.ev;Kt(gt("#ge"+r),o?`<i hidden>${o.k}</i>${o.t==="bien"?`<img class="sube" style="--k:${(.2+.8*o.l/100).toFixed(2)}" src="g/${mo[r][0]}.webp" alt=""><strong class="bi">\xA1Bien!</strong>`:o.t==="pum"?`<div class="tru">${Array.from({length:12},(l,c)=>`<u style="--a:${c*30}deg"></u>`).join("")}</div><strong>\xA1PUM!</strong>`:'<strong class="chi">Muy chiquito</strong>'}`:"")}),Kt(gt(".gti"),v.lim?'<div id="reloj"></div>':"");let n=i.eqg;Kt(gt(".gav"),i.et==="equipos"?`<div class="gfo"><h2>${t.eq[0].m.length>1?"\xA1Estas son las parejas!":"\xA1Uno contra otro!"}</h2><div>${t.eq.map((s,r)=>`<p style="background:${mo[r][1]}">${s.m.map(a=>`<img src="${sn(a).im}" alt="">`).join("")}<b>${e(s.m)}</b></p>`).join("")}</div></div>`:i.et==="fin"?'<h2 class="gba">\xA1Tiempo!</h2>':i.emp?'<h2 class="gba ch">Empate. El siguiente globo gana</h2>':i.cam?'<h2 class="gba">\xA1Cambien!</h2>':"")}var $s=[0,0,0,0];function Zg(i){requestAnimationFrame(Zg),!(v.f!=="globo"||!v.F?.G)&&v.F.G.eq.forEach((t,e)=>{let n=gt("#gg"+e),s=gt("#gm"+e);if(!n)return;$s[e]=t.l<$s[e]-15?t.l:$s[e]+(t.l-$s[e])*.35;let r=l=>.2+.8*l/100,a=Math.max(0,($s[e]-t.max+13)/13),o=a>0?a*Math.sin(i*.06)*2.4:Math.sin(i*.002+e)*.8;n.style.transform=`scale(${r($s[e]).toFixed(3)}) rotate(${o.toFixed(2)}deg)`,n.style.filter=a>0?`saturate(${1+a}) brightness(${1+a*.18}) hue-rotate(${(-a*14).toFixed(0)}deg)`:"",n.style.opacity=t.esp>.15?0:1,s.style.transform=`scale(${r(t.min).toFixed(3)})`,s.classList.toggle("ya",$s[e]>=t.min)})}requestAnimationFrame(Zg);function jb(i){let t=i.X,e={mo:"escon",js:i.js,pts:i.pts,meta:i.meta,et:i.et,orden:i.orden};return t?{...e,n:t.r,bu:t.busca,esc:t.esc,ya:Object.keys(t.en),mio:t.en,ab:t.abiertos,q:t.quedan,ha:t.hallados,lug:i.lug,sal:i.et==="fin"?t.salvados:null}:e}async function Yb(i,t){let e=i.X=new jf(i.js,i.meta);i.pts=e.pts,window.JGX=e;let n=(s,r)=>{i.et=s,i.lt=r,v.lim=r?ct()+r*1e3*Wt:0,ot()};for(;;){let s=i.js.filter(a=>!Be(a));if(!Jn(i).length)return null;if(s.length<2)return hs(i)[0];e.nueva(s),i.lug=null,i.ve=0,i.pide=null,v.f="escon",O.zas(),n("lista",0),await dt(2600,t),O.listo(),n("esconde",20);for(let a of e.esc)H(a).bot&&setTimeout(()=>{let o=Object.keys(na);v.F===i&&i.et==="esconde"&&e.esconde(a,o[Math.floor(Math.random()*o.length)])&&ot()},(1200+Math.random()*3500)*Wt);for(await te(()=>e.esc.every(a=>e.en[a]||Be(a)),2e4,t),e.completa(),await dt(500,t);!e.acabo();){i.lug=null,i.ve=0,i.pide=null,n("busca",20),H(e.busca)?.bot&&setTimeout(()=>{let l=e.libres();v.F===i&&i.et==="busca"&&(i.pide=l[Math.floor(Math.random()*l.length)])},(1800+Math.random()*1600)*Wt),await te(()=>i.pide||Be(e.busca),2e4,t);let a=e.libres(),o=i.pide||a[Math.floor(Math.random()*a.length)];i.lug=o,O.zas(),n("abre",0),await dt(700,t);for(let l=0;l<2;l++)O.latido(),await dt(750,t);i.h=e.abre(o),i.ve=1,i.h.length?(O.bien(),O.toca("gol",.35)):O.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),ot(),await dt(i.h.length?3e3:2100,t)}e.cierra(),i.lug=null,i.ve=0,e.salvados.length?O.fanfarria():O.toca("uy",.7),n("fin",0),await dt(4800,t);let r=e.gana();if(r)return r}}var Jb=i=>{let t=na[i],e=2.35,n=Math.min(0,Math.max(160-160*e,80-t.x*e)),s=Math.min(0,Math.max(90-90*e,44-t.y*e));return{k:e,x:n,y:s,px:n+t.x*e,py:s+t.y*e}},Zb=()=>'<div class="emar"><div class="emapa"></div></div><div class="epines"></div><div class="ecab"></div><div class="etxt"></div><div class="ehay"></div><div class="egen"></div>';function Kb(){let i=v.F,t=i.X,e=gt(".emapa");if(!t||!e)return;let n=i.et==="abre"?Jb(i.lug):null,s=l=>Rt(H(l)?.n||""),r=t.busca,a=i.et==="fin";e.style.transform=n?`translate(${n.x}rem,${n.y}rem) scale(${n.k})`:"",gt(".epines").classList.toggle("va",!!n),Kt(gt(".epines"),n?"":Object.entries(na).map(([l,c])=>{let h=t.abiertos.includes(l),f=a?t.salvados.filter(u=>t.en[u]===l):[],d=t.hallados.filter(u=>t.en[u]===l);return`<div class="${h?"ab":""} ${f.length?"sa":""}" style="left:${c.x}rem;top:${c.y}rem">${f.length||d.length&&i.et!=="lista"?`<p>${(f.length?f:d).map(u=>`<img src="${Ge(H(u),f.length?"alegre":"triste")}" alt="">`).join("")}</p>`:""}<b>${h?Qb:""}${c.n}</b></div>`}).join("")),Kt(gt(".ecab"),`<div class="ern">Ronda ${t.r}</div>${["busca","abre"].includes(i.et)?`<div class="eop">${Array.from({length:t.quedan+t.abiertos.length},(l,c)=>`<img class="${c<t.quedan?"":"no"}" src="h/1f50e.webp" alt="">`).join("")}</div>`:""}${v.lim?'<div id="reloj"></div>':""}`);let o="";i.et==="esconde"?o=`<h2>\xA1Esc\xF3ndanse!</h2><p>Escojan su lugar en el celular. Busca <b>${s(r)}</b></p>`:i.et==="busca"?o=`<h2>\xBFD\xF3nde buscas, ${s(r)}?</h2><p>${t.quedan===1?"Te queda 1 oportunidad":`Te quedan ${t.quedan} oportunidades`}</p>`:a&&(o=`<h2>${t.salvados.length?`\xA1Se ${t.salvados.length===1?"salv\xF3":"salvaron"} ${t.salvados.map(s).join(", ").replace(/, ([^,]*)$/," y $1")}!`:`\xA1${s(r)} encontr\xF3 a todos!`}</h2>`),Kt(gt(".etxt"),o),Kt(gt(".ehay"),i.et==="lista"?`<div class="ebu"><img src="${ms(H(r))}" alt=""><h2>Busca ${s(r)}</h2></div>`:n?i.ve?`<div class="eha" style="left:${Math.min(125,Math.max(35,n.px))}rem;top:${n.py}rem">${i.h.map(l=>`<div><img src="${ms(H(l),"t")}" alt=""><b>${s(l)}</b></div>`).join("")||""}</div><h2 class="${i.h.length?"bi":""}">${i.h.length?"\xA1Te encontr\xE9!":"No hay nadie"}</h2>`:`<h2 class="pre">\xBFHay alguien en ${na[i.lug].en}?</h2>`:""),Kt(gt(".egen"),i.js.filter(l=>H(l)).map(l=>{let c=l===r||t.esc.includes(l),h=a?t.sumas[l]:0,f=l===r?"Busca":i.et==="esconde"?t.en[l]?"Listo":"":t.hallados.includes(l)?"Encontrado":"";return`<div class="${l===r?"bu":""} ${c?"":"mu"} ${t.hallados.includes(l)?"ha":""}"><img src="${Ge(H(l),t.hallados.includes(l)?"triste":h?"alegre":"neutral")}" alt=""><b>${s(l)}</b><strong>${i.pts[l]}</strong>${h?`<u>+${h}</u>`:""}${f?`<em>${f}</em>`:""}</div>`}).join(""))}var Qb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="5" fill="none"/></svg>',ki=i=>`h/${i}.webp`,sn=i=>v.F.bots?.[i]||{n:H(i)?.n||"",im:Ge(H(i),"neutral")},Xs=()=>v.F.C.humanos().filter(i=>!Be(i));function tS(i){let t=i.C,e={mo:"casa",js:i.js,pts:{},meta:0,bots:i.bots,et:i.et};if(!t)return e;let n={},s=!["pide","turno","revela"].includes(i.et);for(let r of t.gente){let a=t.esImp(r),o=t.mision,l=t.imps.length>1;n[r]={rol:a?1:0,dos:l?1:0,otro:a&&t.conocen?t.imps.filter(c=>c!==r):null,mis:o?.i===r?[o.t,o.x]:null,bl:s?t.blancos(r):[],se:a?t.semillas:0,ol:t.olio[r]||null,q:t.quedan[r],bu:a&&!t.conocen&&l?t.busco[r]||0:null,chat:a&&t.conocen&&l?t.chat.slice(-14):null}}return{...e,r:t.r,vida:t.vida,viv:t.vivos,at:t.at||[],pide:t.pide,k:i.k,tu:i.tu,in:i.in,ini:i.ini?1:0,res:i.res??null,sale:t.sale||{},sal:Object.keys(t.salta||{}),chicos:t.chicos?1:0,qui:Object.keys(t.quiere||{}),vot:Object.keys(t.voto||{}),pr:n,fin:i.et==="final"?{g:t.fin,imps:t.imps}:null}}function eS(i,t){let e=v.F,n=e.C;if(!n.gente.includes(i))return;let s=n.vivos.includes(i);if(t.q==="chat"){let r=String(t.t||"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,70);r&&n.esImp(i)&&n.conocen&&n.imps.length>1&&(n.chat.push({i,t:r}),n.chat.length>60&&n.chat.shift(),Bn());return}!s||t.r!==n.r||(t.q==="ini"&&e.et==="turno"&&e.tu===i&&t.k===e.k?e.ini||(e.ini=1,O.listo(),ot()):t.q==="res"&&e.et==="turno"&&e.tu===i&&t.k===e.k&&e.dado===null?e.dado=!!t.ok:t.q==="salta"&&e.et==="habla"?(n.salta[i]=1,O.boton(),ot()):t.q==="sino"&&e.et==="quieren"&&n.quiere[i]===void 0?(n.quiere[i]=t.x?1:0,O.boton(),ot()):t.q==="voto"&&e.et==="vota"?n.vota(i,t.x)&&(O.boton(),ot()):t.q==="oler"?n.oler(i)&&Bn():t.q==="sem"&&!["pide","turno","revela"].includes(e.et)?n.siembra(i,t.x)&&Bn():t.q==="busca"&&(n.busca(i,t.x),Bn()))}var nS=()=>Promise.all([Kf(),...Object.values(ps).map(i=>oi(ki(i.ico))),...["asco","susto"].map(i=>oi(ki("h-"+i))),oi("h/cuarto.webp"),oi(ki("2764")),oi(ki("1f494"))]);async function Kg(i,t){for(;;){let[e,n]=Hg(i,"casa"),s=v.F={modo:"casa",js:e,pts:{},meta:0,bots:n,et:"",msg:{},mal:{},tq:{},cara:"feliz"};v.listos={},v.g=null,v.f="intro",v.lim=ct()+3e4*Wt,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,O.musica("casa"),O.gente(0),O.zas(),ot(),await te(()=>e.every(l=>v.listos[l]||!Ze(H(l))||H(l).fuera),3e4,t),await Promise.race([nS(),dt(9e3,t)]),await dt(300,t);let r=s.C=new ed(e,Object.keys(n));window.JGC=r,v.f="casa",s.et="papel",v.lim=ct()+9e3*Wt,s.lt=9,ot(),O.tono([[262,.3,0],[311,.3,.3],[370,.6,.6]],"triangle",.2),await dt(9e3,t);let a=()=>{for(let l of r.humanos())Be(l)&&r.saca(l);return r.fin||!Xs().length},o=(l,c)=>{s.et=l,s.lt=c,v.lim=c?ct()+c*1e3*Wt:0,ot()};for(;!r.fin&&!a();){r.nueva(),Object.assign(s,{jui:null,nota:null,huele:null,v0:null,tu:null,k:null,res:null,cara:r.pide==="dormir"?"neutral":"triste"}),O.zas(),o("pide",0),await dt(3600,t);for(let[d,u]of r.at.entries()){for(let m=0;m<2&&!a();m++){if(!r.vivos.includes(u)){r.sale[u]="bien";break}let x=!r.gente.includes(u);Object.assign(s,{tu:u,in:m,ini:0,res:null,dado:null,buf:[],k:`${r.r}.${d}.${m}`}),O.zas(),o("turno",0),await dt(700,t),x?await sS(s,r,u,t):(await te(()=>s.ini||Be(u),9e3,t),s.ini||(s.ini=1,ot()),await te(()=>s.dado!==null||Be(u),36e3,t),await dt(250,t));let g=iS(u)?!0:!!s.dado,p=s.buf.at(-1);p&&s.buf.push([ct(),{...p[1],fin:g}]),s.res=g?1:0,s.v=1;let M=r.intento(u,g);if(g?O.bien():O.mal(),ot(),await dt(1900,t),!M)break}if(r.fin)break}if(r.fin||a())break;let l=r.resuelve();if(s.tu=null,s.k=null,s.cara=r.dano?"triste":"feliz",r.dano?O.latido():O.bien(),s.nota=r.dano?`Perdieron el juego. El h\xE1mster pierde ${r.dano===1?"un coraz\xF3n":r.dano+" corazones"}`:"\xA1Ganaron el juego!",r.cumplio&&(s.nota+=". Alguien cumpli\xF3 una misi\xF3n secreta"),o("revela",0),await dt(r.cumplio?3600:2700,t),r.fin||(s.nota=null,o("quieren",12),await te(()=>Xs().every(d=>r.quiere[d]!==void 0)||a(),12e3,t),r.fin))break;await dt(400,t);let c=Xs(),h=r.sospechan();if(s.dis=h===void 0?r.discuten(c):!!h,s.dis){if(r.daMision(c),e.length>1&&(o("habla",60),O.toca("silbato",.3),await te(()=>{let m=Xs();return m.filter(x=>r.salta[x]).length>m.length/2||a()},6e4,t),r.fin)||(O.zas(),h||(o("vota",35),await te(()=>Xs().every(m=>r.voto[m]!==void 0)||a(),35e3,t)),r.fin))break;await dt(500,t);let d=Xs(),u=r.juicio(d,h);s.votos=h?r.bots.filter(m=>m!==h&&r.vivos.includes(m)).map(m=>[m,h]):d.map(m=>[m,r.voto[m]??null]),s.jui=u.map(m=>({...m,v:0})),o("juicio",0),await dt(2400,t);for(let m of s.jui)m.v=1,s.cara=m.imp?"feliz":"triste",m.imp?(O.fanfarria(),O.toca("gol",.6)):(O.mal(),O.latido()),ot(),await dt(3e3,t);if(s.jui.listo=1,s.nota=[!u.length&&"No acusaron a nadie",r.cumplio&&"Alguien cumpli\xF3 una misi\xF3n secreta"].filter(Boolean).join(". ")||null,r.cumplio&&O.bien(),ot(),s.nota&&await dt(2400,t),s.nota=null,r.fin)break}else o("sigue",0),await dt(1500,t);let f=r.cierra();f&&(s.huele=f,s.cara="asco",O.apesta(),o("huele",0),await dt(4200,t))}if(!Xs().length&&!r.fin)return v.R?null:Ve();if(r.fin||="cui",go(r.gente.filter(l=>r.esImp(l)===(r.fin==="imp"))),s.cara=r.fin==="cui"?"feliz":"triste",s.et="final",s.nota=null,v.f="final",v.lim=0,r.fin==="cui"?(O.fanfarria(),O.toca("gol",.7)):(O.mal(),O.toca("uy",.8)),O.musica("menu"),ot(),await dt(1500,t),v.R)return await dt(7e3,t),r.todos.filter(l=>r.esImp(l)===(r.fin==="imp"));if(me=null,await te(()=>me,6e8,t),O.boton(),me!=="rev"||(i=vn().filter(l=>Ze(H(l))),!i.length))return Ve()}}var iS=i=>v.F.C.gente.includes(i)&&Be(i);async function sS(i,t,e,n){await dt(1300,n);let s=new Yf(t.pide,(t.r-1)/(gh-1)),r=new Jf(s,t.quiereBot(e));i.ini=1,ot();let a=ct();await te(()=>{let o=ct(),l=Math.min(1,(o-a)/1e3/Wt);for(a=o;l>0;l-=.016)r.paso(Math.min(.016,l)),s.paso(Math.min(.016,l));return i.buf=[[o,structuredClone(s.s)]],s.s.fin!==null},4e4,n),i.dado=s.s.fin===!0}function Qg(i){requestAnimationFrame(Qg);let t=v.F;if(v.f!=="casa"||t?.et!=="turno")return;let e=gt("#lreto");if(!e)return;let n=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));n&&e.width!==n&&(e.width=n,e.height=Math.round(n*1.1));let s=t.buf;if(!s?.length)return;let r=ct()-130,a=s.length-1;for(;a>0&&s[a][0]>r;)a--;let o=s[a],l=s[a+1];Qf(e.getContext("2d"),t.C.pide,l?Zf(o[1],l[1],Math.max(0,Math.min(1,(r-o[0])/(l[0]-o[0]||1)))):o[1],i/1e3)}requestAnimationFrame(Qg);function rS(){let i=v.F,t=i.C,e='<div class="cuarto"></div>';return t?i.et==="final"?`${e}${aS(i,t)}`:`${e}<div class="hmo"></div><div class="hcab"><div class="hro"></div><div class="hvi"></div></div><div class="hpide"></div><div class="htur"></div><canvas id="lreto" width="600" height="660"></canvas><div class="htxt"></div><div class="hgen"></div>`:e}var t0=i=>{let t=sn(i);return`<img src="${t.im}" alt=""><b>${Rt(t.n)}</b>`};function aS(i,t){let e=t.hist.map(n=>`<li><em>${n.r}</em><img src="${ki(ps[n.p].ico)}" alt="">${n.q.map(s=>`<span class="${s.m?"ma":""}">${Rt(sn(s.i).n)}</span>`).join("")}${n.a?.length?n.a.map(s=>`<small class="${s.imp?"si":""}">Acusaron a ${Rt(sn(s.x).n)}</small>`).join(""):""}${n.s?`<small>${Rt(sn(n.s).n)} apest\xF3</small>`:""}</li>`).join("");return`<div class="hmo fin"><img src="${ki("h-"+(t.fin==="cui"?"feliz":"triste"))}" alt=""></div><h2 class="ganador hfin">${t.fin==="cui"?"\xA1Salvaron al h\xE1mster!":"El h\xE1mster se escap\xF3"}</h2><div class="hera"><span>${t.imps.length>1?"Los impostores eran":"El impostor era"}</span>${t.imps.map(n=>`<div>${t0(n)}</div>`).join("")}</div><ol class="hhis">${e}</ol>${v.R?"":`<div class="bts">${Sn("fin","Revancha","oro","rev")}${Sn("fin","Men\xFA","","menu")}</div>`}`}function oS(){let i=v.F,t=i.C,e=gt(".hmo");if(!t||!e||i.et==="final")return;let n=t.vida,s=i.et==="turno";document.body.classList.toggle("enreto",s),Kt(e,`<img class="c-${i.cara}" src="${ki("h-"+i.cara)}" alt="">`),Kt(gt(".hro"),i.et==="papel"?"":`Ronda ${t.r} <small>de ${gh}</small>`),Kt(gt(".hvi"),Array.from({length:td},(c,h)=>`<img class="${h<n?"":"no"}" src="${ki(h<n?"2764":"1f494")}" alt="">`).join("")),Kt(gt(".hpide"),i.et==="pide"?`<img src="${ki(ps[t.pide].ico)}" alt=""><b>${ps[t.pide].t}</b>`:""),Kt(gt(".htur"),s?`<h2>Turno de ${Rt(sn(i.tu).n)}</h2><p>${ps[t.pide].n}</p>${i.res===null&&i.in?'<p class="ult">\xDAltimo intento</p>':""}`:"");let r=c=>c.map(h=>`<b>${Rt(sn(h).n)}</b>`).join(", ").replace(/, ([^,]*)$/," y $1"),a="",o=i.jui?.filter(c=>c.v).at(-1);i.et==="papel"?a="<h2>Mira tu celular en secreto</h2><p>Ah\xED dice si eres cuidador o impostor</p>":i.et==="pide"?a=`<h2>${ps[t.pide].n}</h2><p>Van uno por uno: ${r(t.at)}</p>`:s?a=i.res===null?i.ini?"":`<p>${t.gente.includes(i.tu)?"Toca Empezar en tu celular":"Se prepara"}</p>`:`<h2 class="${i.res?"bi":"ma"}">${i.res?"\xA1Lo logr\xF3!":i.in?"Fall\xF3 otra vez":"Fall\xF3. Le queda un intento"}</h2>`:i.et==="revela"?a=`<h2 class="${t.dano?"ma":"bi"}">${i.nota||""}</h2>`:i.et==="quieren"?a=`<h2>\xBFQuieren discutir?</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}`:"Voten s\xED o no en su celular"}</p>`:i.et==="habla"?a=`<h2>\xA1Discutan!</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}. `:""}Para votar ya, toquen Saltar</p>`:i.et==="vota"?a=`<h2>\xA1Voten!</h2><p>${t.chicos?"Pueden acusar a alguien o a nadie":"\xBFQui\xE9n es el impostor?"}</p>`:i.et==="juicio"?a=i.nota?`<h2>${i.nota}</h2>`:o?`<h2 class="${o.imp?"bi":"ma"}">${Rt(sn(o.x).n)} ${o.imp?"era impostor":"es inocente"}</h2>${o.imp?"":"<p>El h\xE1mster pierde un coraz\xF3n</p>"}`:i.jui?.length?`<h2>${t.chicos?i.jui.map(c=>`${Rt(sn(c.de).n)} acusa a ${Rt(sn(c.x).n)}`).join("<br>"):`Acusan a ${Rt(sn(i.jui[0].x).n)}`}</h2>`:"<h2>A ver los votos</h2>":i.et==="sigue"?a="<h2>No quieren discutir</h2>":i.et==="huele"&&(a=`<h2 class="ma">\xA1${Rt(sn(i.huele).n)} apesta!</h2><p>Ten\xEDa una semilla podrida en la mochila. Queda fuera</p>`),Kt(gt(".htxt"),a+(v.lim?'<div id="reloj"></div>':""));let l=Object.fromEntries(i.et==="juicio"&&i.votos||[]);Kt(gt(".hgen"),t.todos.map(c=>{let h=t.vivos.includes(c),f=t.descubiertos.includes(c),d=h&&["pide","turno","revela","quieren","habla","vota"].includes(i.et)&&t.at?.includes(c),u=d&&i.et!=="pide"&&t.sale[c],m=h&&t.gente.includes(c)&&(i.et==="habla"&&t.salta[c]||i.et==="quieren"&&t.quiere[c]!==void 0||i.et==="vota"&&t.voto[c]!==void 0),x=l[c],g=i.et==="juicio"?i.votos.filter(p=>p[1]===c).length:0;return`<div class="${h?"":"mu"} ${d?"at":""} ${s&&i.tu===c?"tu":""} ${u==="mal"?"fa":""} ${g?"co":""} ${i.huele===c?"ap":""}">${t0(c)}${f?'<em class="im">Impostor</em>':h?m?`<em class="li">${i.et==="habla"?"Saltar":"Listo"}</em>`:u?`<em class="${u==="mal"?"im":"li"}">${u==="mal"?"Fall\xF3":"Lo logr\xF3"}</em>`:"":"<em>Fuera</em>"}${g?`<strong>${g}</strong>`:""}${x!=null&&!t.chicos?`<small>${x==="nadie"?"Nadie":`Vot\xF3: ${Rt(sn(x).n)}`}</small>`:""}</div>`}).join(""))}async function lS(i,t,e){go(i.eqg||[t]);let n=[t,...(i.rank||hs(i)).filter(a=>a!==t)].filter(a=>H(a));i.orden=n,v.g=t,v.f="podio",v.lim=0,Pf();let s=H(t),r=n.slice(0,3);tt.letrero(`${ae(s.c).n} gana`),tt.vitrina(r.map(H),0),[[-1.1,5.4],[-4,4.2],[1.7,4.2]].forEach(([a,o],l)=>tt.actores[l]?.g.position.set(a,0,o)),tt.actores.forEach((a,o)=>{a.g.rotation.y=0,o&&(a.clip("idle"),a.cara("neutral"))}),tt.camara([-.8,1.7,13.6],[0,1.9,4.5],0,36),tt.camara([.6,2.1,12.8],[0,1.9,4.5],7,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...ae(s.c).c,"#ffc928","#ffffff"]),O.fanfarria(),O.toca("gol",.6),O.musica("menu"),ot(),await dt(1200,e)}var Ig=i=>`<div class="puntos p${i.js.length}">${i.js.map((t,e)=>{let n=H(t),s=i.modo==="garra"?mh[e][1]:ae(n.c).c[0];return`<div class="pt ${Ze(n)&&!n.fuera?"":"off"} ${i.gan?.i===t?"gana":""} ${i.mal[t]&&i.et==="juega"?"mal":""}" style="--c:${s}"><img src="${Ge(n,i.gan?.i===t?"alegre":"neutral")}" alt=""><b>${Rt(n.n)}</b><div>${Array.from({length:i.meta},(r,a)=>`<i class="${a<i.pts[t]?"g":""}">${i.pre?.[t][a]?`<img src="p/${i.pre[t][a]}-m.webp" alt="">`:""}</i>`).join("")}</div></div>`}).join("")}</div>`,cS={garra:["Desliza el dedo para mover tu garra y toca Bajar.","Agarra solo peluches con el borde de tu color. Si no quedas bien al centro, se caen.","Gana el primero con 3."],pista:["Aqu\xED sale una pista. En tu celular salen 12 animales.","Toca uno que cumpla la pista antes que los dem\xE1s. Si fallas, esperas 2 segundos.","Gana el primero con 5."],campana:["En tu turno tiras una carta. Tapa la que ten\xEDas antes.","Si en la mesa se ven exactamente 5 de una fruta, toca la campana. El primero se lleva todo.","Si tocas y no hab\xEDa 5, das una carta a cada quien. Sin cartas quedas fuera."],galleta:["Todos duermen y el ladr\xF3n le roba las galletas a uno. Ese ya no juega.","La abuelita puede salvar a alguien. Nadie sabe qui\xE9n es qui\xE9n.","En la ma\xF1ana platican y el detective decide qui\xE9n es el ladr\xF3n."],laber:["Pon tu celular acostado: de un lado el joystick y del otro los botones.","Agarra las cajitas sorpresa. Cada una trae un poder.","Son 3 carreras. Mientras mejor lugar, m\xE1s puntos."],dibuja:["A uno le sale una palabra secreta y tiene 15 segundos para dibujarla.","Los dem\xE1s escriben qu\xE9 es en su celular. El primero que le atina gana 1 punto.","El que dibuj\xF3 tambi\xE9n gana 1. Gana quien llegue a 6."],esquiva:["Ponte frente a la c\xE1mara: tu personaje copia tus movimientos.","Esquiva los pasteles. Ag\xE1chate con el palo de arriba y salta el de abajo.","Los dem\xE1s avientan pasteles desde su celular. Si te atinan, ganan 5 puntos."],globo:["Tienen 1 minuto. El equipo que haga m\xE1s globos gana.","Uno infla tocando muy r\xE1pido y el otro amarra. Luego cambian.","Am\xE1rrenlo cuando pase la rayita. Si se pasan, \xA1truena!"],escon:["Uno busca y los dem\xE1s escogen d\xF3nde esconderse en su celular.","El que busca tiene pocas oportunidades y gana 1 punto por cada encontrado.","Si no te encuentran ganas 2 puntos. Gana quien llegue a 10."],casa:["Cuiden al h\xE1mster con un juego distinto en cada ronda. Van uno por uno.","Cada quien puede fallar una vez. Si falla dos, se pierde un coraz\xF3n.","El impostor falla a prop\xF3sito. \xA1Desc\xFAbranlo!"]};function hS(){let i=v.F;if(v.f==="intro")return`<h2 class="ganador intro">${rb[i.modo]}</h2><ol class="pasos">${cS[i.modo].map(t=>`<li>${t}</li>`).join("")}</ol><div class="listos">${i.js.map((t,e)=>`<div class="${v.listos[t]?"si":""}" style="--c:${i.modo==="garra"?mh[e][1]:ae(H(t).c).c[0]}"><img src="${Ge(H(t),v.listos[t]?"alegre":"neutral")}" alt=""><b>${Rt(H(t).n)}</b><span>${v.listos[t]?"Listo":"Toca Listo"}</span></div>`).join("")}</div>`;if(i.modo==="galleta"&&(v.f==="galleta"||v.f==="final"))return vb();if(v.f==="casa"||v.f==="final")return rS();if(v.f==="laber")return Ib();if(v.f==="dibuja")return Eb();if(v.f==="esquiva")return Vb();if(v.f==="globo")return $b();if(v.f==="escon")return Zb();if(v.f==="campana")return db(i);if(v.f==="garra")return Ig(i)+(v.lim?"":'<p class="reglas des">Empate. El siguiente peluche gana</p>');if(v.f==="pista"){let t=i.gan;return`${Ig(i)}${i.et==="lista"?`<div class="ronda1">Ronda ${i.n}</div>`:i.et==="juega"?`<div id="reloj"></div><div class="pista"><span>${Rt(i.txt)}</span></div><p class="reglas">Toca el animal en tu celular</p>`:`<div class="pista arriba"><span>${Rt(i.txt)}</span></div><div class="retrato"><img src="p/${t?t.a:i.si[0]}.webp" alt=""></div><div class="hallado"><b>${ph[t?t.a:i.si[0]]}</b><span>${t?`Punto para ${Rt(H(t.i).n)}`:"Se acab\xF3 el tiempo"}</span></div>`}`}return`<h2 class="ganador" style="--c:${ae(H(v.g).c).c[0]}">${i.eqg?.length>1?`\xA1Ganan ${i.eqg.map(t=>Rt(sn(t).n)).join(" y ")}!`:`\xA1Gana ${Rt(H(v.g).n)}!`}</h2><ol class="lugares">${i.orden.filter(t=>H(t)).map(t=>`<li><b>${Rt(H(t).n)}</b><span>${i.pts[t]}</span></li>`).join("")}</ol>${v.R?"":`<div class="bts">${Sn("fin","Revancha","oro","rev")}${Sn("fin","Men\xFA","","menu")}</div>`}`}function cs(i,t=""){let e=gt("#gran");e.className=t,e.innerHTML=i?`<span>${i}</span>`:""}var uS=(i,t="")=>`<div class="ficha ${Ze(i)?"":"off"} ${t}" style="--c:${ae(i.c).c[0]};--d:${ae(i.c).c[1]}"><img src="${ms(i)}" alt=""><b>${Rt(i.n)}</b>${ta(i.c)}${Ze(i)?"":"<small>Sin conexi\xF3n</small>"}</div>`,Ef=i=>`<div class="qr ${i?"chica":""}"><div class="qrc">${v.qr||""}</div><div>${i?"Escanea para entrar":`<strong>Escanea para entrar</strong><span>o abre ${Rt(Af.replace(/^https?:\/\//,"").replace(/\/$/,""))}<br>con el c\xF3digo <em>${v.cod}</em></span>`}</div></div>`;function fS(i){let t=e=>{let n=H(i[e]),s=Math.max(i.tiros,i.r[e].length+(fa(i)?1:0)),r=Math.max(0,Math.max(i.r.a.length,i.r.b.length)-i.tiros+(fa(i)?1:0)),a=[];for(let o=r;o<r+i.tiros;o++){let l=i.r[e][o];a.push(`<i class="${l===!0?"g":l===!1?"x":o===i.r[e].length&&i.turno===e&&v.f==="turno"?"ya":""}">${l===!0?ia.gol:l===!1?ia.no:""}</i>`)}return`<div class="eq ${e}" style="--c:${ae(n.c).c[0]}">${ta(n.c)}<div><b>${Rt(n.n)}</b><div class="tiros">${a.join("")}</div></div><strong>${$i(i,e)}</strong></div>`};return`<div class="marca">${t("a")}${t("b")}</div>`}function dS(i){let t=i.rondas[0].length,e=Lo(i),n=(s,r,a,o)=>{let l=s&&H(s);return`<div class="lj ${r.g&&r.g!==s?"pierde":""} ${r.g&&r.g===s?"gana":""}" ${l?`style="--c:${ae(l.c).c[0]}"`:""}>${l?`<img src="${ms(l)}" alt=""><b>${Rt(l.n)}</b>${ta(l.c)}`:a===0&&!s?'<b class="vac">Pase directo</b>':'<b class="vac">Por definir</b>'}</div>`};return`<div class="llave n${t}">${i.rondas.map((s,r)=>`<div class="ronda"><h3>${Vh(i,r)}</h3><div class="duelos">${s.map((a,o)=>`<div class="duelo ${e&&e.r===r&&e.k===o?"ya":""}">${n(a.a,a,r,o)}${n(a.b,a,r,o)}</div>`).join("")}</div></div>`).join("")}</div>`}var Sn=(i,t,e="",n="")=>`<button data-a="${i}" data-v="${n}" class="bt ${e}">${t}</button>`;function Zr(){if(!fo)return;document.body.dataset.f=v.f;let i=vn(),t=v.m,e="";if(v.f==="sala"){let n=H(ls()),s=i.length>0;e=`<h1 class="logo">Jueguitos</h1><button data-a="jugar" data-v="torneo" class="lado iz ${s?"":"no"}">${ia.copa}<span>Torneo de penales</span><small>${i.length>2?`${i.length} jugadores`:"Con bots"}</small></button><button data-a="abre" data-v="1" class="carta penales gran ${i.length?"":"no"}"><img class="g1" src="g/aqua.webp" alt=""><img class="g2" src="p/buho-m.webp" alt=""><img class="g3" src="p/panda-m.webp" alt=""><img class="g4" src="p/campana.webp" alt=""><img src="i/portada.webp" alt=""><span>Juegos</span></button><button data-a="jugar" data-v="rey" class="lado de ${s?"":"no"}"><img src="h/1f451.webp" alt=""><span>Rey de los Jueguitos</span><small>Torneo de juegos</small></button><p class="aviso">${n?`<b>${Rt(n.n)}</b> ${v.gano===n.id?"gan\xF3 y escoge el siguiente juego":"elige el juego en su celular"}`:"Esperando al primer jugador"}</p><div class="base">${Ef()}<div class="fichas">${Array.from({length:Kr},(r,a)=>i[a]?uS(H(i[a]),i[a]===ls()?"jefe":""):'<div class="ficha vacia"></div>').join("")}</div></div>`,v.mj&&(e+=`<div class="mju"><h2>Juegos</h2><div id="nbo"></div><button data-a="abre" data-v="0" class="bt mre">Regresar</button><div class="cua">${_o.map((r,a)=>`<button data-a="jugar" data-v="${r.id}" class="${i.length>=r.min?"":"no"}" style="background:${r.c};animation-delay:${a*.03}s"><img src="${r.im}" alt=""><span>${r.n}</span></button>`).join("")}</div></div>`)}else if(v.F&&["intro","garra","pista","campana","casa","escon","globo","esquiva","dibuja","galleta","laber","final","podio"].includes(v.f))e=hS();else if(v.R&&["cuantos","sorteo","tabla","rey"].includes(v.f))e=Ub();else if(v.f==="llave"){let n=v.prox;e=`<h2 class="tit">${v.nr}</h2><p class="sub">Siguen <b>${Rt(H(n.a).n)}</b> y <b>${Rt(H(n.b).n)}</b></p>${dS(v.T)}${Ef(1)}`}else if(v.f==="versus"){let n=(s,r)=>`<div class="vs ${r}" style="--c:${ae(H(s).c).c[0]}"><b>${Rt(H(s).n)}</b><span>${ta(H(s).c)}${ae(H(s).c).n}</span><em class="${v.listos[r]?"si":""}">${v.listos[r]?"Listo":"Toca Listo en tu celular"}</em></div>`;e=`${v.T?`<h2 class="tit chico">${v.nr}</h2>`:""}${n(t.a,"a")}<div class="contra">VS</div>${n(t.b,"b")}<p class="reglas">Uno elige d\xF3nde tira y el otro d\xF3nde se lanza. Si eligen el mismo lugar, es atajada.</p>`}else if(["turno","tiro","res"].includes(v.f)){let n=t.turno,s=v.f==="res"?v.u.t:t[n],r=v.f==="res"?v.u.d:t[ah(n)],a=oh(s),o=ah(a),l=Object.values(v.pron),c=l.filter(Boolean).length;e=fS(t),v.f==="turno"&&(e+=`<div id="reloj"></div><div class="papeles"><div class="tira ${v.sel[a]?"si":""}"><small>Tira</small><b>${Rt(H(s).n)}</b><span>${v.sel[a]?"Listo":"Eligiendo"}</span></div><div class="ataja ${v.sel[o]?"si":""}"><small>Ataja</small><b>${Rt(H(r).n)}</b><span>${v.sel[o]?"Listo":"Eligiendo"}</span></div></div>${l.length?`<p class="pron">El p\xFAblico: <b>${c}</b> ${c===1?"dice":"dicen"} gol, <b>${l.length-c}</b> ${l.length-c===1?"dice":"dicen"} atajada</p>`:""}`)}else if(v.f==="fin"){let n=H(v.g),s=H(t.a===v.g?t.b:t.a),r=oh(v.g);e=`<h2 class="ganador" style="--c:${ae(n.c).c[0]}">\xA1Gana ${Rt(n.n)}!</h2><div class="res">${v.wo?`${Rt(s.n)} se fue`:`${$i(t,r)} a ${$i(t,ah(r))}`}</div>${v.T?'<p class="reglas">Pasa a la siguiente ronda</p>':`<div class="bts">${Sn("fin","Revancha","oro","rev")}${v.haySig?Sn("fin",`Sigue ${Rt(H(v.cola.find(a=>a!==s.id))?.n||"la reta")}`,"rosa","sig"):""}${Sn("fin","Men\xFA","","menu")}</div>${Ef(1)}`}`}else if(v.f==="campeon"){let n=H(v.g);e=`<h2 class="ganador camp" style="--c:${ae(n.c).c[0]}">${Rt(n.n)}<small>Campe\xF3n del torneo</small></h2><div class="bts">${Sn("fin","Otro torneo","oro","rev")}${Sn("fin","Men\xFA","","menu")}</div>`}Kt(gt("#ui"),e),gt("#nbo")&&Kt(gt("#nbo"),cd(v.cfg.bots??-1)),v.f==="campana"&&pb(),v.f==="casa"&&oS(),v.f==="escon"&&Kb(),v.f==="globo"&&Xb(),v.f==="esquiva"&&jg(),v.f==="dibuja"&&wb(),v.f==="laber"&&Lb(),v.F?.modo==="galleta"&&v.f!=="intro"&&xb(),Kt(gt("#panel"),zi?rd(v.cfg,{terminar:v.f!=="sala"}):""),gt("#panel").hidden=!zi,gt("#red").hidden=Ug}var wf=-1;function pS(){let i=gt(".crono");if(i&&v.F?.fin){let s=Math.max(0,Math.ceil((v.F.fin-ct())/1e3));Kt(i,`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`)}let t=gt("#reloj");if(!t||v.f!=="turno"&&v.f!=="pista"&&v.f!=="casa"&&v.f!=="escon"&&v.f!=="globo"&&v.f!=="dibuja"&&v.f!=="galleta"&&v.f!=="laber"&&v.f!=="esquiva"){wf=-1;return}let e=Math.max(0,v.lim-ct())/1e3/Wt,n=Math.ceil(e);n!==wf&&(wf=n,t.innerHTML=`<b>${n}</b>`,t.className=n<=3?"urge":"",n<=3&&n>0&&O.tic(n===1)),t.style.setProperty("--q",e/(v.f==="pista"?12:v.f==="casa"||v.f==="escon"||v.f==="globo"||v.f==="dibuja"||v.f==="galleta"||v.f==="laber"||v.f==="esquiva"?v.F.lt:v.cfg.seg))}async function C2(){document.body.className="tele",ld(),document.body.innerHTML=`<canvas id="c"></canvas><canvas id="c2"></canvas><div id="velo"></div><main id="ui"></main><div id="burbujas"></div><div id="gran"></div><button id="eng" data-a="ajustes" aria-label="Ajustes">${ia.engrane}</button><div id="red" hidden>Conectando con los celulares\u2026</div><div id="panel" hidden></div><div id="ini"><h1 class="logo">Jueguitos</h1><button class="bt oro" data-a="empezar" disabled>Cargando <span id="pc">0</span> %</button><p>Con sonido y en pantalla completa</p></div>`;let i=()=>document.documentElement.style.fontSize=Math.min(innerWidth/160,innerHeight/90)+"px";addEventListener("resize",i),i();let t=$1("jgt");if(t?.cod){Object.assign(v,{cod:t.cod,jug:t.jug,orden:t.orden,cfg:{...vh,...t.cfg},instr:t.instr}),ch();for(let c of v.orden)H(c)?.fuera&&delete v.jug[c];v.orden=v.orden.filter(c=>H(c))}else v.cod=nd();Af=location.origin+location.pathname.replace(/index\.html$/,"");let e=location.search;v.qr=await Dg.default.toString(Af+(/local/.test(e)?e:"")+"#"+v.cod,{type:"svg",margin:1,errorCorrectionLevel:"M",color:{dark:"#12063aff",light:"#ffffffff"}}),document.addEventListener("click",c=>{let h=c.target.closest("[data-a]");if(!h||h.disabled)return;let f=h.dataset.a,d=h.dataset.v;if(f==="empezar")return Lg();if(f==="ajustes"&&(zi=!zi),f==="cerrar"&&(zi=!1),f==="cfg")return Og(h.dataset.k,ad(h.dataset.k,d));if(f==="jugar")return Fg(d);if(f==="bots")return zg(d);if((f==="fin"||f==="seguir")&&(me=d||f),f==="cuantos"&&$g(+d),f==="abre"&&v.f==="sala")return v.mj=+d,O.boton(),ot();if(f==="quien"&&v.f==="esquiva"&&v.F.et==="quien"&&(v.F.quien=d),f==="menu")return Ve();O.boton(),Zr()}),addEventListener("keydown",c=>{c.key==="Escape"&&zi&&(zi=!1,Zr()),c.key==="Enter"&&!fo&&Lg()});let n;addEventListener("mousemove",()=>{document.body.classList.remove("quieto"),clearTimeout(n),n=setTimeout(()=>document.body.classList.add("quieto"),3e3)}),Tf=await id(v.cod,"tele",Y1,c=>{Ug=c,Bn(),Zr()}),window.JGT={S:v,get E(){return tt},red:Tf,son:O},setInterval(()=>{ct()-Ng>1400&&Bn()},300),setInterval(pS,60);let s="";setInterval(()=>{let c=vn().map(h=>Ze(H(h))).join();if(c!==s&&(s=c,ot()),v.f==="sala")for(let h of vn())ct()-H(h).visto>9e4&&Rf(h)},1e3);try{await Promise.all([document.fonts.load("40px Anton"),document.fonts.load('italic 700 20px "Barlow Condensed"')]),await fg("elenco.pak?v=2",c=>{let h=gt("#pc");h&&(h.textContent=Math.round(c*95))}),tt=new kc(gt("#c"),v.cfg.cal==="auto"?"alta":v.cfg.cal)}catch(c){console.error(c),gt("#ini").innerHTML='<h1 class="logo">Jueguitos</h1><p>No se pudo abrir el estadio. Actualiza Chrome o prueba en otra computadora.</p>';return}tt.camara([0,4.2,15],[0,4.4,0],0,46),tt.b.visible=!1,tt.correr();let r=gt("#ini button");r.disabled=!1,r.textContent="Empezar",r.focus();let a=0,o=null,l=!1;setInterval(()=>{let c=tt.mediaFps();if(!(v.cfg.cal!=="auto"||document.hidden||!fo||l)){if(o){if(o.salta-- >0)return;c<o.f*1.15&&o.f>24&&(tt.calidad(o.q),l=!0),o=null,a=0;return}c<36?++a>=2&&tt.q!=="baja"&&(o={f:c,q:tt.q,salta:1},tt.calidad(tt.q==="alta"?"media":"baja")):a=0}},2500)}function Lg(){fo||!tt||(fo=!0,O.vol(v.cfg.mus/10,v.cfg.efe/10),O.abrir(),O.boton(),/local|ventana/.test(location.search)||document.documentElement.requestFullscreen?.().catch(()=>{}),ud(),gt("#ini").remove(),Bg(),lh(0).then(()=>lh(1)))}export{C2 as tele};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
