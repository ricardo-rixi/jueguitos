import{A as ef,B as nf,C as sf,D as rf,E as af,G as Ic,H as of,I as lf,J as cf,L as hf,M as Pc,N as uf,O as ff,P as df,Q as Bt,R as St,S as ne,T as Wi,U as ln,V as pf,W as mf,X as Sr,a as ge,b as ig,c as Ac,d as za,e as fe,f as Mr,g as qu,h as $u,j as Cc,k as Xu,l as ju,m as Rc,n as Yu,q as Ju,s as Zu,t as Ku,u as ka,v as Qu,w as br,x as Va,y as tf,z as Gi}from"./chunk-MAMW4JYE.js";var _f=ge((Lb,gf)=>{gf.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var vi=ge(qi=>{var Lc,sg=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];qi.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};qi.getSymbolTotalCodewords=function(t){return sg[t]};qi.getBCHDigit=function(i){let t=0;for(;i!==0;)t++,i>>>=1;return t};qi.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');Lc=t};qi.isKanjiModeEnabled=function(){return typeof Lc<"u"};qi.toSJIS=function(t){return Lc(t)}});var Ha=ge(Tn=>{Tn.L={bit:1};Tn.M={bit:0};Tn.Q={bit:3};Tn.H={bit:2};function rg(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return Tn.L;case"m":case"medium":return Tn.M;case"q":case"quartile":return Tn.Q;case"h":case"high":return Tn.H;default:throw new Error("Unknown EC Level: "+i)}}Tn.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};Tn.from=function(t,e){if(Tn.isValid(t))return t;try{return rg(t)}catch{return e}}});var yf=ge((Nb,xf)=>{function vf(){this.buffer=[],this.length=0}vf.prototype={get:function(i){let t=Math.floor(i/8);return(this.buffer[t]>>>7-i%8&1)===1},put:function(i,t){for(let e=0;e<t;e++)this.putBit((i>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),i&&(this.buffer[t]|=128>>>this.length%8),this.length++}};xf.exports=vf});var bf=ge((Bb,Mf)=>{function wr(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}wr.prototype.set=function(i,t,e,n){let s=i*this.size+t;this.data[s]=e,n&&(this.reservedBit[s]=!0)};wr.prototype.get=function(i,t){return this.data[i*this.size+t]};wr.prototype.xor=function(i,t,e){this.data[i*this.size+t]^=e};wr.prototype.isReserved=function(i,t){return this.reservedBit[i*this.size+t]};Mf.exports=wr});var Sf=ge(Ga=>{var ag=vi().getSymbolSize;Ga.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,n=ag(t),s=n===145?26:Math.ceil((n-13)/(2*e-2))*2,r=[n-7];for(let a=1;a<e-1;a++)r[a]=r[a-1]-s;return r.push(6),r.reverse()};Ga.getPositions=function(t){let e=[],n=Ga.getRowColCoords(t),s=n.length;for(let r=0;r<s;r++)for(let a=0;a<s;a++)r===0&&a===0||r===0&&a===s-1||r===s-1&&a===0||e.push([n[r],n[a]]);return e}});var Tf=ge(Ef=>{var og=vi().getSymbolSize,wf=7;Ef.getPositions=function(t){let e=og(t);return[[0,0],[e-wf,0],[0,e-wf]]}});var Af=ge(ye=>{ye.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var $i={N1:3,N2:3,N3:40,N4:10};ye.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};ye.from=function(t){return ye.isValid(t)?parseInt(t,10):void 0};ye.getPenaltyN1=function(t){let e=t.size,n=0,s=0,r=0,a=null,o=null;for(let l=0;l<e;l++){s=r=0,a=o=null;for(let c=0;c<e;c++){let h=t.get(l,c);h===a?s++:(s>=5&&(n+=$i.N1+(s-5)),a=h,s=1),h=t.get(c,l),h===o?r++:(r>=5&&(n+=$i.N1+(r-5)),o=h,r=1)}s>=5&&(n+=$i.N1+(s-5)),r>=5&&(n+=$i.N1+(r-5))}return n};ye.getPenaltyN2=function(t){let e=t.size,n=0;for(let s=0;s<e-1;s++)for(let r=0;r<e-1;r++){let a=t.get(s,r)+t.get(s,r+1)+t.get(s+1,r)+t.get(s+1,r+1);(a===4||a===0)&&n++}return n*$i.N2};ye.getPenaltyN3=function(t){let e=t.size,n=0,s=0,r=0;for(let a=0;a<e;a++){s=r=0;for(let o=0;o<e;o++)s=s<<1&2047|t.get(a,o),o>=10&&(s===1488||s===93)&&n++,r=r<<1&2047|t.get(o,a),o>=10&&(r===1488||r===93)&&n++}return n*$i.N3};ye.getPenaltyN4=function(t){let e=0,n=t.data.length;for(let r=0;r<n;r++)e+=t.data[r];return Math.abs(Math.ceil(e*100/n/5)-10)*$i.N4};function lg(i,t,e){switch(i){case ye.Patterns.PATTERN000:return(t+e)%2===0;case ye.Patterns.PATTERN001:return t%2===0;case ye.Patterns.PATTERN010:return e%3===0;case ye.Patterns.PATTERN011:return(t+e)%3===0;case ye.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case ye.Patterns.PATTERN101:return t*e%2+t*e%3===0;case ye.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case ye.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}ye.applyMask=function(t,e){let n=e.size;for(let s=0;s<n;s++)for(let r=0;r<n;r++)e.isReserved(r,s)||e.xor(r,s,lg(t,r,s))};ye.getBestMask=function(t,e){let n=Object.keys(ye.Patterns).length,s=0,r=1/0;for(let a=0;a<n;a++){e(a),ye.applyMask(a,t);let o=ye.getPenaltyN1(t)+ye.getPenaltyN2(t)+ye.getPenaltyN3(t)+ye.getPenaltyN4(t);ye.applyMask(a,t),o<r&&(r=o,s=a)}return s}});var Uc=ge(Dc=>{var xi=Ha(),Wa=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],qa=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Dc.getBlocksCount=function(t,e){switch(e){case xi.L:return Wa[(t-1)*4+0];case xi.M:return Wa[(t-1)*4+1];case xi.Q:return Wa[(t-1)*4+2];case xi.H:return Wa[(t-1)*4+3];default:return}};Dc.getTotalCodewordsCount=function(t,e){switch(e){case xi.L:return qa[(t-1)*4+0];case xi.M:return qa[(t-1)*4+1];case xi.Q:return qa[(t-1)*4+2];case xi.H:return qa[(t-1)*4+3];default:return}}});var Cf=ge(Xa=>{var Er=new Uint8Array(512),$a=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)Er[e]=t,$a[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)Er[e]=Er[e-255]})();Xa.log=function(t){if(t<1)throw new Error("log("+t+")");return $a[t]};Xa.exp=function(t){return Er[t]};Xa.mul=function(t,e){return t===0||e===0?0:Er[$a[t]+$a[e]]}});var Rf=ge(Tr=>{var Nc=Cf();Tr.mul=function(t,e){let n=new Uint8Array(t.length+e.length-1);for(let s=0;s<t.length;s++)for(let r=0;r<e.length;r++)n[s+r]^=Nc.mul(t[s],e[r]);return n};Tr.mod=function(t,e){let n=new Uint8Array(t);for(;n.length-e.length>=0;){let s=n[0];for(let a=0;a<e.length;a++)n[a]^=Nc.mul(e[a],s);let r=0;for(;r<n.length&&n[r]===0;)r++;n=n.slice(r)}return n};Tr.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let n=0;n<t;n++)e=Tr.mul(e,new Uint8Array([1,Nc.exp(n)]));return e}});var Lf=ge((Gb,Pf)=>{var If=Rf();function Bc(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}Bc.prototype.initialize=function(t){this.degree=t,this.genPoly=If.generateECPolynomial(this.degree)};Bc.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let n=If.mod(e,this.genPoly),s=this.degree-n.length;if(s>0){let r=new Uint8Array(this.degree);return r.set(n,s),r}return n};Pf.exports=Bc});var Oc=ge(Df=>{Df.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var Fc=ge(Zn=>{var Uf="[0-9]+",cg="[A-Z $%*+\\-./:]+",Ar="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Ar=Ar.replace(/u/g,"\\u");var hg="(?:(?![A-Z0-9 $%*+\\-./:]|"+Ar+`)(?:.|[\r
]))+`;Zn.KANJI=new RegExp(Ar,"g");Zn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Zn.BYTE=new RegExp(hg,"g");Zn.NUMERIC=new RegExp(Uf,"g");Zn.ALPHANUMERIC=new RegExp(cg,"g");var ug=new RegExp("^"+Ar+"$"),fg=new RegExp("^"+Uf+"$"),dg=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Zn.testKanji=function(t){return ug.test(t)};Zn.testNumeric=function(t){return fg.test(t)};Zn.testAlphanumeric=function(t){return dg.test(t)}});var yi=ge(Oe=>{var pg=Oc(),zc=Fc();Oe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};Oe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};Oe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};Oe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};Oe.MIXED={bit:-1};Oe.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!pg.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};Oe.getBestModeForData=function(t){return zc.testNumeric(t)?Oe.NUMERIC:zc.testAlphanumeric(t)?Oe.ALPHANUMERIC:zc.testKanji(t)?Oe.KANJI:Oe.BYTE};Oe.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};Oe.isValid=function(t){return t&&t.bit&&t.ccBits};function mg(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"numeric":return Oe.NUMERIC;case"alphanumeric":return Oe.ALPHANUMERIC;case"kanji":return Oe.KANJI;case"byte":return Oe.BYTE;default:throw new Error("Unknown mode: "+i)}}Oe.from=function(t,e){if(Oe.isValid(t))return t;try{return mg(t)}catch{return e}}});var zf=ge(Xi=>{var ja=vi(),gg=Uc(),Nf=Ha(),Mi=yi(),kc=Oc(),Of=7973,Bf=ja.getBCHDigit(Of);function _g(i,t,e){for(let n=1;n<=40;n++)if(t<=Xi.getCapacity(n,e,i))return n}function Ff(i,t){return Mi.getCharCountIndicator(i,t)+4}function vg(i,t){let e=0;return i.forEach(function(n){let s=Ff(n.mode,t);e+=s+n.getBitsLength()}),e}function xg(i,t){for(let e=1;e<=40;e++)if(vg(i,e)<=Xi.getCapacity(e,t,Mi.MIXED))return e}Xi.from=function(t,e){return kc.isValid(t)?parseInt(t,10):e};Xi.getCapacity=function(t,e,n){if(!kc.isValid(t))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=Mi.BYTE);let s=ja.getSymbolTotalCodewords(t),r=gg.getTotalCodewordsCount(t,e),a=(s-r)*8;if(n===Mi.MIXED)return a;let o=a-Ff(n,t);switch(n){case Mi.NUMERIC:return Math.floor(o/10*3);case Mi.ALPHANUMERIC:return Math.floor(o/11*2);case Mi.KANJI:return Math.floor(o/13);case Mi.BYTE:default:return Math.floor(o/8)}};Xi.getBestVersionForData=function(t,e){let n,s=Nf.from(e,Nf.M);if(Array.isArray(t)){if(t.length>1)return xg(t,s);if(t.length===0)return 1;n=t[0]}else n=t;return _g(n.mode,n.getLength(),s)};Xi.getEncodedBits=function(t){if(!kc.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;ja.getBCHDigit(e)-Bf>=0;)e^=Of<<ja.getBCHDigit(e)-Bf;return t<<12|e}});var Gf=ge(Hf=>{var Vc=vi(),Vf=1335,yg=21522,kf=Vc.getBCHDigit(Vf);Hf.getEncodedBits=function(t,e){let n=t.bit<<3|e,s=n<<10;for(;Vc.getBCHDigit(s)-kf>=0;)s^=Vf<<Vc.getBCHDigit(s)-kf;return(n<<10|s)^yg}});var qf=ge((Yb,Wf)=>{var Mg=yi();function bs(i){this.mode=Mg.NUMERIC,this.data=i.toString()}bs.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};bs.prototype.getLength=function(){return this.data.length};bs.prototype.getBitsLength=function(){return bs.getBitsLength(this.data.length)};bs.prototype.write=function(t){let e,n,s;for(e=0;e+3<=this.data.length;e+=3)n=this.data.substr(e,3),s=parseInt(n,10),t.put(s,10);let r=this.data.length-e;r>0&&(n=this.data.substr(e),s=parseInt(n,10),t.put(s,r*3+1))};Wf.exports=bs});var Xf=ge((Jb,$f)=>{var bg=yi(),Hc=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function Ss(i){this.mode=bg.ALPHANUMERIC,this.data=i}Ss.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};Ss.prototype.getLength=function(){return this.data.length};Ss.prototype.getBitsLength=function(){return Ss.getBitsLength(this.data.length)};Ss.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let n=Hc.indexOf(this.data[e])*45;n+=Hc.indexOf(this.data[e+1]),t.put(n,11)}this.data.length%2&&t.put(Hc.indexOf(this.data[e]),6)};$f.exports=Ss});var Yf=ge((Zb,jf)=>{var Sg=yi();function ws(i){this.mode=Sg.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}ws.getBitsLength=function(t){return t*8};ws.prototype.getLength=function(){return this.data.length};ws.prototype.getBitsLength=function(){return ws.getBitsLength(this.data.length)};ws.prototype.write=function(i){for(let t=0,e=this.data.length;t<e;t++)i.put(this.data[t],8)};jf.exports=ws});var Zf=ge((Kb,Jf)=>{var wg=yi(),Eg=vi();function Es(i){this.mode=wg.KANJI,this.data=i}Es.getBitsLength=function(t){return t*13};Es.prototype.getLength=function(){return this.data.length};Es.prototype.getBitsLength=function(){return Es.getBitsLength(this.data.length)};Es.prototype.write=function(i){let t;for(t=0;t<this.data.length;t++){let e=Eg.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),i.put(e,13)}};Jf.exports=Es});var Kf=ge((Qb,Gc)=>{"use strict";var Cr={single_source_shortest_paths:function(i,t,e){var n={},s={};s[t]=0;var r=Cr.PriorityQueue.make();r.push(t,0);for(var a,o,l,c,h,f,d,u,g;!r.empty();){a=r.pop(),o=a.value,c=a.cost,h=i[o]||{};for(l in h)h.hasOwnProperty(l)&&(f=h[l],d=c+f,u=s[l],g=typeof s[l]>"u",(g||u>d)&&(s[l]=d,r.push(l,d),n[l]=o))}if(typeof e<"u"&&typeof s[e]>"u"){var v=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(v)}return n},extract_shortest_path_from_predecessor_list:function(i,t){for(var e=[],n=t,s;n;)e.push(n),s=i[n],n=i[n];return e.reverse(),e},find_path:function(i,t,e){var n=Cr.single_source_shortest_paths(i,t,e);return Cr.extract_shortest_path_from_predecessor_list(n,e)},PriorityQueue:{make:function(i){var t=Cr.PriorityQueue,e={},n;i=i||{};for(n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e.queue=[],e.sorter=i.sorter||t.default_sorter,e},default_sorter:function(i,t){return i.cost-t.cost},push:function(i,t){var e={value:i,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof Gc<"u"&&(Gc.exports=Cr)});var ad=ge(Ts=>{var he=yi(),ed=qf(),nd=Xf(),id=Yf(),sd=Zf(),Rr=Fc(),Ya=vi(),Tg=Kf();function Qf(i){return unescape(encodeURIComponent(i)).length}function Ir(i,t,e){let n=[],s;for(;(s=i.exec(e))!==null;)n.push({data:s[0],index:s.index,mode:t,length:s[0].length});return n}function rd(i){let t=Ir(Rr.NUMERIC,he.NUMERIC,i),e=Ir(Rr.ALPHANUMERIC,he.ALPHANUMERIC,i),n,s;return Ya.isKanjiModeEnabled()?(n=Ir(Rr.BYTE,he.BYTE,i),s=Ir(Rr.KANJI,he.KANJI,i)):(n=Ir(Rr.BYTE_KANJI,he.BYTE,i),s=[]),t.concat(e,n,s).sort(function(a,o){return a.index-o.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Wc(i,t){switch(t){case he.NUMERIC:return ed.getBitsLength(i);case he.ALPHANUMERIC:return nd.getBitsLength(i);case he.KANJI:return sd.getBitsLength(i);case he.BYTE:return id.getBitsLength(i)}}function Ag(i){return i.reduce(function(t,e){let n=t.length-1>=0?t[t.length-1]:null;return n&&n.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function Cg(i){let t=[];for(let e=0;e<i.length;e++){let n=i[e];switch(n.mode){case he.NUMERIC:t.push([n,{data:n.data,mode:he.ALPHANUMERIC,length:n.length},{data:n.data,mode:he.BYTE,length:n.length}]);break;case he.ALPHANUMERIC:t.push([n,{data:n.data,mode:he.BYTE,length:n.length}]);break;case he.KANJI:t.push([n,{data:n.data,mode:he.BYTE,length:Qf(n.data)}]);break;case he.BYTE:t.push([{data:n.data,mode:he.BYTE,length:Qf(n.data)}])}}return t}function Rg(i,t){let e={},n={start:{}},s=["start"];for(let r=0;r<i.length;r++){let a=i[r],o=[];for(let l=0;l<a.length;l++){let c=a[l],h=""+r+l;o.push(h),e[h]={node:c,lastCount:0},n[h]={};for(let f=0;f<s.length;f++){let d=s[f];e[d]&&e[d].node.mode===c.mode?(n[d][h]=Wc(e[d].lastCount+c.length,c.mode)-Wc(e[d].lastCount,c.mode),e[d].lastCount+=c.length):(e[d]&&(e[d].lastCount=c.length),n[d][h]=Wc(c.length,c.mode)+4+he.getCharCountIndicator(c.mode,t))}}s=o}for(let r=0;r<s.length;r++)n[s[r]].end=0;return{map:n,table:e}}function td(i,t){let e,n=he.getBestModeForData(i);if(e=he.from(t,n),e!==he.BYTE&&e.bit<n.bit)throw new Error('"'+i+'" cannot be encoded with mode '+he.toString(e)+`.
 Suggested mode is: `+he.toString(n));switch(e===he.KANJI&&!Ya.isKanjiModeEnabled()&&(e=he.BYTE),e){case he.NUMERIC:return new ed(i);case he.ALPHANUMERIC:return new nd(i);case he.KANJI:return new sd(i);case he.BYTE:return new id(i)}}Ts.fromArray=function(t){return t.reduce(function(e,n){return typeof n=="string"?e.push(td(n,null)):n.data&&e.push(td(n.data,n.mode)),e},[])};Ts.fromString=function(t,e){let n=rd(t,Ya.isKanjiModeEnabled()),s=Cg(n),r=Rg(s,e),a=Tg.find_path(r.map,"start","end"),o=[];for(let l=1;l<a.length-1;l++)o.push(r.table[a[l]].node);return Ts.fromArray(Ag(o))};Ts.rawSplit=function(t){return Ts.fromArray(rd(t,Ya.isKanjiModeEnabled()))}});var ld=ge(od=>{var Za=vi(),qc=Ha(),Ig=yf(),Pg=bf(),Lg=Sf(),Dg=Tf(),jc=Af(),Yc=Uc(),Ug=Lf(),Ja=zf(),Ng=Gf(),Bg=yi(),$c=ad();function Og(i,t){let e=i.size,n=Dg.getPositions(t);for(let s=0;s<n.length;s++){let r=n[s][0],a=n[s][1];for(let o=-1;o<=7;o++)if(!(r+o<=-1||e<=r+o))for(let l=-1;l<=7;l++)a+l<=-1||e<=a+l||(o>=0&&o<=6&&(l===0||l===6)||l>=0&&l<=6&&(o===0||o===6)||o>=2&&o<=4&&l>=2&&l<=4?i.set(r+o,a+l,!0,!0):i.set(r+o,a+l,!1,!0))}}function Fg(i){let t=i.size;for(let e=8;e<t-8;e++){let n=e%2===0;i.set(e,6,n,!0),i.set(6,e,n,!0)}}function zg(i,t){let e=Lg.getPositions(t);for(let n=0;n<e.length;n++){let s=e[n][0],r=e[n][1];for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)a===-2||a===2||o===-2||o===2||a===0&&o===0?i.set(s+a,r+o,!0,!0):i.set(s+a,r+o,!1,!0)}}function kg(i,t){let e=i.size,n=Ja.getEncodedBits(t),s,r,a;for(let o=0;o<18;o++)s=Math.floor(o/3),r=o%3+e-8-3,a=(n>>o&1)===1,i.set(s,r,a,!0),i.set(r,s,a,!0)}function Xc(i,t,e){let n=i.size,s=Ng.getEncodedBits(t,e),r,a;for(r=0;r<15;r++)a=(s>>r&1)===1,r<6?i.set(r,8,a,!0):r<8?i.set(r+1,8,a,!0):i.set(n-15+r,8,a,!0),r<8?i.set(8,n-r-1,a,!0):r<9?i.set(8,15-r-1+1,a,!0):i.set(8,15-r-1,a,!0);i.set(n-8,8,1,!0)}function Vg(i,t){let e=i.size,n=-1,s=e-1,r=7,a=0;for(let o=e-1;o>0;o-=2)for(o===6&&o--;;){for(let l=0;l<2;l++)if(!i.isReserved(s,o-l)){let c=!1;a<t.length&&(c=(t[a]>>>r&1)===1),i.set(s,o-l,c),r--,r===-1&&(a++,r=7)}if(s+=n,s<0||e<=s){s-=n,n=-n;break}}}function Hg(i,t,e){let n=new Ig;e.forEach(function(l){n.put(l.mode.bit,4),n.put(l.getLength(),Bg.getCharCountIndicator(l.mode,i)),l.write(n)});let s=Za.getSymbolTotalCodewords(i),r=Yc.getTotalCodewordsCount(i,t),a=(s-r)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let o=(a-n.getLengthInBits())/8;for(let l=0;l<o;l++)n.put(l%2?17:236,8);return Gg(n,i,t)}function Gg(i,t,e){let n=Za.getSymbolTotalCodewords(t),s=Yc.getTotalCodewordsCount(t,e),r=n-s,a=Yc.getBlocksCount(t,e),o=n%a,l=a-o,c=Math.floor(n/a),h=Math.floor(r/a),f=h+1,d=c-h,u=new Ug(d),g=0,v=new Array(a),_=new Array(a),p=0,w=new Uint8Array(i.buffer);for(let I=0;I<a;I++){let U=I<l?h:f;v[I]=w.slice(g,g+U),_[I]=u.encode(v[I]),g+=U,p=Math.max(p,U)}let E=new Uint8Array(n),x=0,A,C;for(A=0;A<p;A++)for(C=0;C<a;C++)A<v[C].length&&(E[x++]=v[C][A]);for(A=0;A<d;A++)for(C=0;C<a;C++)E[x++]=_[C][A];return E}function Wg(i,t,e,n){let s;if(Array.isArray(i))s=$c.fromArray(i);else if(typeof i=="string"){let c=t;if(!c){let h=$c.rawSplit(i);c=Ja.getBestVersionForData(h,e)}s=$c.fromString(i,c||40)}else throw new Error("Invalid data");let r=Ja.getBestVersionForData(s,e);if(!r)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=r;else if(t<r)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+r+`.
`);let a=Hg(t,e,s),o=Za.getSymbolSize(t),l=new Pg(o);return Og(l,t),Fg(l),zg(l,t),Xc(l,e,0),t>=7&&kg(l,t),Vg(l,a),isNaN(n)&&(n=jc.getBestMask(l,Xc.bind(null,l,e))),jc.applyMask(n,l),Xc(l,e,n),{modules:l,version:t,errorCorrectionLevel:e,maskPattern:n,segments:s}}od.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let n=qc.M,s,r;return typeof e<"u"&&(n=qc.from(e.errorCorrectionLevel,qc.M),s=Ja.from(e.version),r=jc.from(e.maskPattern),e.toSJISFunc&&Za.setToSJISFunction(e.toSJISFunc)),Wg(t,s,n,r)}});var Jc=ge(ji=>{function cd(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let t=i.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+i);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(n){return[n,n]}))),t.length===6&&t.push("F","F");let e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}ji.getOptions=function(t){t||(t={}),t.color||(t.color={});let e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,n=t.width&&t.width>=21?t.width:void 0,s=t.scale||4;return{width:n,scale:n?4:s,margin:e,color:{dark:cd(t.color.dark||"#000000ff"),light:cd(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}};ji.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale};ji.getImageWidth=function(t,e){let n=ji.getScale(t,e);return Math.floor((t+e.margin*2)*n)};ji.qrToImageData=function(t,e,n){let s=e.modules.size,r=e.modules.data,a=ji.getScale(s,n),o=Math.floor((s+n.margin*2)*a),l=n.margin*a,c=[n.color.light,n.color.dark];for(let h=0;h<o;h++)for(let f=0;f<o;f++){let d=(h*o+f)*4,u=n.color.light;if(h>=l&&f>=l&&h<o-l&&f<o-l){let g=Math.floor((h-l)/a),v=Math.floor((f-l)/a);u=c[r[g*s+v]?1:0]}t[d++]=u.r,t[d++]=u.g,t[d++]=u.b,t[d]=u.a}}});var hd=ge(Ka=>{var Zc=Jc();function qg(i,t,e){i.clearRect(0,0,t.width,t.height),t.style||(t.style={}),t.height=e,t.width=e,t.style.height=e+"px",t.style.width=e+"px"}function $g(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Ka.render=function(t,e,n){let s=n,r=e;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),e||(r=$g()),s=Zc.getOptions(s);let a=Zc.getImageWidth(t.modules.size,s),o=r.getContext("2d"),l=o.createImageData(a,a);return Zc.qrToImageData(l.data,t,s),qg(o,r,a),o.putImageData(l,0,0),r};Ka.renderToDataURL=function(t,e,n){let s=n;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),s||(s={});let r=Ka.render(t,e,s),a=s.type||"image/png",o=s.rendererOpts||{};return r.toDataURL(a,o.quality)}});var dd=ge(fd=>{var Xg=Jc();function ud(i,t){let e=i.a/255,n=t+'="'+i.hex+'"';return e<1?n+" "+t+'-opacity="'+e.toFixed(2).slice(1)+'"':n}function Kc(i,t,e){let n=i+t;return typeof e<"u"&&(n+=" "+e),n}function jg(i,t,e){let n="",s=0,r=!1,a=0;for(let o=0;o<i.length;o++){let l=Math.floor(o%t),c=Math.floor(o/t);!l&&!r&&(r=!0),i[o]?(a++,o>0&&l>0&&i[o-1]||(n+=r?Kc("M",l+e,.5+c+e):Kc("m",s,0),s=0,r=!1),l+1<t&&i[o+1]||(n+=Kc("h",a),a=0)):s++}return n}fd.render=function(t,e,n){let s=Xg.getOptions(e),r=t.modules.size,a=t.modules.data,o=r+s.margin*2,l=s.color.light.a?"<path "+ud(s.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",c="<path "+ud(s.color.dark,"stroke")+' d="'+jg(a,r,s.margin)+'"/>',h='viewBox="0 0 '+o+" "+o+'"',d='<svg xmlns="http://www.w3.org/2000/svg" '+(s.width?'width="'+s.width+'" height="'+s.width+'" ':"")+h+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof n=="function"&&n(null,d),d}});var md=ge(Pr=>{var Yg=_f(),Qc=ld(),pd=hd(),Jg=dd();function th(i,t,e,n,s){let r=[].slice.call(arguments,1),a=r.length,o=typeof r[a-1]=="function";if(!o&&!Yg())throw new Error("Callback required as last argument");if(o){if(a<2)throw new Error("Too few arguments provided");a===2?(s=e,e=t,t=n=void 0):a===3&&(t.getContext&&typeof s>"u"?(s=n,n=void 0):(s=n,n=e,e=t,t=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(e=t,t=n=void 0):a===2&&!t.getContext&&(n=e,e=t,t=void 0),new Promise(function(l,c){try{let h=Qc.create(e,n);l(i(h,t,n))}catch(h){c(h)}})}try{let l=Qc.create(e,n);s(null,i(l,t,n))}catch(l){s(l)}}Pr.create=Qc.create;Pr.toCanvas=th.bind(null,pd.render);Pr.toDataURL=th.bind(null,pd.renderToDataURL);Pr.toString=th.bind(null,function(i,t,e){return Jg.render(i,e)})});var Cm=ig(md(),1);function gd(i,t,e){return{a:i,b:t,tiros:e,r:{a:[],b:[]},turno:"a"}}var bi=(i,t)=>i.r[t].filter(Boolean).length;function eh(i,t){return i.r[i.turno].push(!!t),i.turno=i.turno==="a"?"b":"a",Zg(i)}function Zg(i){let t=bi(i,"a"),e=bi(i,"b"),n=i.r.a.length,s=i.r.b.length;return n<=i.tiros&&s<=i.tiros?t>e+(i.tiros-s)?"a":e>t+(i.tiros-n)?"b":null:n===s&&t!==e?t>e?"a":"b":null}var Lr=i=>i.r.a.length>=i.tiros&&i.r.b.length>=i.tiros;function Kn(i,t=Math.random){let e=[...i];for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function _d(i,t){let e=Kn(i,t),n=2;for(;n<e.length;)n*=2;let s=n-e.length,r=[],a=0;for(let d=0;d<n/2;d++)r.push(d<s?{a:e[a++],b:null,g:null}:{a:e[a++],b:e[a++],g:null});let o=r.filter(d=>d.b),l=r.filter(d=>!d.b),c=[];for(;o.length||l.length;)l.length&&c.push(l.pop()),o.length&&c.push(o.pop());let h=[c];for(;h.at(-1).length>1;)h.push(Array.from({length:h.at(-1).length/2},()=>({a:null,b:null,g:null})));let f={rondas:h};return c.forEach((d,u)=>{d.b||nh(f,0,u,d.a)}),f}function nh(i,t,e,n){i.rondas[t][e].g=n;let s=i.rondas[t+1];s&&(s[e>>1][e%2?"b":"a"]=n)}function Qa(i){for(let t=0;t<i.rondas.length;t++)for(let e=0;e<i.rondas[t].length;e++){let n=i.rondas[t][e];if(!n.g&&n.a&&n.b)return{r:t,k:e,a:n.a,b:n.b}}return null}var ih=(i,t)=>["Final","Semifinal","Cuartos de final"][i.rondas.length-1-t]||"Ronda";var Jd=0,Vh=1,Zd=2;var Hh=1,tl=2,Xn=3,oi=0,je=1,un=2,kn=0,ts=1,hi=2,Gh=3,Wh=4,Kd=5,Ii=100,Qd=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,ap=203,Ao=204,Co=205,op=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,el=0,nl=1,il=2,es=3,sl=4,rl=5,al=6,ol=7,ll=0,gp=1,_p=2,ui=0,cl=1,hl=2,ul=3,fl=4,dl=5,pl=6,er=7,Lh="attached",vp="detached",qh=300,ls=301,cs=302,ml=303,gl=304,va=306,Ro=1e3,Ri=1001,Io=1002,cn=1003,xp=1004;var xa=1005;var Nn=1006,_l=1007;var Ni=1008;var Vn=1009,$h=1010,Xh=1011,nr=1012,vl=1013,Bi=1014,Rn=1015,In=1016,xl=1017,yl=1018,ir=1020,jh=35902,Yh=35899,Jh=1021,Zh=1022,yn=1023,qs=1026,sr=1027,Ml=1028,bl=1029,Kh=1030,Sl=1031;var wl=1033,ya=33776,Ma=33777,ba=33778,Sa=33779,El=35840,Tl=35841,Al=35842,Cl=35843,Rl=36196,Il=37492,Pl=37496,Ll=37808,Dl=37809,Ul=37810,Nl=37811,Bl=37812,Ol=37813,Fl=37814,zl=37815,kl=37816,Vl=37817,Hl=37818,Gl=37819,Wl=37820,ql=37821,$l=36492,Xl=36494,jl=36495,Yl=36283,Jl=36284,Zl=36285,Kl=36286;var Gr=2300,Po=2301,To=2302,Dh=2400,Uh=2401,Nh=2402;var yp=3200,Mp=3201;var Ql=0,bp=1,fi="",$e="srgb",ns="srgb-linear",Wr="linear",le="srgb";var Qi=7680;var Bh=519,Sp=512,wp=513,Ep=514,Qh=515,Tp=516,Ap=517,Cp=518,Rp=519,Lo=35044;var tu="300 es",Un=2e3,qr=2001;var li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,Do=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Kg(i,t){return(i%t+t)%t}function rh(i,t,e){return(1-e)*i+e*t}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==d||c!==u||h!==g){let _=1-o,p=l*d+c*u+h*g+f*v,w=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let A=Math.sqrt(E),C=Math.atan2(A,p*w);_=Math.sin(_*C)/A,o=Math.sin(o*C)/A}let x=o*w;if(l=l*_+d*x,c=c*_+u*x,h=h*_+g*x,f=f*_+v*x,_===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-o*u,t[e+2]=c*g+h*u+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new L,vd=new sn,Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],_=s[3],p=s[6],w=s[1],E=s[4],x=s[7],A=s[2],C=s[5],I=s[8];return r[0]=a*v+o*w+l*A,r[3]=a*_+o*E+l*C,r[6]=a*p+o*x+l*I,r[1]=c*v+h*w+f*A,r[4]=c*_+h*E+f*C,r[7]=c*p+h*x+f*I,r[2]=d*v+u*w+g*A,r[5]=d*_+u*E+g*C,r[8]=d*p+u*x+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oh.makeScale(t,e)),this}rotate(t){return this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new Xt;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=$r("canvas");return i.style.display="block",i}var xd={};function $s(i){i in xd||(xd[i]=!0,console.warn(i))}function Pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:le,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var ie=Qg();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=$r("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var e0=0,ch=new L,rn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Nn,a=Ni,o=yn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ri(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=qh;rn.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],v=l[2],_=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+_)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,x=(u+1)/2,A=(p+1)/2,C=(h+d)/4,I=(f+v)/4,U=(g+_)/4;return E>x&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=I/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=U/r),this.set(n,s,r,e),this}let w=Math.sqrt((_-g)*(_-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(_-g)/w,this.y=(f-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),eo.subVectors(this.max,Dr),Cs.subVectors(t.a,Dr),Rs.subVectors(t.b,Dr),Is.subVectors(t.c,Dr),Si.subVectors(Rs,Cs),wi.subVectors(Is,Rs),Yi.subVectors(Cs,Is);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Yi.z,Yi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Yi.z,0,-Yi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Yi.y,Yi.x,0];return!hh(e,Cs,Rs,Is,eo)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Cs,Rs,Is,eo))?!1:(no.crossVectors(Si,wi),e=[no.x,no.y,no.z],hh(e,Cs,Rs,Is,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new L,new L,new L,new L,new L,new L,new L,new L],Pn=new L,to=new Bn,Cs=new L,Rs=new L,Is=new L,Si=new L,wi=new L,Yi=new L,Dr=new L,eo=new L,no=new L,Ji=new L;function hh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var n0=new Bn,Ur=new L,uh=new L,On=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(uh)),this.expandByPoint(Ur.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new L,fh=new L,io=new L,Ei=new L,dh=new L,so=new L,ph=new L,js=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fh.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=Ei.dot(this.direction),l=-Ei.dot(io),c=Ei.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fh).addScaledVector(io,d),u}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){dh.subVectors(e,t),so.subVectors(n,t),ph.crossVectors(dh,so);let a=this.direction.dot(ph),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);let l=o*this.direction.dot(so.crossVectors(Ei,so));if(l<0)return null;let c=o*this.direction.dot(dh.cross(Ei));if(c<0||l+c>a)return null;let h=-o*Ei.dot(ph);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,_)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,v,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=v,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d+v*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ti.crossVectors(n,mn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ti.crossVectors(n,mn)),Ti.normalize(),ro.crossVectors(mn,Ti),s[0]=Ti.x,s[4]=ro.x,s[8]=mn.x,s[1]=Ti.y,s[5]=ro.y,s[9]=mn.y,s[2]=Ti.z,s[6]=ro.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],_=n[10],p=n[14],w=n[3],E=n[7],x=n[11],A=n[15],C=s[0],I=s[4],U=s[8],S=s[12],M=s[1],P=s[5],N=s[9],z=s[13],W=s[2],K=s[6],$=s[10],Y=s[14],k=s[3],st=s[7],ct=s[11],gt=s[15];return r[0]=a*C+o*M+l*W+c*k,r[4]=a*I+o*P+l*K+c*st,r[8]=a*U+o*N+l*$+c*ct,r[12]=a*S+o*z+l*Y+c*gt,r[1]=h*C+f*M+d*W+u*k,r[5]=h*I+f*P+d*K+u*st,r[9]=h*U+f*N+d*$+u*ct,r[13]=h*S+f*z+d*Y+u*gt,r[2]=g*C+v*M+_*W+p*k,r[6]=g*I+v*P+_*K+p*st,r[10]=g*U+v*N+_*$+p*ct,r[14]=g*S+v*z+_*Y+p*gt,r[3]=w*C+E*M+x*W+A*k,r[7]=w*I+E*P+x*K+A*st,r[11]=w*U+E*N+x*$+A*ct,r[15]=w*S+E*z+x*Y+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],v=t[7],_=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+v*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+_*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],v=t[13],_=t[14],p=t[15],w=f*_*c-v*d*c+v*l*u-o*_*u-f*l*p+o*d*p,E=g*d*c-h*_*c-g*l*u+a*_*u+h*l*p-a*d*p,x=h*v*c-g*f*c+g*o*u-a*v*u-h*o*p+a*f*p,A=g*f*l-h*v*l-g*o*d+a*v*d+h*o*_-a*f*_,C=e*w+n*E+s*x+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=w*I,t[1]=(v*d*r-f*_*r-v*s*u+n*_*u+f*s*p-n*d*p)*I,t[2]=(o*_*r-v*l*r+v*s*c-n*_*c-o*s*p+n*l*p)*I,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*I,t[4]=E*I,t[5]=(h*_*r-g*d*r+g*s*u-e*_*u-h*s*p+e*d*p)*I,t[6]=(g*l*r-a*_*r-g*s*c+e*_*c+a*s*p-e*l*p)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*I,t[8]=x*I,t[9]=(g*f*r-h*v*r-g*n*u+e*v*u+h*n*p-e*f*p)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*I,t[12]=A*I,t[13]=(h*v*s-g*f*s+g*n*d-e*v*d-h*n*_+e*f*_)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*_-e*o*_)*I,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,v=a*h,_=a*f,p=o*f,w=l*c,E=l*h,x=l*f,A=n.x,C=n.y,I=n.z;return s[0]=(1-(v+p))*A,s[1]=(u+x)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(u-x)*C,s[5]=(1-(d+p))*C,s[6]=(_+w)*C,s[7]=0,s[8]=(g+E)*I,s[9]=(_-w)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),o=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/a,f=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Un)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===qr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Un)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===qr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new L,Ln=new Ht,i0=new L(0,0,0),s0=new L(1,1,1),Ti=new L,ro=new L,mn=new L,bd=new Ht,Sd=new sn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,wd=new L,Ls=new sn,ei=new Ht,ao=new L,Nr=new L,a0=new L,o0=new sn,Ed=new L(1,0,0),Td=new L(0,1,0),Ad=new L(0,0,1),Cd={type:"added"},l0={type:"removed"},Ds={type:"childadded",child:null},mh={type:"childremoved",child:null},Ne=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new hn,n=new sn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Xt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Nr,ao,this.up):ei.lookAt(ao,Nr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(ei),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new L,ni=new L,gh=new L,ii=new L,Us=new L,Ns=new L,Rd=new L,_h=new L,vh=new L,xh=new L,yh=new oe,Mh=new oe,bh=new oe,si=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ni.subVectors(n,e),gh.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ni),l=Dn.dot(gh),c=ni.dot(ni),h=ni.dot(gh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),Mh.setScalar(0),bh.setScalar(0),yh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ni.subVectors(t,e),Dn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Ns.subVectors(r,n),_h.subVectors(t,n);let l=Us.dot(_h),c=Ns.dot(_h);if(l<=0&&c<=0)return e.copy(n);vh.subVectors(t,s);let h=Us.dot(vh),f=Ns.dot(vh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Us,a);xh.subVectors(t,r);let u=Us.dot(xh),g=Ns.dot(xh);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ns,o);let _=h*g-u*f;if(_<=0&&f-h>=0&&u-g>=0)return Rd.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Rd,o);let p=1/(_+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Kg(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ie.workingToColorSpace(Ke.copy(this),t),Math.round(ee(Ke.r*255,0,255))*65536+Math.round(ee(Ke.g*255,0,255))*256+Math.round(ee(Ke.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=$e){ie.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(oo);let n=rh(Ai.h,oo.h,e),s=rh(Ai.s,oo.s,e),r=rh(Ai.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Ut;Ut.NAMES=Lp;var c0=0,Fn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ts,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vn=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new L,lo=new yt,h0=0,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}};var Yr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=0,An=new Ht,wh=new Ne,Bs=new L,gn=new Bn,Br=new Bn,qe=new L,Ce=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?Jr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(gn.min,Br.min),gn.expandByPoint(qe),qe.addVectors(gn.max,Br.max),gn.expandByPoint(qe)):(gn.expandByPoint(Br.min),gn.expandByPoint(Br.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),qe.add(Bs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let c=new L,h=new L,f=new L,d=new yt,u=new yt,g=new yt,v=new L,_=new L;function p(U,S,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),_.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),o[U].add(v),o[S].add(v),o[M].add(v),l[U].add(_),l[S].add(_),l[M].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,S=w.length;U<S;++U){let M=w[U],P=M.start,N=M.count;for(let z=P,W=P+N;z<W;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let E=new L,x=new L,A=new L,C=new L;function I(U){A.fromBufferAttribute(s,U),C.copy(A);let S=o[U];E.copy(S),E.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(C,S);let P=x.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,P)}for(let U=0,S=w.length;U<S;++U){let M=w[U],P=M.start,N=M.count;for(let z=P,W=P+N;z<W;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,_=l.length;v<_;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new Me(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new Ht,Zi=new js,co=new On,Pd=new L,ho=new L,uo=new L,fo=new L,Eh=new L,po=new L,Ld=new L,mo=new L,Gt=class extends Ne{constructor(t=new Ce,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Eh.fromBufferAttribute(f,t),a?po.addScaledVector(Eh,h):po.addScaledVector(Eh.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(co.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(co,Pd)===null||Zi.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Id.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let _=d[g],p=a[_.materialIndex],w=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let x=w,A=E;x<A;x+=3){let C=o.getX(x),I=o.getX(x+1),U=o.getX(x+2);s=go(this,p,t,n,c,h,f,C,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let w=o.getX(_),E=o.getX(_+1),x=o.getX(_+2);s=go(this,a,t,n,c,h,f,w,E,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let _=d[g],p=a[_.materialIndex],w=Math.max(_.start,u.start),E=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let x=w,A=E;x<A;x+=3){let C=x,I=x+1,U=x+2;s=go(this,p,t,n,c,h,f,C,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let w=_,E=_+1,x=_+2;s=go(this,a,t,n,c,h,f,w,E,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function f0(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===oi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let h=f0(i,t,e,n,ho,uo,fo,Ld);if(h){let f=new L;si.getBarycoord(Ld,ho,uo,fo,f),s&&(h.uv=si.getInterpolatedAttribute(s,o,l,c,f,new yt)),r&&(h.uv1=si.getInterpolatedAttribute(r,o,l,c,f,new yt)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};si.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=f}return h}var Cn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function g(v,_,p,w,E,x,A,C,I,U,S){let M=x/I,P=A/U,N=x/2,z=A/2,W=C/2,K=I+1,$=U+1,Y=0,k=0,st=new L;for(let ct=0;ct<$;ct++){let gt=ct*P-z;for(let Pt=0;Pt<K;Pt++){let qt=Pt*M-N;st[v]=qt*w,st[_]=gt*E,st[p]=W,c.push(st.x,st.y,st.z),st[v]=0,st[_]=0,st[p]=C>0?1:-1,h.push(st.x,st.y,st.z),f.push(Pt/I),f.push(1-ct/U),Y+=1}}for(let ct=0;ct<U;ct++)for(let gt=0;gt<I;gt++){let Pt=d+gt+K*ct,qt=d+gt+K*(ct+1),Kt=d+(gt+1)+K*(ct+1),Qt=d+(gt+1)+K*ct;l.push(Pt,qt,Qt),l.push(qt,Kt,Qt),k+=6}o.addGroup(u,k,S),u+=k,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function d0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var di={clone:hs,merge:tn},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new L,Dd=new yt,Ud=new yt,Xe=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Ud),e.subVectors(Ud,Dd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Fs=1,Oo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Os,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Os,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Os,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Os,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Os,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Os,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kr=class extends rn{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fo=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:kn});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Nn),new Oo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_n=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,n),p=this._getHandJoint(c,v);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new L,ta=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Js=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zs,Or=new L,ks=new L,Vs=new L,Hs=new yt,Fr=new yt,Dp=new Ht,_o=new L,zr=new L,vo=new L,Nd=new yt,Th=new yt,Bd=new yt,ea=class extends Ne{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zo(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new ta(n,3,0,!1)),zs.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xo(_o.set(-.5,-.5,0),Vs,a,ks,s,r),xo(zr.set(.5,-.5,0),Vs,a,ks,s,r),xo(vo.set(.5,.5,0),Vs,a,ks,s,r),Nd.set(0,0),Th.set(1,0),Bd.set(1,1);let o=t.ray.intersectTriangle(_o,zr,vo,!1,Or);if(o===null&&(xo(zr.set(-.5,.5,0),Vs,a,ks,s,r),Th.set(0,1),o=t.ray.intersectTriangle(_o,vo,zr,!1,Or),o===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:si.getInterpolation(Or,_o,zr,vo,Nd,Th,Bd,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xo(i,t,e,n,s,r){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*Hs.x-s*Hs.y,Fr.y=s*Hs.x+r*Hs.y):Fr.copy(Hs),i.copy(t),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Dp)}var Od=new L,Fd=new oe,zd=new oe,_0=new L,kd=new Ht,yo=new L,Ah=new On,Vd=new Ht,Ch=new js,na=class extends Gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),t.ray.intersectsSphere(Ah)!==!1&&(Vd.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ch)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Fd.fromBufferAttribute(s.attributes.skinIndex,t),zd.fromBufferAttribute(s.attributes.skinWeight,t),Od.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=zd.getComponent(r);if(a!==0){let o=Fd.getComponent(r);kd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(_0.copy(Od).applyMatrix4(kd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}},ia=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new Ht,v0=new Ht,sa=class i{constructor(t=[],e=[]){this.uuid=ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:v0;Hd.multiplyMatrices(o,e[r]),Hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ia(e,t,t,yn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zs),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ss=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Ht,Gd=new Ht,Mo=[],Wd=new Bn,x0=new Ht,kr=new Gt,Vr=new On,Pi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Wd.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Vr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Gd.multiplyMatrices(n,Gs),kr.matrixWorld=Gd,kr.raycast(t,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,Ml,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rh=new L,y0=new L,M0=new Xt,qn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new On,b0=new yt(.5,.5),bo=new L,Ks=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],v=r[9],_=r[10],p=r[11],w=r[12],E=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,p-g,A-w).normalize(),s[1].setComponents(c+a,u+h,p+g,A+w).normalize(),s[2].setComponents(c+o,u+f,p+v,A+E).normalize(),s[3].setComponents(c-o,u-f,p-v,A-E).normalize(),n)s[4].setComponents(l,d,_,x).normalize(),s[5].setComponents(c-l,u-d,p-_,A-x).normalize();else if(s[4].setComponents(c-l,u-d,p-_,A-x).normalize(),e===Un)s[5].setComponents(c+l,u+d,p+_,A+x).normalize();else if(e===qr)s[5].setComponents(l,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=b0.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ko=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qd=new Ht,Oh=new js,So=new On,wo=new L,ra=class extends Ne{constructor(t=new Ce,e=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;qd.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,v=u;g<v;g++){let _=c.getX(g);wo.fromBufferAttribute(f,_),$d(wo,_,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,v=u;g<v;g++)wo.fromBufferAttribute(f,g),$d(wo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $d(i,t,e,n,s,r,a){let o=Oh.distanceSqToPoint(i);if(o<e){let l=new L;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Li=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},aa=class extends rn{constructor(t,e,n=Bi,s,r,a,o=cn,l=cn,c,h=qs,f=1){if(h!==qs&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oa=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},la=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,g=n*2+r,v=s+1,_=new L,p=new L;for(let w=0;w<=g;w++){let E=0,x=0,A=0,C=0;if(w<=n){let S=w/n,M=S*Math.PI/2;x=-h-t*Math.cos(M),A=t*Math.sin(M),C=-t*Math.cos(M),E=S*f}else if(w<=n+r){let S=(w-n)/r;x=-h+S*e,A=t,C=0,E=f+S*d}else{let S=(w-n-r)/n,M=S*Math.PI/2;x=h+t*Math.sin(M),A=t*Math.cos(M),C=t*Math.sin(M),E=f+d+S*f}let I=Math.max(0,Math.min(1,E/u)),U=0;w===0?U=.5/s:w===g&&(U=-.5/s);for(let S=0;S<=s;S++){let M=S/s,P=M*Math.PI*2,N=Math.sin(P),z=Math.cos(P);p.x=-A*z,p.y=x,p.z=A*N,o.push(p.x,p.y,p.z),_.set(-A*z,C,A*N),_.normalize(),l.push(_.x,_.y,_.z),c.push(M+U,I)}if(w>0){let S=(w-1)*v;for(let M=0;M<s;M++){let P=S+M,N=S+M+1,z=w*v+M,W=w*v+M+1;a.push(P,N,z),a.push(N,W,z)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ca=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rs=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],_=n/2,p=0;w(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function w(){let x=new L,A=new L,C=0,I=(e-t)/n;for(let U=0;U<=r;U++){let S=[],M=U/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,W=z*l+o,K=Math.sin(W),$=Math.cos(W);A.x=P*K,A.y=-M*n+_,A.z=P*$,f.push(A.x,A.y,A.z),x.set(K,I,$).normalize(),d.push(x.x,x.y,x.z),u.push(z,1-M),S.push(g++)}v.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let M=v[S][U],P=v[S+1][U],N=v[S+1][U+1],z=v[S][U+1];(t>0||S!==0)&&(h.push(M,P,z),C+=3),(e>0||S!==r-1)&&(h.push(P,N,z),C+=3)}c.addGroup(p,C,0),p+=C}function E(x){let A=g,C=new yt,I=new L,U=0,S=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,_*M,0),d.push(0,M,0),u.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let W=N/s*l+o,K=Math.cos(W),$=Math.sin(W);I.x=S*$,I.y=_*M,I.z=S*K,f.push(I.x,I.y,I.z),d.push(0,M,0),C.x=K*.5+.5,C.y=$*.5*M+.5,u.push(C.x,C.y),g++}for(let N=0;N<s;N++){let z=A+N,W=P+N;x===!0?h.push(W,W+1,z):h.push(W+1,W,z),U+=3}c.addGroup(p,U,x===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ha=class i extends Ce{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,d=new yt,u=new L,g=new L,v=new L,_=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:_=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,u.x=p*1,u.y=-_,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:_=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,u.x=p*1,u.y=-_,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let w=0;w<=e;w++){let E=n+w*h*s,x=Math.sin(E),A=Math.cos(E);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*x,f.y=t[C].y,f.z=t[C].x*A,a.push(f.x,f.y,f.z),d.x=w/e,d.y=C/(t.length-1),o.push(d.x,d.y);let I=l[3*C+0]*x,U=l[3*C+1],S=l[3*C+0]*A;c.push(I,U,S)}}for(let w=0;w<e;w++)for(let E=0;E<t.length-1;E++){let x=E+w*t.length,A=x,C=x+t.length,I=x+t.length+1,U=x+1;r.push(A,C,U),r.push(I,U,C)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var zn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],g=[],v=[],_=[];for(let p=0;p<h;p++){let w=p*d-a;for(let E=0;E<c;E++){let x=E*f-r;g.push(x,-w,0),v.push(0,0,1),_.push(E/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let E=w+c*p,x=w+c*(p+1),A=w+1+c*(p+1),C=w+1+c*p;u.push(E,x,C),u.push(x,A,C)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ci=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,d=new L,u=[],g=[],v=[],_=[];for(let p=0;p<=n;p++){let w=[],E=p/n,x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let C=A/e;f.x=-t*Math.cos(s+C*r)*Math.sin(a+E*o),f.y=t*Math.cos(a+E*o),f.z=t*Math.sin(s+C*r)*Math.sin(a+E*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),_.push(C+x,1-E),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let E=h[p][w+1],x=h[p][w],A=h[p+1][w],C=h[p+1][w+1];(p!==0||a>0)&&u.push(E,x,C),(p!==n-1||l<Math.PI)&&u.push(x,A,C)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ua=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,f=new L,d=new L;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,_=u/n*Math.PI*2;f.x=(t+e*Math.cos(_))*Math.cos(v),f.y=(t+e*Math.cos(_))*Math.sin(v),f.z=e*Math.sin(_),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,_=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,w=(s+1)*u+g;a.push(v,_,w),a.push(_,p,w)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fa=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var da=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Eo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Go=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case Nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,_=v*g,p=-d*_+2*d*v-d*g,w=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-u)*_+(1.5+u)*v+.5*g,x=u*_-u*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+w*a[c+A]+E*a[l+A]+x*a[f+A];return r}},Wo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},qo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Po;var Di=class extends xn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Xo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var jo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends xn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Gr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Up=new Jo,Zo=class{constructor(t){this.manager=t!==void 0?t:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ih=new Ht,Xd=new L,jd=new L,Ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yd=new Ht,Hr=new L,Ph=new L,Fh=class extends Ko{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hr),Ph.copy(n.position),Ph.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ph),n.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd,n.coordinateSystem,n.reversedDepth)}},ga=class extends Qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},os=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zh=class extends Ko{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qo=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},_a=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var iu="\\[\\]\\.:\\/",w0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",E0="[^"+iu.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",su),A0=/(WCOD+)?/.source.replace("WCOD",E0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),I0=new RegExp("^"+T0+A0+C0+R0+"$"),P0=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=kh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);function ru(i,t,e,n){let s=L0(n);switch(e){case Jh:return i*t;case Ml:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case Kh:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case El:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Xl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(i){switch(i){case Vn:case $h:return{byteLength:1,components:1};case nr:case Xh:case In:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case Bi:case vl:case Rn:return{byteLength:4,components:1};case jh:case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sm(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function U0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L_=`PhysicalMaterial material;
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
#endif`,D_=`struct PhysicalMaterial {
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
}`,U_=`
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Jv=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,ox=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:N0,alphahash_pars_fragment:B0,alphamap_fragment:O0,alphamap_pars_fragment:F0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:V0,aomap_pars_fragment:H0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:q0,beginnormal_vertex:$0,bsdfs:X0,iridescence_fragment:j0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:a_,displacementmap_pars_vertex:o_,displacementmap_vertex:l_,emissivemap_fragment:c_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:f_,envmap_fragment:d_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:__,fog_vertex:v_,fog_pars_vertex:x_,fog_fragment:y_,fog_pars_fragment:M_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:S_,lights_lambert_fragment:w_,lights_lambert_pars_fragment:E_,lights_pars_begin:T_,lights_toon_fragment:C_,lights_toon_pars_fragment:R_,lights_phong_fragment:I_,lights_phong_pars_fragment:P_,lights_physical_fragment:L_,lights_physical_pars_fragment:D_,lights_fragment_begin:U_,lights_fragment_maps:N_,lights_fragment_end:B_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:z_,logdepthbuf_vertex:k_,map_fragment:V_,map_pars_fragment:H_,map_particle_fragment:G_,map_particle_pars_fragment:W_,metalnessmap_fragment:q_,metalnessmap_pars_fragment:$_,morphinstance_vertex:X_,morphcolor_vertex:j_,morphnormal_vertex:Y_,morphtarget_pars_vertex:J_,morphtarget_vertex:Z_,normal_fragment_begin:K_,normal_fragment_maps:Q_,normal_pars_fragment:tv,normal_pars_vertex:ev,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:av,iridescence_pars_fragment:ov,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:fv,dithering_pars_fragment:dv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:_v,shadowmap_vertex:vv,shadowmask_pars_fragment:xv,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:bv,skinnormal_vertex:Sv,specularmap_fragment:wv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Cv,transmission_pars_fragment:Rv,uv_pars_fragment:Iv,uv_pars_vertex:Pv,uv_vertex:Lv,worldpos_vertex:Dv,background_vert:Uv,background_frag:Nv,backgroundCube_vert:Bv,backgroundCube_frag:Ov,cube_vert:Fv,cube_frag:zv,depth_vert:kv,depth_frag:Vv,distanceRGBA_vert:Hv,distanceRGBA_frag:Gv,equirect_vert:Wv,equirect_frag:qv,linedashed_vert:$v,linedashed_frag:Xv,meshbasic_vert:jv,meshbasic_frag:Yv,meshlambert_vert:Jv,meshlambert_frag:Zv,meshmatcap_vert:Kv,meshmatcap_frag:Qv,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ax,meshtoon_frag:ox,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},ht={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},jn={basic:{uniforms:tn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:tn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:tn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:tn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:tn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:tn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:tn([ht.points,ht.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:tn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:tn([ht.common,ht.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:tn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:tn([ht.sprite,ht.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:tn([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:tn([ht.lights,ht.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};jn.physical={uniforms:tn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var tc={r:0,b:0,g:0},us=new hn,px=new Ht;function mx(i,t,e,n,s,r,a){let o=new Ut(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function v(E){let x=!1,A=g(E);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===va)?(h===void 0&&(h=new Gt(new Cn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:hs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(x.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(us)),h.material.toneMapped=ie.getTransfer(A.colorSpace)!==le,(f!==A||d!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Gt(new zn(2,2),new Le({name:"BackgroundMaterial",uniforms:hs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ie.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,x){E.getRGB(tc,nu(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,x,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:v,addToRenderList:_,dispose:w}}function gx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,P,N,z,W){let K=!1,$=f(z,N,P);r!==$&&(r=$,c(r.object)),K=u(M,z,N,W),K&&g(M,z,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(M,P,N,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,N){let z=N.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let K=W[P.id];K===void 0&&(K={},W[P.id]=K);let $=K[z];return $===void 0&&($=d(l()),K[z]=$),$}function d(M){let P=[],N=[],z=[];for(let W=0;W<e;W++)P[W]=0,N[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function u(M,P,N,z){let W=r.attributes,K=P.attributes,$=0,Y=N.getAttributes();for(let k in Y)if(Y[k].location>=0){let ct=W[k],gt=K[k];if(gt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(M,P,N,z){let W={},K=P.attributes,$=0,Y=N.getAttributes();for(let k in Y)if(Y[k].location>=0){let ct=K[k];ct===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),W[k]=gt,$++}r.attributes=W,r.attributesNum=$,r.index=z}function v(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function _(M){p(M,0)}function p(M,P){let N=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;N[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function w(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function E(M,P,N,z,W,K,$){$===!0?i.vertexAttribIPointer(M,P,N,W,K):i.vertexAttribPointer(M,P,N,z,W,K)}function x(M,P,N,z){v();let W=z.attributes,K=N.getAttributes(),$=P.defaultAttributeValues;for(let Y in K){let k=K[Y];if(k.location>=0){let st=W[Y];if(st===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ct=st.normalized,gt=st.itemSize,Pt=t.get(st);if(Pt===void 0)continue;let qt=Pt.buffer,Kt=Pt.type,Qt=Pt.bytesPerElement,X=Kt===i.INT||Kt===i.UNSIGNED_INT||st.gpuType===vl;if(st.isInterleavedBufferAttribute){let Z=st.data,_t=Z.stride,Ot=st.offset;if(Z.isInstancedInterleavedBuffer){for(let It=0;It<k.locationSize;It++)p(k.location+It,Z.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let It=0;It<k.locationSize;It++)_(k.location+It);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let It=0;It<k.locationSize;It++)E(k.location+It,gt/k.locationSize,Kt,ct,_t*Qt,(Ot+gt/k.locationSize*It)*Qt,X)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z,st.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<k.locationSize;Z++)_(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Z=0;Z<k.locationSize;Z++)E(k.location+Z,gt/k.locationSize,Kt,ct,gt*Qt,gt/k.locationSize*Z*Qt,X)}}else if($!==void 0){let ct=$[Y];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}w()}function A(){U();for(let M in n){let P=n[M];for(let N in P){let z=P[N];for(let W in z)h(z[W].object),delete z[W];delete P[N]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let z=P[N];for(let W in z)h(z[W].object),delete z[W];delete P[N]}delete n[M.id]}function I(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let z=N[M.id];for(let W in z)h(z[W].object),delete z[W];delete N[M.id]}}function U(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:_,disableUnusedAttributes:w}}function _x(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Vn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Rn&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function xx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,_=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{let w=r?0:n,E=w*4,x=p.clippingState||null;l.value=x,x=h(g,d,E,u);for(let A=0;A!==E;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,_=null;if(v!==0){if(_=l.value,g!==!0||_===null){let p=u+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(_===null||_.length<p)&&(_=new Float32Array(p));for(let E=0,x=u;E!==v;++E,x+=4)a.copy(f[E]).applyMatrix4(w,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}function yx(i){let t=new WeakMap;function e(a,o){return o===ml?a.mapping=ls:o===gl&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ml||o===gl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Fo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ar=4,Np=[.125,.215,.35,.446,.526,.582],ps=20,au=new os,Bp=new Ut,ou=null,lu=0,cu=0,hu=!1,ds=(1+Math.sqrt(5))/2,rr=1/ds,Op=[new L(-ds,rr,0),new L(ds,rr,0),new L(-rr,0,ds),new L(rr,0,ds),new L(0,ds,-rr),new L(0,ds,rr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Mx=new L,lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mx}=r;ou=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ou,lu,cu),this._renderer.xr.enabled=hu,t.scissorTest=!1,ec(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ou=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:In,format:yn,colorSpace:ns,depthBuffer:!1},s=Fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bx(r)),this._blurMaterial=Sx(r,t,e)}return s}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,au)}_sceneToCubeUV(t,e,n,s,r){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Bp),f.toneMapping=ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new vn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),_=new Gt(new Cn,v),p=!1,w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(Bp),p=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let A=this._cubeSize;ec(s,x*A,E>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(_,l),f.render(t,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ec(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,au)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Op[(s-r-1)%Op.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Gt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ps-1),v=r/g,_=isFinite(r)?1+Math.floor(h*v):ps;_>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ps}`);let p=[],w=0;for(let I=0;I<ps;++I){let U=I/v,S=Math.exp(-U*U/2);p.push(S),I===0?w+=S:I<_&&(w+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let x=this._sizeLods[s],A=3*x*(s>E-ar?s-E+ar:0),C=4*(this._cubeSize-x);ec(e,A,C,3*x,2*x),l.setRenderTarget(e),l.render(f,au)}};function bx(i){let t=[],e=[],n=[],s=i,r=i-ar+1+Np.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ar?l=Np[a-i+ar-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,_=2,p=1,w=new Float32Array(v*g*u),E=new Float32Array(_*g*u),x=new Float32Array(p*g*u);for(let C=0;C<u;C++){let I=C%3*2/3-1,U=C>2?0:-1,S=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];w.set(S,v*g*C),E.set(d,_*g*C);let M=[C,C,C,C,C,C];x.set(M,p*g*C)}let A=new Ce;A.setAttribute("position",new Me(w,v)),A.setAttribute("uv",new Me(E,_)),A.setAttribute("faceIndex",new Me(x,p)),t.push(A),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fp(i,t,e){let n=new Qe(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ec(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sx(i,t,e){let n=new Float32Array(ps),s=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function zp(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function kp(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function wx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ml||l===gl,h=l===ls||l===cs;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new lr(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new lr(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ex(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,v=0;if(u!==null){let w=u.array;v=u.version;for(let E=0,x=w.length;E<x;E+=3){let A=w[E+0],C=w[E+1],I=w[E+2];d.push(A,C,C,I,I,A)}}else if(g!==void 0){let w=g.array;v=g.version;for(let E=0,x=w.length/3-1;E<x;E+=3){let A=E+0,C=E+1,I=E+2;d.push(A,C,C,I,I,A)}}else return;let _=new(eu(d)?Jr:Yr)(d,1);_.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,_)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Ax(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*a,g),e.update(u,n,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let _=0;for(let p=0;p<g;p++)_+=u[p];e.update(_,n,1)}function f(d,u,g,v){if(g===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],v[p]);else{_.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rx(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let x=o.attributes.position.count*E,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*A*4*f),I=new Xr(C,x,A,f);I.type=Rn,I.needsUpdate=!0;let U=E*4;for(let M=0;M<f;M++){let P=_[M],N=p[M],z=w[M],W=x*A*4*M;for(let K=0;K<P.count;K++){let $=K*U;u===!0&&(s.fromBufferAttribute(P,K),C[W+$+0]=s.x,C[W+$+1]=s.y,C[W+$+2]=s.z,C[W+$+3]=0),g===!0&&(s.fromBufferAttribute(N,K),C[W+$+4]=s.x,C[W+$+5]=s.y,C[W+$+6]=s.z,C[W+$+7]=0),v===!0&&(s.fromBufferAttribute(z,K),C[W+$+8]=s.x,C[W+$+9]=s.y,C[W+$+10]=s.z,C[W+$+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new yt(x,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ix(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var rm=new rn,Vp=new aa(1,1),am=new Xr,om=new Bo,lm=new Kr,Hp=[],Gp=[],Wp=new Float32Array(16),qp=new Float32Array(9),$p=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;$p.set(n),i.uniformMatrix2fv(this.addr,!1,$p),Ve(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;qp.set(n),i.uniformMatrix3fv(this.addr,!1,qp),Ve(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),Ve(e,n)}}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vp.compareFunction=Qh,r=Vp):r=rm,e.setTexture2D(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lm,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||am,s)}function Jx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Ux;case 35674:return Nx;case 35675:return Bx;case 35676:return Ox;case 5124:case 35670:return Fx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Gx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,t){i.uniform1fv(this.addr,t)}function Kx(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function ry(i,t){i.uniform2iv(this.addr,t)}function ay(i,t){i.uniform3iv(this.addr,t)}function oy(i,t){i.uniform4iv(this.addr,t)}function ly(i,t){i.uniform1uiv(this.addr,t)}function cy(i,t){i.uniform2uiv(this.addr,t)}function hy(i,t){i.uniform3uiv(this.addr,t)}function uy(i,t){i.uniform4uiv(this.addr,t)}function fy(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||rm,r[a])}function dy(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||om,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lm,r[a])}function my(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||am,r[a])}function gy(i){switch(i){case 5126:return Zx;case 35664:return Kx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}function _y(i,t,e){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xp(e,c===void 0?new fu(o,i,t):new du(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new pu(o),Xp(e,f)),e=f}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_y(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vy=37297,xy=0;function yy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yp=new Xt;function My(i){ie._getMatrix(Yp,ie.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yy(i.getShaderSource(t),o)}else return r}function by(i,t){let e=My(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sy(i,t){let e;switch(t){case cl:e="Linear";break;case hl:e="Reinhard";break;case ul:e="Cineon";break;case fl:e="ACESFilmic";break;case pl:e="AgX";break;case er:e="Neutral";break;case dl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new L;function wy(){ie.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Ty(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wa(i){return i!==""}function Zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(Cy,Iy)}var Ry=new Map;function Iy(i,t){let e=Jt[t];if(e===void 0){let n=Ry.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mu(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(i){return i.replace(Py,Ly)}function Ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Uy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ny(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function By(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case gp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function Oy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dy(e),c=Uy(e),h=Ny(e),f=By(e),d=Oy(e),u=Ey(e),g=Ty(r),v=s.createProgram(),_,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wa).join(`
`),p.length>0&&(p+=`
`)):(_=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),p=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,by("linearToOutputTexel",e.outputColorSpace),wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=mu(a),a=Zp(a,e),a=Kp(a,e),o=mu(o),o=Zp(o,e),o=Kp(o,e),a=Qp(a),o=Qp(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=w+_+a,x=w+p+o,A=jp(s,s.VERTEX_SHADER,E),C=jp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(C)||"",K=N.trim(),$=z.trim(),Y=W.trim(),k=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,C);else{let ct=Jp(s,A,"vertex"),gt=Jp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+ct+`
`+gt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||Y==="")&&(st=!1);st&&(P.diagnostics={runnable:k,programLog:K,vertexShader:{log:$,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(A),s.deleteShader(C),U=new or(s,v),S=Ay(s,v)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,vy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}var zy=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=zy++,this.code=t,this.usedTimes=0}};function ky(i,t,e,n,s,r,a){let o=new jr,l=new gu,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,M,P,N,z){let W=N.fog,K=z.geometry,$=S.isMeshStandardMaterial?N.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),k=Y&&Y.mapping===va?Y.image.height:null,st=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gt=ct!==void 0?ct.length:0,Pt=0;K.morphAttributes.position!==void 0&&(Pt=1),K.morphAttributes.normal!==void 0&&(Pt=2),K.morphAttributes.color!==void 0&&(Pt=3);let qt,Kt,Qt,X;if(st){let ce=jn[st];qt=ce.vertexShader,Kt=ce.fragmentShader}else qt=S.vertexShader,Kt=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ot=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,re=!!S.map,Je=!!S.matcap,R=!!Y,Te=!!S.aoMap,$t=!!S.lightMap,kt=!!S.bumpMap,wt=!!S.normalMap,Ae=!!S.displacementMap,Et=!!S.emissiveMap,Yt=!!S.metalnessMap,We=!!S.roughnessMap,Ue=S.anisotropy>0,T=S.clearcoat>0,y=S.dispersion>0,V=S.iridescence>0,J=S.sheen>0,et=S.transmission>0,j=Ue&&!!S.anisotropyMap,Rt=T&&!!S.clearcoatMap,ot=T&&!!S.clearcoatNormalMap,Tt=T&&!!S.clearcoatRoughnessMap,At=V&&!!S.iridescenceMap,rt=V&&!!S.iridescenceThicknessMap,mt=J&&!!S.sheenColorMap,zt=J&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,ut=!!S.specularColorMap,jt=!!S.specularIntensityMap,D=et&&!!S.transmissionMap,at=et&&!!S.thicknessMap,lt=!!S.gradientMap,xt=!!S.alphaMap,nt=S.alphaTest>0,Q=!!S.alphaHash,bt=!!S.extensions,Wt=ui;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let xe={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:qt,fragmentShader:Kt,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&z.instanceColor!==null,instancingMorph:Ot&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:re,matcap:Je,envMap:R,envMapMode:R&&Y.mapping,envMapCubeUVHeight:k,aoMap:Te,lightMap:$t,bumpMap:kt,normalMap:wt,displacementMap:d&&Ae,emissiveMap:Et,normalMapObjectSpace:wt&&S.normalMapType===bp,normalMapTangentSpace:wt&&S.normalMapType===Ql,metalnessMap:Yt,roughnessMap:We,anisotropy:Ue,anisotropyMap:j,clearcoat:T,clearcoatMap:Rt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Tt,dispersion:y,iridescence:V,iridescenceMap:At,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:mt,sheenRoughnessMap:zt,specularMap:Ct,specularColorMap:ut,specularIntensityMap:jt,transmission:et,transmissionMap:D,thicknessMap:at,gradientMap:lt,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:xt,alphaTest:nt,alphaHash:Q,combine:S.combine,mapUv:re&&v(S.map.channel),aoMapUv:Te&&v(S.aoMap.channel),lightMapUv:$t&&v(S.lightMap.channel),bumpMapUv:kt&&v(S.bumpMap.channel),normalMapUv:wt&&v(S.normalMap.channel),displacementMapUv:Ae&&v(S.displacementMap.channel),emissiveMapUv:Et&&v(S.emissiveMap.channel),metalnessMapUv:Yt&&v(S.metalnessMap.channel),roughnessMapUv:We&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:Rt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ct&&v(S.specularMap.channel),specularColorMapUv:ut&&v(S.specularColorMap.channel),specularIntensityMapUv:jt&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:xt&&v(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(wt||Ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(re||xt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:re&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(M,S),E(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function E(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let M=g[S.type],P;if(M){let N=jn[M];P=di.clone(N.uniforms)}else P=S.uniforms;return P}function A(S,M){let P;for(let N=0,z=h.length;N<z;N++){let W=h[N];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Fy(i,M,S,r),h.push(P)),P}function C(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function U(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:U}}function Vy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,g,v,_){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:_},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=_),t++,p}function o(f,d,u,g,v,_){let p=a(f,d,u,g,v,_);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,v,_){let p=a(f,d,u,g,v,_);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Hy),n.length>1&&n.sort(d||em),s.length>1&&s.sort(d||em)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Gy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nm,i.set(n,[a])):s>=r.length?(a=new nm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jy(i){let t=new Wy,e=qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ht,a=new Ht;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,v=0,_=0,p=0,w=0,E=0,x=0,A=0,C=0,I=0;c.sort(Xy);for(let S=0,M=c.length;S<M;S++){let P=c[S],N=P.color,z=P.intensity,W=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,f+=N.g*z,d+=N.b*z;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],z);I++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=P.shadow.matrix,w++}n.directional[u]=$,u++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(N).multiplyScalar(z),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;let Y=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=Y.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=K,x++}v++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(N).multiplyScalar(z),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=$,_++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let Y=P.shadow,k=e.get(P);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=$,g++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(z),$.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=$,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==u||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==_||U.hemiLength!==p||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==A||U.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,U.directionalLength=u,U.pointLength=g,U.spotLength=v,U.rectAreaLength=_,U.hemiLength=p,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=A,U.numLightProbes=I,n.version=$y++)}function l(c,h){let f=0,d=0,u=0,g=0,v=0,_=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let E=c[p];if(E.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),f++}else if(E.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),u++}else if(E.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(_),d++}else if(E.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(_),v++}}}return{setup:o,setupView:l,state:n}}function im(i){let t=new jy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Yy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new im(i),t.set(s,[o])):r>=a.length?(o=new im(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`;function Ky(i,t,e){let n=new Ks,s=new yt,r=new yt,a=new oe,o=new Vo({depthPacking:Mp}),l=new Ho,c={},h=e.maxTextureSize,f={[oi]:je,[je]:oi,[un]:un},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Jy,fragmentShader:Zy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Gt(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let p=this.type;this.render=function(C,I,U){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(kn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==Xn&&this.type===Xn,W=p===Xn&&this.type!==Xn;for(let K=0,$=C.length;K<$;K++){let Y=C[K],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();if(s.multiply(st),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,k.mapSize.y=r.y)),k.map===null||z===!0||W===!0){let gt=this.type!==Xn?{minFilter:cn,magFilter:cn}:{};k.map!==null&&k.map.dispose(),k.map=new Qe(s.x,s.y,gt),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ct=k.getViewportCount();for(let gt=0;gt<ct;gt++){let Pt=k.getViewport(gt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),N.viewport(a),k.updateMatrices(Y,gt),n=k.getFrustum(),x(I,U,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Xn&&w(k,U),k.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(S,M,P)};function w(C,I){let U=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qe(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,U,d,v,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,U,u,v,null)}function E(C,I,U,S){let M=null,P=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=M.uuid,z=I.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let K=W[z];K===void 0&&(K=M.clone(),W[z]=K,I.addEventListener("dispose",A)),M=K}if(M.visible=I.visible,M.wireframe=I.wireframe,S===Xn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:f[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=U}return M}function x(C,I,U,S,M){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let z=t.update(C),W=C.material;if(Array.isArray(W)){let K=z.groups;for(let $=0,Y=K.length;$<Y;$++){let k=K[$],st=W[k.materialIndex];if(st&&st.visible){let ct=E(C,st,S,M);C.onBeforeShadow(i,C,I,U,z,ct,k),i.renderBufferDirect(U,null,z,ct,C,k),C.onAfterShadow(i,C,I,U,z,ct,k)}}}else if(W.visible){let K=E(C,W,S,M);C.onBeforeShadow(i,C,I,U,z,K,null),i.renderBufferDirect(U,null,z,K,C,null),C.onAfterShadow(i,C,I,U,z,K,null)}}let N=C.children;for(let z=0,W=N.length;z<W;z++)x(N[z],I,U,S,M)}function A(C){C.target.removeEventListener("dispose",A);for(let U in c){let S=c[U],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Qy={[el]:nl,[il]:al,[sl]:ol,[es]:rl,[nl]:el,[al]:il,[ol]:sl,[rl]:es};function tM(i,t){function e(){let D=!1,at=new oe,lt=null,xt=new oe(0,0,0,0);return{setMask:function(nt){lt!==nt&&!D&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){D=nt},setClear:function(nt,Q,bt,Wt,xe){xe===!0&&(nt*=Wt,Q*=Wt,bt*=Wt),at.set(nt,Q,bt,Wt),xt.equals(at)===!1&&(i.clearColor(nt,Q,bt,Wt),xt.copy(at))},reset:function(){D=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,lt=null,xt=null,nt=null;return{setReversed:function(Q){if(at!==Q){let bt=t.get("EXT_clip_control");Q?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),at=Q;let Wt=nt;nt=null,this.setClear(Wt)}},getReversed:function(){return at},setTest:function(Q){Q?Z(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Q){lt!==Q&&!D&&(i.depthMask(Q),lt=Q)},setFunc:function(Q){if(at&&(Q=Qy[Q]),xt!==Q){switch(Q){case el:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Q}},setLocked:function(Q){D=Q},setClear:function(Q){nt!==Q&&(at&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){D=!1,lt=null,xt=null,nt=null,at=!1}}}function s(){let D=!1,at=null,lt=null,xt=null,nt=null,Q=null,bt=null,Wt=null,xe=null;return{setTest:function(ce){D||(ce?Z(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ce){at!==ce&&!D&&(i.stencilMask(ce),at=ce)},setFunc:function(ce,Jn,Wn){(lt!==ce||xt!==Jn||nt!==Wn)&&(i.stencilFunc(ce,Jn,Wn),lt=ce,xt=Jn,nt=Wn)},setOp:function(ce,Jn,Wn){(Q!==ce||bt!==Jn||Wt!==Wn)&&(i.stencilOp(ce,Jn,Wn),Q=ce,bt=Jn,Wt=Wn)},setLocked:function(ce){D=ce},setClear:function(ce){xe!==ce&&(i.clearStencil(ce),xe=ce)},reset:function(){D=!1,at=null,lt=null,xt=null,nt=null,Q=null,bt=null,Wt=null,xe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,v=!1,_=null,p=null,w=null,E=null,x=null,A=null,C=null,I=new Ut(0,0,0),U=0,S=!1,M=null,P=null,N=null,z=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Y=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=Y>=2);let st=null,ct={},gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),qt=new oe().fromArray(gt),Kt=new oe().fromArray(Pt);function Qt(D,at,lt,xt){let nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(D,Q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<lt;bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(at+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}let X={};X[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(es),kt(!1),wt(Vh),Z(i.CULL_FACE),Te(kn);function Z(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ot(D,at){return f[D]!==at?(i.bindFramebuffer(D,at),f[D]=at,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=at),!0):!1}function It(D,at){let lt=u,xt=!1;if(D){lt=d.get(at),lt===void 0&&(lt=[],d.set(at,lt));let nt=D.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,bt=nt.length;Q<bt;Q++)lt[Q]=i.COLOR_ATTACHMENT0+Q;lt.length=nt.length,xt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(lt)}function re(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Je={[Ii]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};Je[ep]=i.MIN,Je[np]=i.MAX;let R={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(D,at,lt,xt,nt,Q,bt,Wt,xe,ce){if(D===kn){v===!0&&(_t(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),D!==Kd){if(D!==_||ce!==S){if((p!==Ii||x!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,x=Ii),ce)switch(D){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,E=null,A=null,C=null,I.set(0,0,0),U=0,_=D,S=ce}return}nt=nt||at,Q=Q||lt,bt=bt||xt,(at!==p||nt!==x)&&(i.blendEquationSeparate(Je[at],Je[nt]),p=at,x=nt),(lt!==w||xt!==E||Q!==A||bt!==C)&&(i.blendFuncSeparate(R[lt],R[xt],R[Q],R[bt]),w=lt,E=xt,A=Q,C=bt),(Wt.equals(I)===!1||xe!==U)&&(i.blendColor(Wt.r,Wt.g,Wt.b,xe),I.copy(Wt),U=xe),_=D,S=!1}function $t(D,at){D.side===un?_t(i.CULL_FACE):Z(i.CULL_FACE);let lt=D.side===je;at&&(lt=!lt),kt(lt),D.blending===ts&&D.transparent===!1?Te(kn):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xt=D.stencilWrite;o.setTest(xt),xt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function wt(D){D!==Jd?(Z(i.CULL_FACE),D!==P&&(D===Vh?i.cullFace(i.BACK):D===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),P=D}function Ae(D){D!==N&&($&&i.lineWidth(D),N=D)}function Et(D,at,lt){D?(Z(i.POLYGON_OFFSET_FILL),(z!==at||W!==lt)&&(i.polygonOffset(at,lt),z=at,W=lt)):_t(i.POLYGON_OFFSET_FILL)}function Yt(D){D?Z(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function We(D){D===void 0&&(D=i.TEXTURE0+K-1),st!==D&&(i.activeTexture(D),st=D)}function Ue(D,at,lt){lt===void 0&&(st===null?lt=i.TEXTURE0+K-1:lt=st);let xt=ct[lt];xt===void 0&&(xt={type:void 0,texture:void 0},ct[lt]=xt),(xt.type!==D||xt.texture!==at)&&(st!==lt&&(i.activeTexture(lt),st=lt),i.bindTexture(D,at||X[D]),xt.type=D,xt.texture=at)}function T(){let D=ct[st];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(D){qt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qt.copy(D))}function zt(D){Kt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Kt.copy(D))}function Ct(D,at){let lt=c.get(at);lt===void 0&&(lt=new WeakMap,c.set(at,lt));let xt=lt.get(D);xt===void 0&&(xt=i.getUniformBlockIndex(at,D.name),lt.set(D,xt))}function ut(D,at){let xt=c.get(at).get(D);l.get(at)!==xt&&(i.uniformBlockBinding(at,xt,D.__bindingPointIndex),l.set(at,xt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ct={},f={},d=new WeakMap,u=[],g=null,v=!1,_=null,p=null,w=null,E=null,x=null,A=null,C=null,I=new Ut(0,0,0),U=0,S=!1,M=null,P=null,N=null,z=null,W=null,qt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:_t,bindFramebuffer:Ot,drawBuffers:It,useProgram:re,setBlending:Te,setMaterial:$t,setFlipSided:kt,setCullFace:wt,setLineWidth:Ae,setPolygonOffset:Et,setScissorTest:Yt,activeTexture:We,bindTexture:Ue,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:At,texImage3D:rt,updateUBOMapping:Ct,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:Tt,texSubImage2D:J,texSubImage3D:et,compressedTexSubImage2D:j,compressedTexSubImage3D:Rt,scissor:mt,viewport:zt,reset:jt}}function eM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return u?new OffscreenCanvas(T,y):$r("canvas")}function v(T,y,V){let J=1,et=Ue(T);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let j=Math.floor(J*et.width),Rt=Math.floor(J*et.height);f===void 0&&(f=g(j,Rt));let ot=y?g(j,Rt):f;return ot.width=j,ot.height=Rt,ot.getContext("2d").drawImage(T,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+Rt+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function _(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,y,V,J,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=y;if(y===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),y===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Rt=et?Wr:ie.getTransfer(J);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Rt===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(T,y){let V;return T?y===null||y===Bi||y===ir?V=i.DEPTH24_STENCIL8:y===Rn?V=i.DEPTH32F_STENCIL8:y===nr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bi||y===ir?V=i.DEPTH_COMPONENT24:y===Rn?V=i.DEPTH_COMPONENT32F:y===nr&&(V=i.DEPTH_COMPONENT16),V}function A(T,y){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Nn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function C(T){let y=T.target;y.removeEventListener("dispose",C),U(y),y.isVideoTexture&&h.delete(y)}function I(T){let y=T.target;y.removeEventListener("dispose",I),M(y)}function U(T){let y=n.get(T);if(y.__webglInit===void 0)return;let V=T.source,J=d.get(V);if(J){let et=J[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(T),Object.keys(J).length===0&&d.delete(V)}n.remove(T)}function S(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let V=T.source,J=d.get(V);delete J[y.__cacheKey],a.memory.textures--}function M(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let et=0;et<y.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[J][et]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=T.textures;for(let J=0,et=V.length;J<et;J++){let j=n.get(V[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(T)}let P=0;function N(){P=0}function z(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function K(T,y){let V=n.get(T);if(T.isVideoTexture&&Yt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,T,y);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function $(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){X(V,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function Y(T,y){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){X(V,T,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function k(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Z(V,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let st={[Ro]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},ct={[cn]:i.NEAREST,[xp]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},gt={[Sp]:i.NEVER,[Rp]:i.ALWAYS,[wp]:i.LESS,[Qh]:i.LEQUAL,[Ep]:i.EQUAL,[Cp]:i.GEQUAL,[Tp]:i.GREATER,[Ap]:i.NOTEQUAL};function Pt(T,y){if(y.type===Rn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Nn||y.magFilter===_l||y.magFilter===xa||y.magFilter===Ni||y.minFilter===Nn||y.minFilter===_l||y.minFilter===xa||y.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,st[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ct[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ct[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==xa&&y.minFilter!==Ni||y.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qt(T,y){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",C));let J=y.source,et=d.get(J);et===void 0&&(et={},d.set(J,et));let j=W(y);if(j!==T.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[j].usedTimes++;let Rt=et[T.__cacheKey];Rt!==void 0&&(et[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(y)),T.__cacheKey=j,T.__webglTexture=et[j].texture}return V}function Kt(T,y,V){return Math.floor(Math.floor(T/V)/y)}function Qt(T,y,V,J){let j=T.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,J,y.data);else{j.sort((rt,mt)=>rt.start-mt.start);let Rt=0;for(let rt=1;rt<j.length;rt++){let mt=j[Rt],zt=j[rt],Ct=mt.start+mt.count,ut=Kt(zt.start,y.width,4),jt=Kt(mt.start,y.width,4);zt.start<=Ct+1&&ut===jt&&Kt(zt.start+zt.count-1,y.width,4)===ut?mt.count=Math.max(mt.count,zt.start+zt.count-mt.start):(++Rt,j[Rt]=zt)}j.length=Rt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let rt=0,mt=j.length;rt<mt;rt++){let zt=j[rt],Ct=Math.floor(zt.start/4),ut=Math.ceil(zt.count/4),jt=Ct%y.width,D=Math.floor(Ct/y.width),at=ut,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,jt,D,at,lt,V,J,y.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function X(T,y,V){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let et=qt(T,y),j=y.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+V);let Rt=n.get(j);if(j.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ot=ie.getPrimaries(ie.workingColorSpace),Tt=y.colorSpace===fi?null:ie.getPrimaries(y.colorSpace),At=y.colorSpace===fi||ot===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let rt=v(y.image,!1,s.maxTextureSize);rt=We(y,rt);let mt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Ct=E(y.internalFormat,mt,zt,y.colorSpace,y.isVideoTexture);Pt(J,y);let ut,jt=y.mipmaps,D=y.isVideoTexture!==!0,at=Rt.__version===void 0||et===!0,lt=j.dataReady,xt=A(y,rt);if(y.isDepthTexture)Ct=x(y.format===sr,y.type),at&&(D?e.texStorage2D(i.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,rt.width,rt.height,0,mt,zt,null));else if(y.isDataTexture)if(jt.length>0){D&&at&&e.texStorage2D(i.TEXTURE_2D,xt,Ct,jt[0].width,jt[0].height);for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,ut.width,ut.height,0,mt,zt,ut.data);y.generateMipmaps=!1}else D?(at&&e.texStorage2D(i.TEXTURE_2D,xt,Ct,rt.width,rt.height),lt&&Qt(y,rt,mt,zt)):e.texImage2D(i.TEXTURE_2D,0,Ct,rt.width,rt.height,0,mt,zt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ct,jt[0].width,jt[0].height,rt.depth);for(let nt=0,Q=jt.length;nt<Q;nt++)if(ut=jt[nt],y.format!==yn)if(mt!==null)if(D){if(lt)if(y.layerUpdates.size>0){let bt=ru(ut.width,ut.height,y.format,y.type);for(let Wt of y.layerUpdates){let xe=ut.data.subarray(Wt*bt/ut.data.BYTES_PER_ELEMENT,(Wt+1)*bt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Wt,ut.width,ut.height,1,mt,xe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,mt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,mt,zt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,ut.width,ut.height,rt.depth,0,mt,zt,ut.data)}else{D&&at&&e.texStorage2D(i.TEXTURE_2D,xt,Ct,jt[0].width,jt[0].height);for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],y.format!==yn?mt!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Ct,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,mt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,ut.width,ut.height,0,mt,zt,ut.data)}else if(y.isDataArrayTexture)if(D){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ct,rt.width,rt.height,rt.depth),lt)if(y.layerUpdates.size>0){let nt=ru(rt.width,rt.height,y.format,y.type);for(let Q of y.layerUpdates){let bt=rt.data.subarray(Q*nt/rt.data.BYTES_PER_ELEMENT,(Q+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,mt,zt,bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,zt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,mt,zt,rt.data);else if(y.isData3DTexture)D?(at&&e.texStorage3D(i.TEXTURE_3D,xt,Ct,rt.width,rt.height,rt.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,zt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,mt,zt,rt.data);else if(y.isFramebufferTexture){if(at)if(D)e.texStorage2D(i.TEXTURE_2D,xt,Ct,rt.width,rt.height);else{let nt=rt.width,Q=rt.height;for(let bt=0;bt<xt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Ct,nt,Q,0,mt,zt,null),nt>>=1,Q>>=1}}else if(jt.length>0){if(D&&at){let nt=Ue(jt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Ct,nt.width,nt.height)}for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,mt,zt,ut):e.texImage2D(i.TEXTURE_2D,nt,Ct,mt,zt,ut);y.generateMipmaps=!1}else if(D){if(at){let nt=Ue(rt);e.texStorage2D(i.TEXTURE_2D,xt,Ct,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,zt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,mt,zt,rt);_(y)&&p(J),Rt.__version=j.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Z(T,y,V){if(y.image.length!==6)return;let J=qt(T,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let j=n.get(et);if(et.version!==j.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Rt=ie.getPrimaries(ie.workingColorSpace),ot=y.colorSpace===fi?null:ie.getPrimaries(y.colorSpace),Tt=y.colorSpace===fi||Rt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let At=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!At&&!rt?mt[Q]=v(y.image[Q],!0,s.maxCubemapSize):mt[Q]=rt?y.image[Q].image:y.image[Q],mt[Q]=We(y,mt[Q]);let zt=mt[0],Ct=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),jt=E(y.internalFormat,Ct,ut,y.colorSpace),D=y.isVideoTexture!==!0,at=j.__version===void 0||J===!0,lt=et.dataReady,xt=A(y,zt);Pt(i.TEXTURE_CUBE_MAP,y);let nt;if(At){D&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,jt,zt.width,zt.height);for(let Q=0;Q<6;Q++){nt=mt[Q].mipmaps;for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];y.format!==yn?Ct!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,Ct,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,jt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,Ct,ut,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,jt,Wt.width,Wt.height,0,Ct,ut,Wt.data)}}}else{if(nt=y.mipmaps,D&&at){nt.length>0&&xt++;let Q=Ue(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,Ct,ut,mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,mt[Q].width,mt[Q].height,0,Ct,ut,mt[Q].data);for(let bt=0;bt<nt.length;bt++){let xe=nt[bt].image[Q].image;D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,xe.width,xe.height,Ct,ut,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,jt,xe.width,xe.height,0,Ct,ut,xe.data)}}else{D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,ut,mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Ct,ut,mt[Q]);for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,Ct,ut,Wt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,jt,Ct,ut,Wt.image[Q])}}}_(y)&&p(i.TEXTURE_CUBE_MAP),j.__version=et.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function _t(T,y,V,J,et,j){let Rt=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),Tt=E(V.internalFormat,Rt,ot,V.colorSpace),At=n.get(y),rt=n.get(V);if(rt.__renderTarget=y,!At.__hasExternalTextures){let mt=Math.max(1,y.width>>j),zt=Math.max(1,y.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,Tt,mt,zt,y.depth,0,Rt,ot,null):e.texImage2D(et,j,Tt,mt,zt,0,Rt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,Ae(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(T,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let J=y.depthTexture,et=J&&J.isDepthTexture?J.type:null,j=x(y.stencilBuffer,et),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Ae(y);Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,j,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,T)}else{let J=y.textures;for(let et=0;et<J.length;et++){let j=J[et],Rt=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),Tt=E(j.internalFormat,Rt,ot,j.colorSpace),At=Ae(y);V&&Et(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Tt,y.width,y.height):Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let et=J.__webglTexture,j=Ae(y);if(y.depthTexture.format===qs)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===sr)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function re(T){let y=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=J}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=T.texture.mipmaps;J&&J.length>0?It(y.__webglFramebuffer[0],T):It(y.__webglFramebuffer,T)}else if(V){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),Ot(y.__webglDepthbuffer[J],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else{let J=T.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ot(y.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(T,y,V){let J=n.get(T);y!==void 0&&_t(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&re(T)}function R(T){let y=T.texture,V=n.get(T),J=n.get(y);T.addEventListener("dispose",I);let et=T.textures,j=T.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)V.__webglFramebuffer[ot][Tt]=i.createFramebuffer()}else V.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)V.__webglFramebuffer[ot]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ot=0,Tt=et.length;ot<Tt;ot++){let At=n.get(et[ot]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Et(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){let Tt=et[ot];V.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);let At=r.convert(Tt.format,Tt.colorSpace),rt=r.convert(Tt.type),mt=E(Tt.internalFormat,At,rt,Tt.colorSpace,T.isXRRenderTarget===!0),zt=Ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)_t(V.__webglFramebuffer[ot][Tt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt);else _t(V.__webglFramebuffer[ot],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);_(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ot=0,Tt=et.length;ot<Tt;ot++){let At=et[ot],rt=n.get(At),mt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,rt.__webglTexture),Pt(mt,At),_t(V.__webglFramebuffer,T,At,i.COLOR_ATTACHMENT0+ot,mt,0),_(At)&&p(mt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,J.__webglTexture),Pt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)_t(V.__webglFramebuffer[Tt],T,y,i.COLOR_ATTACHMENT0,ot,Tt);else _t(V.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ot,0);_(y)&&p(ot),e.unbindTexture()}T.depthBuffer&&re(T)}function Te(T){let y=T.textures;for(let V=0,J=y.length;V<J;V++){let et=y[V];if(_(et)){let j=w(T),Rt=n.get(et).__webglTexture;e.bindTexture(j,Rt),p(j),e.unbindTexture()}}}let $t=[],kt=[];function wt(T){if(T.samples>0){if(Et(T)===!1){let y=T.textures,V=T.width,J=T.height,et=i.COLOR_BUFFER_BIT,j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(T),ot=y.length>1;if(ot)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Tt=T.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let rt=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,et,i.NEAREST),l===!0&&($t.length=0,kt.length=0,$t.push(i.COLOR_ATTACHMENT0+At),T.depthBuffer&&T.resolveDepthBuffer===!1&&($t.push(j),kt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let rt=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ae(T){return Math.min(s.maxSamples,T.samples)}function Et(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Yt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function We(T,y){let V=T.colorSpace,J=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==ns&&V!==fi&&(ie.getTransfer(V)===le?(J!==yn||et!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function Ue(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=Je,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Et}function nM(i,t){function e(n,s=fi){let r,a=ie.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Xh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===yn)return i.RGBA;if(n===qs)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Kh)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===ba||n===Sa)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Tl||n===Al||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Il)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl||n===Bl||n===Ol||n===Fl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Xl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Jl||n===Zl||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",_=new vu,p={},w=e.getContextAttributes(),E=null,x=null,A=[],C=[],I=new yt,U=null,S=new Xe;S.viewport=new oe;let M=new Xe;M.viewport=new oe;let P=[S,M],N=new Qo,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=A[X];return Z===void 0&&(Z=new Ys,A[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=A[X];return Z===void 0&&(Z=new Ys,A[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=A[X];return Z===void 0&&(Z=new Ys,A[X]=Z),Z.getHandSpace()};function K(X){let Z=C.indexOf(X.inputSource);if(Z===-1)return;let _t=A[Z];_t!==void 0&&(_t.update(X.inputSource,X.frame,c||a),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<A.length;X++){let Z=C[X];Z!==null&&(C[X]=null,A[X].disconnect(Z))}z=null,W=null,_.reset();for(let X in p)delete p[X];t.setRenderTarget(E),u=null,d=null,f=null,s=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ot=null,It=null;w.depth&&(It=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=w.stencil?sr:qs,Ot=w.stencil?ir:Bi);let re={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(re),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Qe(d.textureWidth,d.textureHeight,{format:yn,type:Vn,depthTexture:new aa(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Qe(u.framebufferWidth,u.framebufferHeight,{format:yn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(X){for(let Z=0;Z<X.removed.length;Z++){let _t=X.removed[Z],Ot=C.indexOf(_t);Ot>=0&&(C[Ot]=null,A[Ot].disconnect(_t))}for(let Z=0;Z<X.added.length;Z++){let _t=X.added[Z],Ot=C.indexOf(_t);if(Ot===-1){for(let re=0;re<A.length;re++)if(re>=C.length){C.push(_t),Ot=re;break}else if(C[re]===null){C[re]=_t,Ot=re;break}if(Ot===-1)break}let It=A[Ot];It&&It.connect(_t)}}let k=new L,st=new L;function ct(X,Z,_t){k.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);let Ot=k.distanceTo(st),It=Z.projectionMatrix.elements,re=_t.projectionMatrix.elements,Je=It[14]/(It[10]-1),R=It[14]/(It[10]+1),Te=(It[9]+1)/It[5],$t=(It[9]-1)/It[5],kt=(It[8]-1)/It[0],wt=(re[8]+1)/re[0],Ae=Je*kt,Et=Je*wt,Yt=Ot/(-kt+wt),We=Yt*-kt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(We),X.translateZ(Yt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),It[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ue=Je+Yt,T=R+Yt,y=Ae-We,V=Et+(Ot-We),J=Te*R/T*Ue,et=$t*R/T*Ue;X.projectionMatrix.makePerspective(y,V,J,et,Ue,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function gt(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,_t=X.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),N.near=M.near=S.near=Z,N.far=M.far=S.far=_t,(z!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,W=N.far),N.layers.mask=X.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ot=X.parent,It=N.cameras;gt(N,Ot);for(let re=0;re<It.length;re++)gt(It[re],Ot);It.length===2?ct(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Pt(X,N,Ot)};function Pt(X,Z,_t){_t===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Do*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let qt=null;function Kt(X,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Ot=!1;_t.length!==N.cameras.length&&(N.cameras.length=0,Ot=!0);for(let R=0;R<_t.length;R++){let Te=_t[R],$t=null;if(u!==null)$t=u.getViewport(Te);else{let wt=f.getViewSubImage(d,Te);$t=wt.viewport,R===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let kt=P[R];kt===void 0&&(kt=new Xe,kt.layers.enable(R),kt.viewport=new oe,P[R]=kt),kt.matrix.fromArray(Te.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Te.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set($t.x,$t.y,$t.width,$t.height),R===0&&(N.matrix.copy(kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ot===!0&&N.cameras.push(kt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let R=f.getDepthInformation(_t[0]);R&&R.isValid&&R.texture&&_.init(R,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let R=0;R<_t.length;R++){let Te=_t[R].camera;if(Te){let $t=p[Te];$t||($t=new oa,p[Te]=$t);let kt=f.getCameraImage(Te);$t.sourceTexture=kt}}}}for(let _t=0;_t<A.length;_t++){let Ot=C[_t],It=A[_t];Ot!==null&&It!==void 0&&It.update(Ot,Z,c||a)}qt&&qt(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Qt=new sm;Qt.setAnimationLoop(Kt),this.setAnimationLoop=function(X){qt=X},this.dispose=function(){}}},fs=new hn,rM=new Ht;function aM(i,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,nu(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,w,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),f(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),d(_,p),p.isMeshPhysicalMaterial&&u(_,p,x)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),v(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,w,E):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===je&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===je&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let w=t.get(p),E=w.envMap,x=w.envMapRotation;E&&(_.envMap.value=E,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),_.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(fs)),_.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,w,E){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*w,_.scale.value=E*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function f(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function u(_,p,w){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function v(_,p){let w=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oM(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let x=E.program;n.uniformBlockBinding(w,x)}function c(w,E){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",_));let A=E.program;n.updateUBOMapping(w,A);let C=t.render.frame;r[w.id]!==C&&(d(w),r[w.id]=C)}function h(w){let E=f();w.__bindingPointIndex=E;let x=i.createBuffer(),A=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let E=s[w.id],x=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,I=x.length;C<I;C++){let U=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,M=U.length;S<M;S++){let P=U[S];if(u(P,C,S,A)===!0){let N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],W=0;for(let K=0;K<z.length;K++){let $=z[K],Y=v($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,N+W,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,W),W+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,E,x,A){let C=w.value,I=E+"_"+x;if(A[I]===void 0)return typeof C=="number"||typeof C=="boolean"?A[I]=C:A[I]=C.clone(),!0;{let U=A[I];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return A[I]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(w){let E=w.uniforms,x=0,A=16;for(let I=0,U=E.length;I<U;I++){let S=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,P=S.length;M<P;M++){let N=S[M],z=Array.isArray(N.value)?N.value:[N.value];for(let W=0,K=z.length;W<K;W++){let $=z[W],Y=v($),k=x%A,st=k%Y.boundary,ct=k+st;x+=st,ct!==0&&A-ct<Y.storage&&(x+=A-ct),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=Y.storage}}}let C=x%A;return C>0&&(x+=A-C),w.__size=x,w.__cache={},this}function v(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function _(w){let E=w.target;E.removeEventListener("dispose",_);let x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ic=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),_=null,p=null,w=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=$e;let C=0,I=0,U=null,S=-1,M=null,P=new oe,N=new oe,z=null,W=new Ut(0),K=0,$=e.width,Y=e.height,k=1,st=null,ct=null,gt=new oe(0,0,$,Y),Pt=new oe(0,0,$,Y),qt=!1,Kt=new Ks,Qt=!1,X=!1,Z=new Ht,_t=new L,Ot=new oe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Je(){return U===null?k:1}let R=n;function Te(b,B){return e.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),R===null){let B="webgl2";if(R=Te(B,b),R===null)throw Te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $t,kt,wt,Ae,Et,Yt,We,Ue,T,y,V,J,et,j,Rt,ot,Tt,At,rt,mt,zt,Ct,ut,jt;function D(){$t=new Ex(R),$t.init(),Ct=new nM(R,$t),kt=new vx(R,$t,t,Ct),wt=new tM(R,$t),kt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Ae=new Cx(R),Et=new Vy,Yt=new eM(R,$t,wt,Et,kt,Ct,Ae),We=new yx(x),Ue=new wx(x),T=new U0(R),ut=new gx(R,T),y=new Tx(R,T,Ae,ut),V=new Ix(R,y,T,Ae),rt=new Rx(R,kt,Yt),ot=new xx(Et),J=new ky(x,We,Ue,$t,kt,ut,ot),et=new aM(x,Et),j=new Gy,Rt=new Yy($t),At=new mx(x,We,Ue,wt,V,u,l),Tt=new Ky(x,V,kt),jt=new oM(R,Ae,kt,wt),mt=new _x(R,$t,Ae),zt=new Ax(R,$t,Ae),Ae.programs=J.programs,x.capabilities=kt,x.extensions=$t,x.properties=Et,x.renderLists=j,x.shadowMap=Tt,x.state=wt,x.info=Ae}D();let at=new xu(x,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=$t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=$t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize($,Y,!1))},this.getSize=function(b){return b.set($,Y)},this.setSize=function(b,B,H=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,Y=B,e.width=Math.floor(b*k),e.height=Math.floor(B*k),H===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set($*k,Y*k).floor()},this.setDrawingBufferSize=function(b,B,H){$=b,Y=B,k=H,e.width=Math.floor(b*H),e.height=Math.floor(B*H),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,B,H,G){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,B,H,G),wt.viewport(P.copy(gt).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(Pt)},this.setScissor=function(b,B,H,G){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,B,H,G),wt.scissor(N.copy(Pt).multiplyScalar(k).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){wt.setScissorTest(qt=b)},this.setOpaqueSort=function(b){st=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,H=!0){let G=0;if(b){let O=!1;if(U!==null){let it=U.texture.format;O=it===wl||it===Sl||it===bl}if(O){let it=U.texture.type,dt=it===Vn||it===Bi||it===nr||it===ir||it===xl||it===yl,Mt=At.getClearColor(),vt=At.getClearAlpha(),Ft=Mt.r,Vt=Mt.g,Dt=Mt.b;dt?(g[0]=Ft,g[1]=Vt,g[2]=Dt,g[3]=vt,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Ft,v[1]=Vt,v[2]=Dt,v[3]=vt,R.clearBufferiv(R.COLOR,0,v))}else G|=R.COLOR_BUFFER_BIT}B&&(G|=R.DEPTH_BUFFER_BIT),H&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),At.dispose(),j.dispose(),Rt.dispose(),Et.dispose(),We.dispose(),Ue.dispose(),V.dispose(),ut.dispose(),jt.dispose(),J.dispose(),at.dispose(),at.removeEventListener("sessionstart",Wn),at.removeEventListener("sessionend",zu),Vi.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=Ae.autoReset,B=Tt.enabled,H=Tt.autoUpdate,G=Tt.needsUpdate,O=Tt.type;D(),Ae.autoReset=b,Tt.enabled=B,Tt.autoUpdate=H,Tt.needsUpdate=G,Tt.type=O}function nt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let B=b.target;B.removeEventListener("dispose",Q),bt(B)}function bt(b){Wt(b),Et.remove(b)}function Wt(b){let B=Et.get(b).programs;B!==void 0&&(B.forEach(function(H){J.releaseProgram(H)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,H,G,O,it){B===null&&(B=It);let dt=O.isMesh&&O.matrixWorld.determinant()<0,Mt=Zm(b,B,H,G,O);wt.setMaterial(G,dt);let vt=H.index,Ft=1;if(G.wireframe===!0){if(vt=y.getWireframeAttribute(H),vt===void 0)return;Ft=2}let Vt=H.drawRange,Dt=H.attributes.position,te=Vt.start*Ft,me=(Vt.start+Vt.count)*Ft;it!==null&&(te=Math.max(te,it.start*Ft),me=Math.min(me,(it.start+it.count)*Ft)),vt!==null?(te=Math.max(te,0),me=Math.min(me,vt.count)):Dt!=null&&(te=Math.max(te,0),me=Math.min(me,Dt.count));let Pe=me-te;if(Pe<0||Pe===1/0)return;ut.setup(O,G,Mt,H,vt);let Se,ve=mt;if(vt!==null&&(Se=T.get(vt),ve=zt,ve.setIndex(Se)),O.isMesh)G.wireframe===!0?(wt.setLineWidth(G.wireframeLinewidth*Je()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(O.isLine){let Nt=G.linewidth;Nt===void 0&&(Nt=1),wt.setLineWidth(Nt*Je()),O.isLineSegments?ve.setMode(R.LINES):O.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else O.isPoints?ve.setMode(R.POINTS):O.isSprite&&ve.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ve.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,Re=O._multiDrawCounts,ae=O._multiDrawCount,dn=vt?T.get(vt).bytesPerElement:1,Ms=Et.get(G).currentProgram.getUniforms();for(let pn=0;pn<ae;pn++)Ms.setValue(R,"_gl_DrawID",pn),ve.render(Nt[pn]/dn,Re[pn])}else if(O.isInstancedMesh)ve.renderInstances(te,Pe,O.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,Nt);ve.renderInstances(te,Pe,Re)}else ve.render(te,Pe)};function xe(b,B,H){b.transparent===!0&&b.side===un&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Fa(b,B,H),b.side=oi,b.needsUpdate=!0,Fa(b,B,H),b.side=un):Fa(b,B,H)}this.compile=function(b,B,H=null){H===null&&(H=b),p=Rt.get(H),p.init(B),E.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let it=O.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let Mt=it[dt];xe(Mt,H,O),G.add(Mt)}else xe(it,H,O),G.add(it)}),p=E.pop(),G},this.compileAsync=function(b,B,H=null){let G=this.compile(b,B,H);return new Promise(O=>{function it(){if(G.forEach(function(dt){Et.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){O(b);return}setTimeout(it,10)}$t.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ce=null;function Jn(b){ce&&ce(b)}function Wn(){Vi.stop()}function zu(){Vi.start()}let Vi=new sm;Vi.setAnimationLoop(Jn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(b){ce=b,at.setAnimationLoop(b),b===null?Vi.stop():Vi.start()},at.addEventListener("sessionstart",Wn),at.addEventListener("sessionend",zu),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,B,U),p=Rt.get(b,E.length),p.init(B),E.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Kt.setFromProjectionMatrix(Z,Un,B.reversedDepth),X=this.localClippingEnabled,Qt=ot.init(this.clippingPlanes,X),_=j.get(b,w.length),_.init(),w.push(_),at.enabled===!0&&at.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Ec(it,B,-1/0,x.sortObjects)}Ec(b,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(st,ct),re=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,re&&At.addToRenderList(_,b),this.info.render.frame++,Qt===!0&&ot.beginShadows();let H=p.state.shadowsArray;Tt.render(H,b,B),Qt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=_.opaque,O=_.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(O.length>0)for(let dt=0,Mt=it.length;dt<Mt;dt++){let vt=it[dt];Vu(G,O,b,vt)}re&&At.render(b);for(let dt=0,Mt=it.length;dt<Mt;dt++){let vt=it[dt];ku(_,b,vt,vt.viewport)}}else O.length>0&&Vu(G,O,b,B),re&&At.render(b),ku(_,b,B);U!==null&&I===0&&(Yt.updateMultisampleRenderTarget(U),Yt.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(x,b,B),ut.resetDefaultState(),S=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],Qt===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function Ec(b,B,H,G){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Kt.intersectsSprite(b)){G&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let dt=V.update(b),Mt=b.material;Mt.visible&&_.push(b,dt,Mt,H,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Kt.intersectsObject(b))){let dt=V.update(b),Mt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ot.copy(dt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(Mt)){let vt=dt.groups;for(let Ft=0,Vt=vt.length;Ft<Vt;Ft++){let Dt=vt[Ft],te=Mt[Dt.materialIndex];te&&te.visible&&_.push(b,dt,te,H,Ot.z,Dt)}}else Mt.visible&&_.push(b,dt,Mt,H,Ot.z,null)}}let it=b.children;for(let dt=0,Mt=it.length;dt<Mt;dt++)Ec(it[dt],B,H,G)}function ku(b,B,H,G){let O=b.opaque,it=b.transmissive,dt=b.transparent;p.setupLightsView(H),Qt===!0&&ot.setGlobalState(x.clippingPlanes,H),G&&wt.viewport(P.copy(G)),O.length>0&&Oa(O,B,H),it.length>0&&Oa(it,B,H),dt.length>0&&Oa(dt,B,H),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Vu(b,B,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Qe(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?In:Vn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],dt=G.viewport||P;it.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);let Mt=x.getRenderTarget(),vt=x.getActiveCubeFace(),Ft=x.getActiveMipmapLevel();x.setRenderTarget(it),x.getClearColor(W),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),re&&At.render(H);let Vt=x.toneMapping;x.toneMapping=ui;let Dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Qt===!0&&ot.setGlobalState(x.clippingPlanes,G),Oa(b,H,G),Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it),$t.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let me=0,Pe=B.length;me<Pe;me++){let Se=B[me],ve=Se.object,Nt=Se.geometry,Re=Se.material,ae=Se.group;if(Re.side===un&&ve.layers.test(G.layers)){let dn=Re.side;Re.side=je,Re.needsUpdate=!0,Hu(ve,H,G,Nt,Re,ae),Re.side=dn,Re.needsUpdate=!0,te=!0}}te===!0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it))}x.setRenderTarget(Mt,vt,Ft),x.setClearColor(W,K),Dt!==void 0&&(G.viewport=Dt),x.toneMapping=Vt}function Oa(b,B,H){let G=B.isScene===!0?B.overrideMaterial:null;for(let O=0,it=b.length;O<it;O++){let dt=b[O],Mt=dt.object,vt=dt.geometry,Ft=dt.group,Vt=dt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),Mt.layers.test(H.layers)&&Hu(Mt,B,H,vt,Vt,Ft)}}function Hu(b,B,H,G,O,it){b.onBeforeRender(x,B,H,G,O,it),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,B,H,G,b,it),O.transparent===!0&&O.side===un&&O.forceSinglePass===!1?(O.side=je,O.needsUpdate=!0,x.renderBufferDirect(H,B,G,O,b,it),O.side=oi,O.needsUpdate=!0,x.renderBufferDirect(H,B,G,O,b,it),O.side=un):x.renderBufferDirect(H,B,G,O,b,it),b.onAfterRender(x,B,H,G,O,it)}function Fa(b,B,H){B.isScene!==!0&&(B=It);let G=Et.get(b),O=p.state.lights,it=p.state.shadowsArray,dt=O.state.version,Mt=J.getParameters(b,O.state,it,B,H),vt=J.getProgramCacheKey(Mt),Ft=G.programs;G.environment=b.isMeshStandardMaterial?B.environment:null,G.fog=B.fog,G.envMap=(b.isMeshStandardMaterial?Ue:We).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",Q),Ft=new Map,G.programs=Ft);let Vt=Ft.get(vt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===dt)return Wu(b,Mt),Vt}else Mt.uniforms=J.getUniforms(b),b.onBeforeCompile(Mt,x),Vt=J.acquireProgram(Mt,vt),Ft.set(vt,Vt),G.uniforms=Mt.uniforms;let Dt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=ot.uniform),Wu(b,Mt),G.needsLights=Qm(b),G.lightsStateVersion=dt,G.needsLights&&(Dt.ambientLightColor.value=O.state.ambient,Dt.lightProbe.value=O.state.probe,Dt.directionalLights.value=O.state.directional,Dt.directionalLightShadows.value=O.state.directionalShadow,Dt.spotLights.value=O.state.spot,Dt.spotLightShadows.value=O.state.spotShadow,Dt.rectAreaLights.value=O.state.rectArea,Dt.ltc_1.value=O.state.rectAreaLTC1,Dt.ltc_2.value=O.state.rectAreaLTC2,Dt.pointLights.value=O.state.point,Dt.pointLightShadows.value=O.state.pointShadow,Dt.hemisphereLights.value=O.state.hemi,Dt.directionalShadowMap.value=O.state.directionalShadowMap,Dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Dt.spotShadowMap.value=O.state.spotShadowMap,Dt.spotLightMatrix.value=O.state.spotLightMatrix,Dt.spotLightMap.value=O.state.spotLightMap,Dt.pointShadowMap.value=O.state.pointShadowMap,Dt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function Gu(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=or.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Wu(b,B){let H=Et.get(b);H.outputColorSpace=B.outputColorSpace,H.batching=B.batching,H.batchingColor=B.batchingColor,H.instancing=B.instancing,H.instancingColor=B.instancingColor,H.instancingMorph=B.instancingMorph,H.skinning=B.skinning,H.morphTargets=B.morphTargets,H.morphNormals=B.morphNormals,H.morphColors=B.morphColors,H.morphTargetsCount=B.morphTargetsCount,H.numClippingPlanes=B.numClippingPlanes,H.numIntersection=B.numClipIntersection,H.vertexAlphas=B.vertexAlphas,H.vertexTangents=B.vertexTangents,H.toneMapping=B.toneMapping}function Zm(b,B,H,G,O){B.isScene!==!0&&(B=It),Yt.resetTextureUnits();let it=B.fog,dt=G.isMeshStandardMaterial?B.environment:null,Mt=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ns,vt=(G.isMeshStandardMaterial?Ue:We).get(G.envMap||dt),Ft=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!H.morphAttributes.position,te=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,Pe=ui;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pe=x.toneMapping);let Se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=Se!==void 0?Se.length:0,Nt=Et.get(G),Re=p.state.lights;if(Qt===!0&&(X===!0||b!==M)){let en=b===M&&G.id===S;ot.setState(G,b,en)}let ae=!1;G.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Re.state.version||Nt.outputColorSpace!==Mt||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==vt||G.fog===!0&&Nt.fog!==it||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==Vt||Nt.morphTargets!==Dt||Nt.morphNormals!==te||Nt.morphColors!==me||Nt.toneMapping!==Pe||Nt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Nt.__version=G.version);let dn=Nt.currentProgram;ae===!0&&(dn=Fa(G,B,O));let Ms=!1,pn=!1,yr=!1,Ie=dn.getUniforms(),wn=Nt.uniforms;if(wt.useProgram(dn.program)&&(Ms=!0,pn=!0,yr=!0),G.id!==S&&(S=G.id,pn=!0),Ms||M!==b){wt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ie.setValue(R,"projectionMatrix",b.projectionMatrix),Ie.setValue(R,"viewMatrix",b.matrixWorldInverse);let on=Ie.map.cameraPosition;on!==void 0&&on.setValue(R,_t.setFromMatrixPosition(b.matrixWorld)),kt.logarithmicDepthBuffer&&Ie.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ie.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,pn=!0,yr=!0)}if(O.isSkinnedMesh){Ie.setOptional(R,O,"bindMatrix"),Ie.setOptional(R,O,"bindMatrixInverse");let en=O.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ie.setValue(R,"boneTexture",en.boneTexture,Yt))}O.isBatchedMesh&&(Ie.setOptional(R,O,"batchingTexture"),Ie.setValue(R,"batchingTexture",O._matricesTexture,Yt),Ie.setOptional(R,O,"batchingIdTexture"),Ie.setValue(R,"batchingIdTexture",O._indirectTexture,Yt),Ie.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&Ie.setValue(R,"batchingColorTexture",O._colorsTexture,Yt));let En=H.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&rt.update(O,H,dn),(pn||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Ie.setValue(R,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(wn.envMap.value=vt,wn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),pn&&(Ie.setValue(R,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&Km(wn,yr),it&&G.fog===!0&&et.refreshFogUniforms(wn,it),et.refreshMaterialUniforms(wn,G,k,Y,p.state.transmissionRenderTarget[b.id]),or.upload(R,Gu(Nt),wn,Yt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(or.upload(R,Gu(Nt),wn,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ie.setValue(R,"center",O.center),Ie.setValue(R,"modelViewMatrix",O.modelViewMatrix),Ie.setValue(R,"normalMatrix",O.normalMatrix),Ie.setValue(R,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let en=G.uniformsGroups;for(let on=0,Tc=en.length;on<Tc;on++){let Hi=en[on];jt.update(Hi,dn),jt.bind(Hi,dn)}}return dn}function Km(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Qm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,B,H){let G=Et.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Et.get(b.texture).__webglTexture=B,Et.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let H=Et.get(b);H.__webglFramebuffer=B,H.__useDefaultFramebuffer=B===void 0};let tg=R.createFramebuffer();this.setRenderTarget=function(b,B=0,H=0){U=b,C=B,I=H;let G=!0,O=null,it=!1,dt=!1;if(b){let vt=Et.get(b);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(b);else if(vt.__hasExternalTextures)Yt.rebindTextures(b,Et.get(b.texture).__webglTexture,Et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Dt=b.depthTexture;if(vt.__boundDepthTexture!==Dt){if(Dt!==null&&Et.has(Dt)&&(b.width!==Dt.image.width||b.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(b)}}let Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(dt=!0);let Vt=Et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?O=Vt[B][H]:O=Vt[B],it=!0):b.samples>0&&Yt.useMultisampledRTT(b)===!1?O=Et.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[H]:O=Vt,P.copy(b.viewport),N.copy(b.scissor),z=b.scissorTest}else P.copy(gt).multiplyScalar(k).floor(),N.copy(Pt).multiplyScalar(k).floor(),z=qt;if(H!==0&&(O=tg),wt.bindFramebuffer(R.FRAMEBUFFER,O)&&G&&wt.drawBuffers(b,O),wt.viewport(P),wt.scissor(N),wt.setScissorTest(z),it){let vt=Et.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,H)}else if(dt){let vt=B;for(let Ft=0;Ft<b.textures.length;Ft++){let Vt=Et.get(b.textures[Ft]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ft,Vt.__webglTexture,H,vt)}}else if(b!==null&&H!==0){let vt=Et.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(b,B,H,G,O,it,dt,Mt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){wt.bindFramebuffer(R.FRAMEBUFFER,vt);try{let Ft=b.textures[Mt],Vt=Ft.format,Dt=Ft.type;if(!kt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-G&&H>=0&&H<=b.height-O&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),R.readPixels(B,H,G,O,Ct.convert(Vt),Ct.convert(Dt),it))}finally{let Ft=U!==null?Et.get(U).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(b,B,H,G,O,it,dt,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt)if(B>=0&&B<=b.width-G&&H>=0&&H<=b.height-O){wt.bindFramebuffer(R.FRAMEBUFFER,vt);let Ft=b.textures[Mt],Vt=Ft.format,Dt=Ft.type;if(!kt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.bufferData(R.PIXEL_PACK_BUFFER,it.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),R.readPixels(B,H,G,O,Ct.convert(Vt),Ct.convert(Dt),0);let me=U!==null?Et.get(U).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,me);let Pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Pp(R,Pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,it),R.deleteBuffer(te),R.deleteSync(Pe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,H=0){let G=Math.pow(2,-H),O=Math.floor(b.image.width*G),it=Math.floor(b.image.height*G),dt=B!==null?B.x:0,Mt=B!==null?B.y:0;Yt.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,dt,Mt,O,it),wt.unbindTexture()};let eg=R.createFramebuffer(),ng=R.createFramebuffer();this.copyTextureToTexture=function(b,B,H=null,G=null,O=0,it=null){it===null&&(O!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=O,O=0):it=0);let dt,Mt,vt,Ft,Vt,Dt,te,me,Pe,Se=b.isCompressedTexture?b.mipmaps[it]:b.image;if(H!==null)dt=H.max.x-H.min.x,Mt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Ft=H.min.x,Vt=H.min.y,Dt=H.isBox3?H.min.z:0;else{let En=Math.pow(2,-O);dt=Math.floor(Se.width*En),Mt=Math.floor(Se.height*En),b.isDataArrayTexture?vt=Se.depth:b.isData3DTexture?vt=Math.floor(Se.depth*En):vt=1,Ft=0,Vt=0,Dt=0}G!==null?(te=G.x,me=G.y,Pe=G.z):(te=0,me=0,Pe=0);let ve=Ct.convert(B.format),Nt=Ct.convert(B.type),Re;B.isData3DTexture?(Yt.setTexture3D(B,0),Re=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Re=R.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Re=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let ae=R.getParameter(R.UNPACK_ROW_LENGTH),dn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ms=R.getParameter(R.UNPACK_SKIP_PIXELS),pn=R.getParameter(R.UNPACK_SKIP_ROWS),yr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Se.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ft),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Dt);let Ie=b.isDataArrayTexture||b.isData3DTexture,wn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let En=Et.get(b),en=Et.get(B),on=Et.get(En.__renderTarget),Tc=Et.get(en.__renderTarget);wt.bindFramebuffer(R.READ_FRAMEBUFFER,on.__webglFramebuffer),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Tc.__webglFramebuffer);for(let Hi=0;Hi<vt;Hi++)Ie&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(b).__webglTexture,O,Dt+Hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,it,Pe+Hi)),R.blitFramebuffer(Ft,Vt,dt,Mt,te,me,dt,Mt,R.DEPTH_BUFFER_BIT,R.NEAREST);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Et.has(b)){let En=Et.get(b),en=Et.get(B);wt.bindFramebuffer(R.READ_FRAMEBUFFER,eg),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ng);for(let on=0;on<vt;on++)Ie?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,En.__webglTexture,O,Dt+on):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,En.__webglTexture,O),wn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,it,Pe+on):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,it),O!==0?R.blitFramebuffer(Ft,Vt,dt,Mt,te,me,dt,Mt,R.COLOR_BUFFER_BIT,R.NEAREST):wn?R.copyTexSubImage3D(Re,it,te,me,Pe+on,Ft,Vt,dt,Mt):R.copyTexSubImage2D(Re,it,te,me,Ft,Vt,dt,Mt);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else wn?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Re,it,te,me,Pe,dt,Mt,vt,ve,Nt,Se.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Re,it,te,me,Pe,dt,Mt,vt,ve,Se.data):R.texSubImage3D(Re,it,te,me,Pe,dt,Mt,vt,ve,Nt,Se):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,it,te,me,dt,Mt,ve,Nt,Se.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,it,te,me,Se.width,Se.height,ve,Se.data):R.texSubImage2D(R.TEXTURE_2D,it,te,me,dt,Mt,ve,Nt,Se);R.pixelStorei(R.UNPACK_ROW_LENGTH,ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ms),R.pixelStorei(R.UNPACK_SKIP_ROWS,pn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,yr),it===0&&B.generateMipmaps&&R.generateMipmap(Re),wt.unbindTexture()},this.initRenderTarget=function(b){Et.get(b).__webglFramebuffer===void 0&&Yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Yt.setTextureCube(b,0):b.isData3DTexture?Yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Yt.setTexture2DArray(b,0):Yt.setTexture2D(b,0),wt.unbindTexture()},this.resetState=function(){C=0,I=0,U=null,wt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var hr=8e3,Mn=null,lM={i16:Int16Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array,f32:Float32Array,u32:Uint32Array};async function dm(i,t){let e=await fetch(i),n=+e.headers.get("content-length")||142e4,s=e.body.getReader(),r=[],a=0;for(;;){let{done:x,value:A}=await s.read();if(x)break;r.push(A),a+=A.length,t?.(Math.min(1,a/n))}let o=new Uint8Array(a),l=0;for(let x of r)o.set(x,l),l+=x.length;let c=new TextEncoder().encode("jueguitos");for(let x=0;x<4096;x++)o[x]^=c[x%9];let h=await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=new DataView(h).getUint32(4,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(h,8,f))),u=8+f,g=([x,A,C])=>new lM[C](h,u+x,A),v=x=>{let A=g(x.p),C=g(x.n),I=A.length/3,U=new Float32Array(I*3),S=new Float32Array(I*3);for(let P=0;P<I;P++){let N=P*3;U[N]=A[N]/hr,U[N+1]=A[N+2]/hr,U[N+2]=-A[N+1]/hr,S[N]=C[N]/127,S[N+1]=C[N+2]/127,S[N+2]=-C[N+1]/127}let M=new Ce;if(M.setAttribute("position",new Me(U,3)),M.setAttribute("normal",new Me(S,3)),M.setAttribute("skinIndex",new Me(new Uint8Array(g(x.j)),4)),M.setAttribute("skinWeight",new Me(new Uint8Array(g(x.w)),4,!0)),x.c){let P=g(x.c),N=new Float32Array(P.length);for(let z=0;z<P.length;z++)N[z]=(P[z]/255)**2.2;M.setAttribute("color",new Me(N,3))}return x.u&&M.setAttribute("uv",new Me(new Float32Array(g(x.u)),2)),M.setIndex(new Me(new Uint16Array(g(x.i)),1)),M},_={};for(let x in d.chars){_[x]={};for(let A in d.chars[x])_[x][A]=v(d.chars[x][A])}let p={};for(let x in d.shared)p[x]=v(d.shared[x]);let w={};for(let x in d.clips)w[x]={f:d.clips[x].f,loop:d.clips[x].loop,d:g(d.clips[x].d)};let E=d.bones.map(x=>new Ht().compose(new L(x.p[0],x.p[2],-x.p[1]),new sn(x.q[1],x.q[3],-x.q[2],x.q[0]),new L(x.s,x.s,x.s)).invert());return Mn={chars:_,sh:p,clips:w,inv:E,nb:d.bones.length,idx:Object.fromEntries(d.bones.map((x,A)=>[x.n,A]))},Mn}var cM=new Ee({vertexColors:!0,roughness:.62}),hM=new Ee({vertexColors:!0,roughness:.35}),uM=new Ee({color:"#f4fffc",roughness:.5}),fM=["neutral","alegre","enojado","triste","guino"],hm={enojado:1,triste:1},Mu=new sn,um=new sn,fm=new L,ur=class{constructor(t,e,n="10",{guantes:s=!1,puno:r="#ff2f92",sombra:a=!0}={}){this.g=new _n,this.id=t;let o=Mn.nb,l=Array.from({length:o},()=>new Zs);l.forEach(f=>this.g.add(f)),this.h=l,this.sk=new sa(l,Mn.inv),this.m={};let c=(f,d,u)=>{let g=new na(d,u);return g.bind(this.sk,new Ht),g.frustumCulled=!1,g.castShadow=a,g.receiveShadow=a&&f!=="kit",this.g.add(g),this.m[f]=g,g},h=Mn.chars[t];for(let f in h)c(f,h[f],f==="base"?cM:hM);this.tex=new Li($u(e,n)),this.tex.colorSpace=$e,this.tex.anisotropy=8,this.km=new Ee({map:this.tex,roughness:.8}),c("kit",Mn.sh.jersey,this.km),s&&(c("gu",Mn.sh.glove,uM),this.pm=new Ee({color:r,roughness:.6}),c("pu",Mn.sh.cuff,this.pm)),this.cara("neutral"),this.act=null,this.ant=null,this.mez=1,this.clip("idle",{fade:0}),this.t0=Math.random()*5,this.paso(0)}cara(t){this.exp=t;for(let n of fM)this.m[n]&&(this.m[n].visible=n===t);let e=!!this.m.shut;this.m.open&&(this.m.open.visible=!(e&&hm[t])),e&&(this.m.shut.visible=!!hm[t])}clip(t,{fade:e=.18,vel:n=1,desde:s=0}={}){this.ant=this.act,this.act={c:Mn.clips[t],n:t,t:s,vel:n},this.mez=e?0:1,this.fade=e||1}muestra(t,e,n,s){let{c:r}=t,a=t.t*24;r.loop?a%=r.f:a=Math.min(a,r.f-1);let o=Math.floor(a),l=r.loop?(o+1)%r.f:Math.min(o+1,r.f-1),c=a-o,h=Mn.nb*8,f=o*h+e*8,d=l*h+e*8,u=r.d,g=v=>u[f+v]+(u[d+v]-u[f+v])*c;return n.set(g(0)/hr,g(2)/hr,-g(1)/hr),s.set(u[f+4],u[f+6],-u[f+5],u[f+3]).normalize(),um.set(u[d+4],u[d+6],-u[d+5],u[d+3]).normalize(),s.slerp(um,c),g(7)/8e3}paso(t){this.act.t+=t*this.act.vel,this.ant&&(this.ant.t+=t*this.ant.vel),this.mez<1?this.mez=Math.min(1,this.mez+t/this.fade):this.ant=null;let e=this.mez*this.mez*(3-2*this.mez);for(let n=0;n<Mn.nb;n++){let s=this.h[n],r=this.muestra(this.act,n,s.position,s.quaternion);if(this.ant){let a=this.muestra(this.ant,n,fm,Mu);s.position.lerpVectors(fm,s.position.clone(),e),s.quaternion.copy(Mu.slerp(s.quaternion,e)),r=a+(r-a)*e}s.scale.setScalar(r)}this.sk.boneTexture&&(this.sk.boneTexture.needsUpdate=!0)}manos(t,e){let n={c:Mn.clips[t],t:e/24},s=new L,r=new L;for(let a of["hand.l","hand.r"])this.muestra(n,Mn.idx[a],s,Mu),r.add(s);return r.multiplyScalar(.5)}fin(){this.tex.dispose(),this.km.dispose(),this.pm?.dispose(),this.sk.dispose(),this.g.removeFromParent()}};var fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dM=new os(-1,1,1,-1,0,1),bu=class extends Ce{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},pM=new bu,Oi=class{constructor(t){this._mesh=new Gt(pM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var rc=class extends bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=di.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Oi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ea=class extends bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ac=class extends bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rc(fr),this.copyPass.material.blending=kn,this.clock=new _a}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ea!==void 0&&(a instanceof Ea?n=!0:a instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lc=class extends bn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dr=class i extends bn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Qe(r,a,{type:In});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Qe(r,a,{type:In});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=pm;this.highPassUniforms=di.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=di.clone(fr.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,blending:hi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new Oi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};dr.BlurDirectionX=new yt(1,0);dr.BlurDirectionY=new yt(0,1);var Ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cc=class extends bn{constructor(){super(),this.uniforms=di.clone(Ta.uniforms),this.material=new fa({name:Ta.name,uniforms:this.uniforms,vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader}),this._fsQuad=new Oi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===er?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hc=class extends is{constructor(){super();let t=new Cn;t.deleteAttribute("uv");let e=new Ee({side:je}),n=new Ee,s=new ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pi(t,n,6),o=new Ne;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Gt(t,pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Gt(t,pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Gt(t,pr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Gt(t,pr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Gt(t,pr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Gt(t,pr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function pr(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}var de=(i,t,e)=>new L(i,t,e),ze=(i,t)=>i+Math.random()*(t-i),gs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Su=i=>(i=gs(i),i*i*(3-2*i)),wu=i=>1-(1-gs(i))**3,Aa=3.5,Eu=3.7,ms=1.9,Yn=.24,mr=de(0,Yn,7.2),Ca=.86,mm=[[-2.55,2.85],[0,3.05],[2.55,2.85],[-2.6,.5],[0,.42],[2.6,.5]].map(([i,t])=>de(i,t,0)),gr=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},_r=(i,t={})=>{let e=new Li(i);return e.colorSpace=$e,Object.assign(e,t),e},uc=class{constructor(t,e="alta"){this.r=new ic({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=tl,this.r.toneMapping=er,this.r.toneMappingExposure=1;let n=this.s=new is;this.cam=new Xe(40,16/9,.1,200),this.cam.position.set(1.4,2.1,14),this.mira=de(0,1.8,0),this.t=0,this.anim=0,this.actores=[],this.tareas=new Set,this.fps=[],this.humor=.15,this.camObj=null,this.sac=0;let s=new lr(this.r);n.environment=s.fromScene(new hc,.04).texture,n.environmentIntensity=.26,n.background=_r(gr(8,256,(r,a,o)=>{let l=r.createLinearGradient(0,0,0,o);l.addColorStop(0,"#050114"),l.addColorStop(.55,"#170a45"),l.addColorStop(1,"#3a1478"),r.fillStyle=l,r.fillRect(0,0,a,o)})),n.fog=new Qr("#1b0b4e",26,62),this.luces(),this.cancha(),this.gradas(),this.porteria(),this.balon(),this.confeti(),this.armarPost(),this.calidad(e),addEventListener("resize",()=>this.tam()),this.tam()}luces(){let t=this.s;t.add(new ma("#93a2ff","#1a4a44",.55));let e=this.key=new tr("#fff4e2",2.5);e.position.set(-7,13,12),e.target.position.set(0,0,3),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-4e-4,e.shadow.normalBias=.03,e.shadow.radius=5,Object.assign(e.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}),t.add(e,e.target);for(let[n,s,r,a]of[["#4ad8ff",-9,-7,1.5],["#ff4fae",9,-6,1.5]]){let o=new tr(n,a);o.position.set(s,7,r),t.add(o)}}cancha(){let t=gr(1024,1024,(o,l,c)=>{for(let h=0;h<16;h++)o.fillStyle=h%2?"#0c4a3d":"#0f5c49",o.fillRect(0,h*c/16,l,c/16+1);for(let h=0;h<26e3;h++)o.fillStyle=`rgba(${Math.random()<.5?"0,40,30":"160,255,200"},.05)`,o.fillRect(Math.random()*l,Math.random()*c,2,5)}),e=_r(t,{wrapS:1e3,wrapT:1e3,anisotropy:8});e.repeat.set(3,3);let n=new Gt(new zn(90,90),new Ee({map:e,roughness:.95}));n.rotation.x=-Math.PI/2,n.position.z=10,n.receiveShadow=!0,this.s.add(n);let s=new Ee({color:"#b9c9d6",roughness:.9}),r=(o,l,c,h)=>{let f=new Gt(new zn(c,h),s);f.rotation.x=-Math.PI/2,f.position.set(o,.012,l),f.receiveShadow=!0,this.s.add(f)};r(0,0,44,.12),r(0,4.2,14.12,.12),r(-7,2.1,.12,4.2),r(7,2.1,.12,4.2),r(0,12.5,30,.12),r(-15,6.25,.12,12.5),r(15,6.25,.12,12.5);let a=new Gt(new ca(.17,24),s);a.rotation.x=-Math.PI/2,a.position.set(0,.014,mr.z),this.s.add(a)}gradas(){let t=this.s,e=9,n=23,s=1.12,r=1.7,a=.98,o=2.25,l=12,c=["#170a3d","#211052"].map(Y=>new Ee({color:Y,roughness:.9})),h=(Y,k)=>[(n+Y*s)*Math.sin(k),r+Y*a,l-(n+Y*s)*Math.cos(k)];for(let Y=0;Y<e;Y++){let k=[],st=[],gt=n+Y*s-.55,Pt=gt+s+.03,qt=r+Y*a;for(let X=0;X<=64;X++){let Z=(X/64-.5)*o,_t=Math.sin(Z),Ot=Math.cos(Z);k.push(gt*_t,Y?qt-a:0,l-gt*Ot,gt*_t,qt,l-gt*Ot,Pt*_t,qt,l-Pt*Ot)}for(let X=0;X<64;X++){let Z=X*3;st.push(Z,Z+3,Z+4,Z,Z+4,Z+1,Z+1,Z+4,Z+5,Z+1,Z+5,Z+2)}let Kt=new Ce;Kt.setAttribute("position",new se(k,3)),Kt.setIndex(st),Kt.computeVertexNormals();let Qt=new Gt(Kt,c[Y%2]);Qt.material.side=un,t.add(Qt)}let f=[];for(let Y=0;Y<e;Y++){let k=Math.floor((n+Y*s)*o/.82);for(let st=0;st<k;st++)Math.random()<.93&&f.push(h(Y,((st+.5*(Y%2)+ze(-.12,.12))/k-.5)*o))}let d=f.sort(()=>Math.random()-.5),u=this.nPub=d.length,g=new ci(.38,10,7),v=new ci(.3,10,7),_=new la(.09,.34,2,6);g.scale(1,1.2,1);let p=new Float32Array(u),w=new Ht,E=new Ut,x=["#ff3d9a","#7a3df0","#2ad8d0","#ffd640","#e9e4ff","#ff7a3c","#4e6bf0"],A=["#f6c453","#8a5a3c","#f2a48c","#b9b4c9","#ffe3c2","#e07a3a"];this.uP={t:{value:0},e:{value:.15}};let C=Y=>(Y.onBeforeCompile=k=>{k.uniforms.uT=this.uP.t,k.uniforms.uE=this.uP.e,k.vertexShader=`attribute float fase;uniform float uT;uniform float uE;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=abs(sin(uT*(3.2+uE*3.)+fase*6.283));transformed.y+=q*(.05+uE*.62)*(.5+.5*fract(fase*7.3));`)},Y),I=(Y,k,st,ct=0)=>{let gt=Y.clone();gt.setAttribute("fase",new ss(p,1));let Pt=new Pi(gt,C(new Ee({roughness:.85})),u);return d.forEach((qt,Kt)=>{p[Kt]=p[Kt]||Math.random(),w.makeTranslation(qt[0]+ct,qt[1]+st,qt[2]),Pt.setMatrixAt(Kt,w),Pt.setColorAt(Kt,E.set(k[Math.floor(p[Kt]*997)%k.length]))}),Pt.material.color.setScalar(.36),Pt.material.envMapIntensity=.5,Pt.frustumCulled=!1,t.add(Pt),Pt};this.pub=[I(g,x,.36),I(v,A,.98),I(_,A,1.2,-.36),I(_,A,1.2,.36)];let U=260,S=new Float32Array(U*3),M=new Float32Array(U);for(let Y=0;Y<U;Y++){let k=f[Math.floor(Math.random()*f.length)];S.set([k[0]*.985,k[1]+ze(.9,1.5),k[2]+.3],Y*3),M[Y]=Math.random()}let P=new Ce;P.setAttribute("position",new Me(S,3)),P.setAttribute("fase",new Me(M,1)),t.add(new ra(P,new Le({transparent:!0,depthWrite:!1,blending:hi,uniforms:{t:this.uP.t,e:this.uP.e},vertexShader:"attribute float fase;uniform float t;uniform float e;varying float a;void main(){float k=fract(t*(.16+fase*.2)+fase*13.);a=smoothstep(.0,.02,k)*(1.-smoothstep(.02,.10+e*.1,k));vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a*260./-m.z;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.97,.9)*a*smoothstep(.5,.0,d)*1.6,1.);}"})));let N=new vn({color:new Ut(2.6,2.5,2.3),fog:!1}),z=new Ee({color:"#1a0d44"}),W=_r(gr(128,128,Y=>{let k=Y.createRadialGradient(64,64,2,64,64,64);k.addColorStop(0,"rgba(225,225,255,.75)"),k.addColorStop(.3,"rgba(150,150,255,.22)"),k.addColorStop(1,"rgba(90,80,255,0)"),Y.fillStyle=k,Y.fillRect(0,0,128,128)}));for(let[Y,k,st]of[[-19,13.8,-10],[-7,14.4,-19],[7,14.4,-19],[19,13.8,-10]]){let ct=new _n;ct.position.set(Y,k,st),ct.lookAt(0,2,8);let gt=new Gt(new Cn(4.6,2.5,.4),z);ct.add(gt);let Pt=new ci(.4,14,10);for(let Qt=0;Qt<4;Qt++)for(let X=0;X<2;X++){let Z=new Gt(Pt,N);Z.position.set(-1.6+Qt*1.07,-.55+X*1.1,.25),Z.scale.z=.4,ct.add(Z)}let qt=new ea(new Js({map:W,blending:hi,depthWrite:!1,fog:!1}));qt.scale.set(15,11,1),qt.position.z=1.2,ct.add(qt),t.add(ct);let Kt=new Gt(new rs(.22,.3,k,10),z);Kt.position.set(Y,k/2-1,st-.4),t.add(Kt)}this.led=gr(2048,64,()=>{}),this.ledT=_r(this.led,{wrapS:1e3}),this.ledT.repeat.set(1.6,1),this.letrero("Jueguitos"),new vn({map:this.ledT,toneMapped:!1}).color.setScalar(.92);let $=(Y,k,st,ct,gt)=>{let Pt=this.ledT.clone();Pt.repeat.set(gt,1);let qt=new Gt(new Cn(Y,1,.16),[z,z,z,z,new vn({map:Pt,color:"#b5b0c8"}),z]);qt.position.set(k,.5,st),qt.rotation.y=ct,t.add(qt),(this.ledM||=[]).push(Pt)};$(30,0,-5.6,0,1),$(16,-20.7,-.6,.72,.53),$(16,20.7,-.6,-.72,.53)}letrero(t,e="#ff2f92",n="#25e6d6"){let s=this.led.getContext("2d"),r=[["#12063a","#ffffff"],[e,"#ffffff"],["#12063a",n],[n,"#12063a"]];s.font="400 46px Anton, Impact, sans-serif",s.textAlign="center",s.textBaseline="middle",t=[].concat(t);for(let a=0;a<8;a++){let o=t[a%t.length];s.fillStyle=r[a%4][0],s.fillRect(a*256,0,257,64),s.fillStyle=r[a%4][1],s.fillText(o,a*256+128,35,236)}this.ledT.needsUpdate=!0,this.ledM?.forEach(a=>a.needsUpdate=!0)}porteria(){let t=this.s,e=new Ee({color:"#ffffff",roughness:.3}),n=(u,g,v)=>{let _=g.clone().sub(u),p=new Gt(new rs(v,v,_.length(),16),e);p.position.copy(u).addScaledVector(_,.5),p.quaternion.setFromUnitVectors(de(0,1,0),_.normalize()),p.castShadow=!0,t.add(p)},s=Aa+.1,r=Eu+.1;n(de(-s,0,0),de(-s,r,0),.1),n(de(s,0,0),de(s,r,0),.1),n(de(-s-.1,r,0),de(s+.1,r,0),.1);for(let u of[-s,s])n(de(u,r,0),de(u,r,-.9),.045),n(de(u,r,-.9),de(u,0,-ms),.045);let a=gr(64,64,u=>{u.clearRect(0,0,64,64),u.strokeStyle="#fff",u.lineWidth=7,u.strokeRect(0,0,64,64)}),o=_r(a,{wrapS:1e3,wrapT:1e3,anisotropy:8}),l=(u,g)=>{let v=o.clone();return v.repeat.set(u,g),new vn({map:v,transparent:!0,side:un,depthWrite:!1,color:"#c9cdf5",opacity:.85})},c=new zn(2*s,1,28,14),h=c.attributes.position;for(let u=0;u<h.count;u++){let g=h.getY(u)+.5;h.setXYZ(u,h.getX(u),g*r,-ms+(ms-.9)*g)}this.red=new Gt(c,l(26,14)),this.red0=h.array.slice(),t.add(this.red);let f=new zn(2*s,.9),d=new Gt(f,l(26,3.4));d.rotation.x=-Math.PI/2,d.position.set(0,r,-.45),t.add(d);for(let u of[-s,s]){let g=new Ce;g.setAttribute("position",new se([u,0,0,u,0,-ms,u,r,-.9,u,r,0],3)),g.setAttribute("uv",new se([0,0,1,0,.47,1,0,1],2)),g.setIndex([0,1,2,0,2,3]),t.add(new Gt(g,l(7,14)))}this.golpe=null}balon(){let t=1.618033988749895,e=[];for(let u of[1,-1])for(let g of[t,-t])e.push([0,u,g],[u,g,0],[g,0,u]);let n=Math.hypot(1,t);e.forEach(u=>u.forEach((g,v)=>u[v]=g/n));let s=(u,g)=>u[0]*g[0]+u[1]*g[1]+u[2]*g[2],r=e.map((u,g)=>e.map((v,_)=>[s(u,v),_]).filter(([v,_])=>_!==g&&v>.4).map(v=>v[1])),a=e.map((u,g)=>{let v=e[r[g][0]],_=s(u,v),p=v.map((E,x)=>E-u[x]*_),w=Math.hypot(...p);return p=p.map(E=>E/w),[p,[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]]]}),o=512,l=256,c=gr(o,l,u=>{let g=u.createImageData(o,l),v=Math.PI/5;for(let _=0;_<l;_++)for(let p=0;p<o;p++){let w=(_+.5)/l*Math.PI,E=(p+.5)/o*2*Math.PI,x=[-Math.cos(E)*Math.sin(w),Math.cos(w),Math.sin(E)*Math.sin(w)],A=0,C=-2;e.forEach((P,N)=>{let z=s(P,x);z>C&&(C=z,A=N)});let I=Math.acos(Math.min(1,C)),U=Math.atan2(s(a[A][1],x),s(a[A][0],x)),S=.36*Math.cos(v)/Math.cos((U%(2*v)+2*v)%(2*v)-v),M=[246,246,250];if(I<S)M=[24,20,48];else for(let P of r[A]){let N=e[P],z=e[A],W=[z[1]*N[2]-z[2]*N[1],z[2]*N[0]-z[0]*N[2],z[0]*N[1]-z[1]*N[0]],K=Math.hypot(...W);if(Math.abs(s(W,x))/K<.016&&s(N,x)>.35){M=[90,90,120];break}}g.data.set([...M,255],(_*o+p)*4)}u.putImageData(g,0,0)}),h=this.b=new Gt(new ci(Yn,32,20),new Ee({map:_r(c),roughness:.35}));h.castShadow=!0,h.position.copy(mr),this.s.add(h),this.bv=de(0,0,0),this.fis=!1;let f=14;this.est=[];let d=new vn({color:"#8ff6ec",transparent:!0,blending:hi,depthWrite:!1});for(let u=0;u<f;u++){let g=new Gt(new ci(Yn*.9*(1-u/f),10,8),d.clone());g.material.opacity=0,this.s.add(g),this.est.push(g)}this.hist=[]}confeti(){let e=new zn(.13,.2),n=this.cf=new Pi(e,new Ee({side:un,roughness:.5,emissive:"#444444"}),420),s=new Ut;this.cp=Array.from({length:420},(a,o)=>(n.setColorAt(o,s.set(["#ff3d9a","#25e6d6","#ffd640","#ffffff","#7a3df0"][o%5])),{p:de(0,-5,0),v:de(0,0,0),r:ze(0,6),w:ze(-7,7),viva:!1})),n.frustumCulled=!1,this.s.add(n);let r=new Ht().makeTranslation(0,-9,0);for(let a=0;a<420;a++)n.setMatrixAt(a,r)}lanzarConfeti(t=de(0,0,3),e=1,n){let s=new Ut,r=420*e;this.cp.forEach((a,o)=>{if(r--<=0)return;let l=o%2?-1:1;a.p.set(t.x+l*ze(4,5.5),ze(0,.5),t.z+ze(-1,1)),a.v.set(-l*ze(1.5,6),ze(8,14),ze(-2.5,2.5)),a.viva=!0,n&&this.cf.setColorAt(o,s.set(n[o%n.length]))}),n&&(this.cf.instanceColor.needsUpdate=!0)}armarPost(){this.comp=new oc(this.r),this.comp.addPass(new lc(this.s,this.cam)),this.bloom=new dr(new yt(256,256),.38,.5,.95),this.comp.addPass(this.bloom),this.comp.addPass(new cc)}calidad(t){this.q=t;let e={alta:1,media:.65,baja:.35}[t];this.pub?.forEach((n,s)=>{n.count=Math.floor(this.nPub*e),n.visible=s<2||t!=="baja"}),this.r.shadowMap.enabled=t!=="baja",this.key.castShadow=t!=="baja",this.s.traverse(n=>{n.material&&[].concat(n.material).forEach(s=>s.needsUpdate=!0)}),this.tam()}tam(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight,s=Math.min(devicePixelRatio||1,{alta:1.5,media:1,baja:.7}[this.q]||1);this.r.setPixelRatio(s),this.r.setSize(e,n,!1),this.comp?.setPixelRatio(s),this.comp?.setSize(e,n),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}poner(t,e){this.quitar(),this.idK=t.c;let n=fe(t.c),s=fe(e.c);this.k=new ur(t.p,n,"10"),this.p=new ur(e.p,qu(s,n),"1",{guantes:!0,puno:s.c[0]==="#f5f7fa"||s.c[0]==="#f7f8fb"?s.c[1]:s.c[0]});for(let r of[this.k,this.p])r.g.scale.setScalar(Ca),this.s.add(r.g),this.actores.push(r);this.reinicio()}vitrina(t,e){this.quitar(),t.forEach((n,s)=>{let r=new ur(n.p,fe(n.c),"10");r.g.scale.setScalar(Ca);let a=t.length,o=(s-(a-1)/2)*Math.min(3.1,11/a);r.g.position.set(o,0,e===void 0?4.5+Math.abs(o)*.1:5),r.g.rotation.y=-o*.07,e===void 0?(r.clip(s%2?"idle":"menu",{desde:s*.4}),r.cara(["alegre","guino","neutral"][s%3])):(r.clip(s===e?"fest":"triste"),r.cara(s===e?"alegre":"triste")),this.s.add(r.g),this.actores.push(r)}),this.b.visible=!1}podio(t=3){let e=[[0,1.75,"#ffc928","#12063a",1],[-2.95,1.15,"#e4e6f5","#35187a",2],[2.95,.7,"#ff8a3c","#12063a",3]],n=4.2;if(!this.pod){this.pod=new _n;for(let[s,r,a,o,l]of e){let c=document.createElement("canvas");c.width=512,c.height=Math.round(512*r/2.85);let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,512,c.height),h.fillStyle="#ffffff55",h.fillRect(0,0,512,14),h.fillStyle=o,h.textAlign="center",h.textBaseline="middle",h.font=`${Math.round(c.height*.82)}px Anton`,h.fillText(l,256,c.height*.55);let f=new Li(c);f.colorSpace=$e,f.anisotropy=8;let d=new Ee({color:a,roughness:.45}),u=new Ee({map:f,roughness:.45}),g=new Gt(new Cn(2.9,r,2.3),[d,d,d,d,u,d]);g.position.set(s,r/2,n),g.castShadow=g.receiveShadow=!0,g.userData.k=l,this.pod.add(g)}this.s.add(this.pod)}return this.pod.visible=!0,this.pod.children.forEach(s=>{s.visible=s.userData.k<=t}),e.map(([s,r])=>[s,r,n+.1])}quitar(){this.pod&&(this.pod.visible=!1),this.tareas.clear(),this.fis=!1,this.vel=1,this.est.forEach(t=>t.material.opacity=0),this.tro&&(this.tro.visible=!1),this.actores.forEach(t=>t.fin()),this.actores=[],this.k=this.p=null}reinicio(){this.tareas.clear(),this.fis=!1,this.b.visible=!0,this.b.position.copy(mr),this.b.scale.setScalar(1),this.golpe=null,this.hist=[],this.est.forEach(t=>t.material.opacity=0),this.k&&(this.k.g.position.set(-1,0,mr.z+2.1),this.k.g.rotation.set(0,Math.PI-.42,0),this.k.clip("idle"),this.k.cara("neutral"),this.p.g.position.set(0,0,.35),this.p.g.rotation.set(0,0,0),this.p.clip("gk"),this.p.cara("enojado"))}camara(t,e,n=0,s){let r={p0:this.cam.position.clone(),m0:this.mira.clone(),f0:this.cam.fov,p:de(...t),m:de(...e),f:s||this.cam.fov,t:0,d:n};n?this.camObj=r:(this.cam.position.copy(r.p),this.mira.copy(r.m),this.cam.fov=r.f,this.cam.updateProjectionMatrix(),this.camObj=null)}tarea(t,e){return new Promise(n=>{let s={t:0,d:t,f:e,ok:n};this.tareas.add(s),e(0)})}espera(t){return this.tarea(t,()=>{})}async tirar(t,e,n={},s=!1){let r=t!==e,a=this.k,o=this.p,l=this.b,c=.3;this.camara([3.5,2.7,15.4],[.15,1.55,0],1,32),a.clip("run",{vel:1.25}),a.cara("enojado");let h=a.g.position.clone(),f=de(c,0,mr.z+.62);await this.tarea(.72,w=>{a.g.position.lerpVectors(h,f,w),a.g.rotation.y=Math.PI-.42*(1-w)-.12}),a.clip("kick",{fade:.06,vel:1.15});let d=7/24/1.15;await this.espera(d),n.patada?.(),this.sac=.12;let u=mm[t].clone().add(de(ze(-.12,.12),ze(-.08,.08),0));r||(u.x*=.84,u.z=e===4?.95:1.12);let g=mr.clone(),v=.62,_=g.clone().lerp(u,.5).add(de((u.x?Math.sign(u.x):ze(-1,1))*.8,u.y>1.5?.9:.25,0));this.lance(e,r?null:u,v),u.x<0?this.camara([2.9,2.2,6],[u.x*.3,1.75,0],.5,52):this.camara([2.7+u.x*.1,2.2,7],[u.x*.42,1.75,0],.6,46);let p=de(-1,ze(-.6,.6),0).normalize();if(await this.tarea(v,w=>{s&&(this.vel=w>.3&&w<1?.3:1);let E=w*(1.18-.18*w),x=1-E;l.position.set(0,0,0).addScaledVector(g,x*x).addScaledVector(_,2*x*E).addScaledVector(u,E*E),l.rotateOnWorldAxis(p,.32),this.rastro()}),this.vel=1,n.contacto?.(r),this.fis=!0,r)this.bv.set(u.x*.5,u.y>1.5?1:.8,-15),this.enRed=!1,this.sac=.22;else{let w=e%3===1;this.bv.set(w?ze(-1.4,1.4):Math.sign(u.x)*ze(2.5,4),ze(2.4,4),ze(4.5,6.5)),this.sac=.2}return this.humor=1,await this.espera(.55),r}lance(t,e,n){let s=this.p,r=t%3-1,a=t<3,o=n*.12,l=s.g.position.clone(),c=(e||mm[t]).clone();if(c.z=0,e||(c.x*=.84),!r){let w=a?"salto":"bajo",E=a?11:9;s.clip(w,{fade:.08,vel:E/24/(n*.95)});let x=s.manos(w,E).multiplyScalar(Ca);this.tarea(1.5,A=>{let C=A*1.5,I=wu((C-o)/(n-o)),U=gs((C-n)/.45);s.g.position.x=l.x+(c.x-x.x)*I,s.g.position.y=Math.max(0,(c.y-.1-x.y)*I*(a?1:0))*(1-U*U)});return}s.clip("vuelo",{fade:.08,vel:10/24/(n*.8)});let h=-r*(a?.95:1.42),f=s.manos("vuelo",12).multiplyScalar(Ca),d=Math.cos(h),u=Math.sin(h),g=f.x*d-f.y*u,v=f.x*u+f.y*d,_=c.x-g,p=Math.max(-.05,c.y-v);this.tarea(1.9,w=>{let E=w*1.9,x=wu((E-o)/(n-o)),A=gs((E-n)/.42),C=A*A;s.g.position.x=l.x+_*x+r*.35*wu(A),s.g.position.y=p*x*(1-C)+.42*C*Ca+(a?0:.22*Math.sin(Math.PI*gs((E-o)/(n-o)))),s.g.rotation.z=h*Su((E-o*.5)/(n*.75))+(-r*1.5-h)*C})}rastro(){this.hist.unshift(this.b.position.clone()),this.hist.length=Math.min(this.hist.length,28),this.est.forEach((t,e)=>{let n=this.hist[Math.min(e*1+1,this.hist.length-1)];n&&t.position.copy(n),t.material.opacity=.3*(1-e/this.est.length)})}async reaccion(t){let[e,n]=t?[this.k,this.p]:[this.p,this.k];if(e.cara("alegre"),n.cara("triste"),t){e.g.rotation.y=.35,e.clip("fest",{fade:.15,vel:1.1});let s=e.g.position;this.lanzarConfeti(de(s.x,0,s.z),.8,[...fe(this.idK).c.slice(0,3),"#ffffff","#ffd640"]),this.camara([s.x+1.5,1.5,s.z+5],[s.x+.1,1.55,s.z],.55,42),await this.espera(.35),this.p.clip("triste",{fade:.5}),this.levanta(this.p)}else n.clip("triste",{fade:.35}),n.g.rotation.y=Math.PI*.72,await this.levanta(e,.45),e.clip("fest",{fade:.2,vel:1.1}),this.lanzarConfeti(de(e.g.position.x*.5,0,1.2),.45,["#25e6d6","#ffffff","#ffd640"]),this.camara([e.g.position.x*.8+1.3,1.6,6.4],[e.g.position.x,1.6,.4],.55,40)}levanta(t,e=.6){let n=t.g.position.y,s=t.g.rotation.z;for(let r of[...this.tareas])r.d>1.4&&this.tareas.delete(r);return this.tarea(e,r=>{let a=Su(r);t.g.position.y=n*(1-a),t.g.rotation.z=s*(1-a)})}paso(t){this.t+=t,this.uP.t.value=this.t,this.humor+=(.15-this.humor)*t*.35,this.uP.e.value+=(this.humor-this.uP.e.value)*Math.min(1,t*6),this.ledM.forEach(n=>n.offset.x=this.t*.03);for(let n of[...this.tareas]){n.t+=t;let s=gs(n.t/n.d);n.f(s),s>=1&&(this.tareas.delete(n),n.ok())}this.actores.forEach(n=>n.paso(t)),this.tro?.visible&&(this.tro.rotation.y+=t*.9),this.fis&&this.fisica(t),this.golpe&&this.ondaRed(t);let e=this.camObj;if(e){e.t+=t;let n=Su(e.t/e.d);this.cam.position.lerpVectors(e.p0,e.p,n),this.mira.lerpVectors(e.m0,e.m,n),this.cam.fov=e.f0+(e.f-e.f0)*n,this.cam.updateProjectionMatrix(),n>=1&&(this.camObj=null)}this.sac*=Math.exp(-t*7),this.cam.lookAt(this.mira.x+Math.sin(this.t*.6)*.03+ze(-1,1)*this.sac*.3,this.mira.y+Math.cos(this.t*.5)*.03+ze(-1,1)*this.sac*.3,this.mira.z),this.pasoConfeti(t),this.est.forEach(n=>{this.fis&&(n.material.opacity*=Math.exp(-t*6))})}fisica(t){let e=this.b,n=this.bv,s=3;for(let r=0;r<s;r++){let a=t/s;n.y-=11*a,e.position.addScaledVector(n,a),e.position.y<Yn&&(e.position.y=Yn,n.y<0&&(n.y*=-.52),Math.abs(n.y)<.5&&(n.y=0),n.x*=.93,n.z*=.93);let o=-ms+(ms-.9)*gs(e.position.y/Eu)+Yn*.6;e.position.z<o&&e.position.z>-ms-1&&Math.abs(e.position.x)<Aa+.1&&n.z<0&&(this.golpe||(this.golpe={x:e.position.x,y:e.position.y,t:0,f:Math.min(1,-n.z/12)}),e.position.z=Math.max(e.position.z,o-.38*this.golpe.f),n.z*=-.07,n.x*=.3,n.y*=.3),e.position.z<0&&Math.abs(e.position.x)>Aa-Yn&&(e.position.x=Math.sign(e.position.x)*(Aa-Yn),n.x*=-.3)}e.rotateOnWorldAxis(de(1,0,0),n.z*t/Yn*.7),e.rotateOnWorldAxis(de(0,0,1),-n.x*t/Yn*.7)}ondaRed(t){let e=this.golpe;e.t+=t;let n=this.red.geometry.attributes.position,s=this.red0,r=e.f*.75*Math.exp(-e.t*2.6)*Math.cos(e.t*9);for(let a=0;a<n.count;a++){let o=s[a*3],l=s[a*3+1],c=Math.hypot(o-e.x,l-e.y),h=Math.min(1,(Aa+.1-Math.abs(o))*1.6)*Math.min(1,(Eu+.1-l)*1.6);n.setZ(a,s[a*3+2]-r*Math.exp(-c*c*.55)*h)}n.needsUpdate=!0,e.t>2.6&&(this.golpe=null)}pasoConfeti(t){let e=new Ht,n=new sn,s=new hn,r=de(1,1,1),a=!1;this.cp.forEach((o,l)=>{o.viva&&(a=!0,o.v.y-=9*t,o.v.multiplyScalar(Math.exp(-t*1.3)),o.v.y<-2.1&&(o.v.y=-2.1),o.r+=o.w*t,o.p.addScaledVector(o.v,t),o.p.x+=Math.sin(o.r)*t*.6,o.p.y<.02&&(o.p.y=.02,o.v.set(0,0,0),o.w=0),e.compose(o.p,n.setFromEuler(s.set(o.w?o.r:Math.PI/2,o.r*.7,0)),r),this.cf.setMatrixAt(l,e))}),a&&(this.cf.instanceMatrix.needsUpdate=!0)}limpiarConfeti(){this.cp.forEach(e=>{e.viva=!1});let t=new Ht().makeTranslation(0,-9,0);this.cp.forEach((e,n)=>this.cf.setMatrixAt(n,t)),this.cf.instanceMatrix.needsUpdate=!0}planoTurno(t=.9){this.camara([3.9,3,17.6],[-.1,1.75,0],t,32)}dibujar(){this.oculto||(this.q==="alta"?this.comp.render():this.r.render(this.s,this.cam))}correr(){let t=performance.now(),e=n=>{requestAnimationFrame(e);let s=(n-t)/1e3;t=n,s<1&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+s),this.avanza(Math.min(.12,s)),this.dibujar()};requestAnimationFrame(e),setInterval(()=>{let n=performance.now();n-t>200&&(this.avanza(Math.min(1.2,(n-t)/1e3)),t=n)},100)}avanza(t){let e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.paso(t/e*(this.vel||1))}mediaFps(){let t=this.fpsT&&!this.oculto?this.fpsN/this.fpsT:60;return this.fpsN=this.fpsT=0,t}trofeo(t,e){if(!this.tro){let n=this.tro=new _n,s=new Ee({color:"#ffbf2b",metalness:.9,roughness:.22,emissive:"#5a3300",emissiveIntensity:.5}),r=[[0,.5],[.34,.5],[.36,.58],[.16,.66],[.09,.78],[.09,.98],[.2,1.08],[.42,1.3],[.53,1.62],[.56,1.95],[.5,1.96],[.46,1.64],[.3,1.36],[0,1.25]].map(([o,l])=>new yt(o,l));n.add(new Gt(new ha(r,40),s));for(let o of[-1,1]){let l=new Gt(new ua(.27,.055,12,28),s);l.position.set(o*.56,1.6,0),l.scale.y=1.15,n.add(l)}let a=new Gt(new rs(.42,.5,.5,32),new Ee({color:"#2a1270",roughness:.4}));a.position.y=.25,n.add(a),n.traverse(o=>o.castShadow=!0),this.s.add(n)}this.tro.visible=!0,this.tro.position.set(t,0,e)}};var fc=class{constructor(){this.b={},this.vm=.6,this.ve=.8,this.pide=null,this.act=null}async abrir(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.c=new t,this.c.resume?.();let e=()=>{let s=this.c.createGain();return s.connect(this.c.destination),s};this.gm=e(),this.ge=e(),this.vol(this.vm,this.ve),this.pub=this.c.createGain(),this.pub.gain.value=0,this.pub.connect(this.ge);let n=async s=>{try{this.b[s]=await this.c.decodeAudioData(await(await fetch(`s/${s}.mp3`)).arrayBuffer())}catch{}};if(await Promise.all(["silbato","patada","gol","uy"].map(n)),await n("menu"),this.musica(this.pide,!0),await n("publico"),this.b.publico){let s=this.c.createBufferSource();s.buffer=this.b.publico,s.loop=!0,s.connect(this.pub),s.start()}await n("partido"),this.musica(this.pide,!0),await n("garra"),await n("pista"),this.musica(this.pide,!0),await n("campana"),this.musica(this.pide,!0),await n("casa"),this.musica(this.pide,!0),await n("escon"),this.musica(this.pide,!0),await n("globo"),this.musica(this.pide,!0),await n("esquiva"),this.musica(this.pide,!0),await n("dibuja"),this.musica(this.pide,!0),await n("galleta"),this.musica(this.pide,!0)}vol(t,e){if(this.vm=t,this.ve=e,this.c){let n=this.c.currentTime;this.gm.gain.setTargetAtTime(t*1.05,n,.05),this.ge.gain.setTargetAtTime(e*e*1.2,n,.05)}}musica(t){if(this.pide=t,!this.c||!this.b[t]||this.act?.k===t)return;let e=this.c.currentTime;if(this.act){let r=this.act;r.g.gain.setTargetAtTime(0,e,.35),r.s.stop(e+2)}let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],n.loop=!0,s.gain.value=0,s.gain.setTargetAtTime(t==="partido"?.7:.8,e,.5),n.connect(s).connect(this.gm),n.start(),this.act={k:t,s:n,g:s}}gente(t){this.c&&this.pub.gain.setTargetAtTime(t,this.c.currentTime,.4)}toca(t,e=1){if(!this.c||!this.b[t])return;let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],s.gain.value=e,n.connect(s).connect(this.ge),n.start()}tono(t,e="square",n=.12){if(!this.c)return;let s=this.c.currentTime;for(let[r,a,o,l]of t){let c=this.c.createOscillator(),h=this.c.createGain();c.type=e,c.frequency.setValueAtTime(r,s+o),l&&c.frequency.exponentialRampToValueAtTime(l,s+o+a),h.gain.setValueAtTime(0,s+o),h.gain.linearRampToValueAtTime(n,s+o+.008),h.gain.exponentialRampToValueAtTime(5e-4,s+o+a),c.connect(h).connect(this.ge),c.start(s+o),c.stop(s+o+a+.02)}}entra(){this.tono([[523,.1,0],[784,.16,.09]],"triangle",.3)}boton(){this.tono([[420,.09,0,760]],"triangle",.28)}tic(t){this.tono([[t?1180:880,.06,0]],"square",.07)}listo(){this.tono([[660,.07,0],[990,.12,.06]],"triangle",.26)}zas(){if(!this.c)return;let t=this.c.sampleRate*.35,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let l=0;l<t;l++)n[l]=Math.random()*2-1;let s=this.c.createBufferSource(),r=this.c.createBiquadFilter(),a=this.c.createGain(),o=this.c.currentTime;s.buffer=e,r.type="bandpass",r.Q.value=1.4,r.frequency.setValueAtTime(400,o),r.frequency.exponentialRampToValueAtTime(3200,o+.22),a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.3,o+.1),a.gain.exponentialRampToValueAtTime(.001,o+.34),s.connect(r).connect(a).connect(this.ge),s.start()}bien(){this.tono([[784,.1,0],[988,.1,.09],[1319,.26,.18]],"triangle",.28)}mal(){this.tono([[330,.16,0,250],[262,.16,.16,200],[196,.5,.32,110]],"sawtooth",.14)}apesta(){this.tono([[95,.18,0,70],[88,.2,.16,60],[80,.55,.34,45]],"sawtooth",.3)}sopla(t){this.tono([[260+420*t,.06,0,330+520*t]],"triangle",.16)}pum(){if(!this.c)return;let t=this.c.sampleRate*.3,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let a=0;a<t;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/t*9);let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=e,r.gain.value=.8,s.connect(r).connect(this.ge),s.start(),this.tono([[180,.18,0,50]],"sine",.5)}chico(){this.tono([[620,.4,0,210],[500,.3,.3,120]],"sawtooth",.1)}redoble(t){if(!this.c)return;let e=this.c.sampleRate,n=Math.floor(e*(t+1.6)),s=this.c.createBuffer(1,n,e),r=s.getChannelData(0),a=0;for(;a<t;){let c=a/t,h=.22+.6*c*c,f=Math.floor(a*e),d=Math.floor(e*.07);for(let u=0;u<d&&f+u<n;u++)r[f+u]+=((Math.random()*2-1)*.75+Math.sin(u/e*6.283*185)*.5)*Math.exp(-u/d*6)*h*(.8+Math.random()*.4);a+=.062-.02*c}for(let c=Math.floor(t*e);c<n;c++){let h=(c-t*e)/e;r[c]+=(Math.random()*2-1)*Math.exp(-h*3.2)*.55+Math.sin(h*6.283*62)*Math.exp(-h*9)*.9}let o=this.c.createBufferSource(),l=this.c.createGain();o.buffer=s,l.gain.value=.75,o.connect(l).connect(this.ge),o.start()}gallo(){this.tono([[520,.12,0,700],[700,.12,.13,620],[640,.5,.27,980],[980,.4,.75,420]],"sawtooth",.1)}grillo(){for(let t=0;t<3;t++)this.tono([[4200,.03,t*.55],[4200,.03,t*.55+.06],[4200,.03,t*.55+.12]],"sine",.05)}foto(){this.tono([[2400,.03,0],[1500,.05,.05],[900,.05,.1]],"square",.16)}latido(){this.tono([[90,.12,0,60],[80,.16,.2,50]],"sine",.5)}campana(){this.tono([[1568,1.5,0],[2350,1.1,0],[3951,.5,0],[1568,1.2,.16]],"sine",.34)}carta(){this.tono([[900,.05,0,260]],"triangle",.22)}fanfarria(){this.tono([[523,.16,0],[523,.1,.17],[523,.1,.28],[659,.2,.4],[784,.2,.6],[1047,.7,.82],[784,.7,.82],[659,.7,.82]],"sawtooth",.13)}};var pc={uva:"uvas",manzana:"manzanas",naranja:"naranjas",platano:"pl\xE1tanos"},mM=[5,3,3,2,1],gm=i=>{for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i},dc=class{constructor(t){let e=[];for(let s=0;s<(t.length>4?2:1);s++)for(let r in pc)mM.forEach((a,o)=>{for(let l=0;l<a;l++)e.push({f:r,n:o+1})});gm(e);let n=Math.floor(e.length/t.length);this.ids=t,this.mazo={},this.pila={},t.forEach((s,r)=>{this.mazo[s]=e.slice(r*n,(r+1)*n),this.pila[s]=[]}),this.vivos=[...t],this.fuera=[],this.turno=t[0],this.n=0,this.antes=null}encima(t){return this.pila[t].at(-1)||null}cinco(){let t={};for(let e of this.ids){let n=this.encima(e);n&&(t[n.f]=(t[n.f]||0)+n.n)}return Object.keys(t).find(e=>t[e]===5)||null}sigue(t){let e=this.ids.indexOf(t),n=this.ids.length;for(let s=1;s<=n;s++){let r=this.ids[(e+s)%n];if(this.vivos.includes(r))return r}return t}saca(t){this.vivos.includes(t)&&(this.vivos=this.vivos.filter(e=>e!==t),this.fuera.push(t),this.pila[t].unshift(...this.mazo[t].splice(0)),this.turno===t&&(this.turno=this.sigue(t)))}tira(t){return this.turno!==t||!this.vivos.includes(t)?!1:(this.antes=this.cinco(),this.pila[t].push(this.mazo[t].pop()),this.n++,this.turno=this.sigue(t),this.mazo[t].length||this.saca(t),!0)}buena(t){return this.cinco()||(t===this.n-1?this.antes:null)}enMesa(){return this.ids.reduce((t,e)=>t+this.pila[e].length,0)}gana(t){let e=this.ids.flatMap(n=>this.pila[n].splice(0));return this.mazo[t].unshift(...gm(e)),this.turno=t,this.n++,this.antes=null,e.length}paga(t){let e=0,n=t,s=this.vivos.length-1;for(let r=0;r<s&&this.mazo[t].length;r++)n=this.sigue(n),this.mazo[n].unshift(this.mazo[t].pop()),e++;return this.mazo[t].length||this.saca(t),e}total(){return this.ids.reduce((t,e)=>t+this.mazo[e].length+this.pila[e].length,0)}};var _s=i=>i[Math.floor(Math.random()*i.length)],_m=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},vm={ladron:"Ladr\xF3n de galletas",abuela:"Abuelita",detective:"Detective",vecino:"Vecino"},mc=class{constructor(t,e=[]){this.gente=[...t],this.bots=[...e],this.todos=_m([...t,...e]),this.vivos=[...this.todos],this.n=0,this.fin=null,this.libres=[],this.hist=[],this.ultAb=null;let n=_m(t);this.det=n[0];let s=this.todos.filter(r=>r!==this.det);this.lad=e.length?n.length>1&&Math.random()<.55?n[1]:_s(e):_s(s),this.abu=_s(s.filter(r=>r!==this.lad))}rol(t){return t===this.lad?"ladron":t===this.abu?"abuela":t===this.det?"detective":"vecino"}humanos(){return this.vivos.filter(t=>this.gente.includes(t))}vive(t){return this.vivos.includes(t)}noche(){this.n++,this.elige={},this.voto={},this.salta={},this.acusa=void 0,this.robado=null,this.salvado=null;for(let t of this.vivos)if(this.bots.includes(t)){let e=this.blancos(t);this.elige[t]=t===this.lad?_s(this.n<2&&e.some(n=>this.bots.includes(n))?e.filter(n=>this.bots.includes(n)):e.filter(n=>n!==this.det).concat(e)):_s(e)}}blancos(t){return t===this.abu?this.vivos.filter(e=>e!==this.ultAb):this.vivos.filter(e=>e!==t)}toca(t,e){return!this.vive(t)||this.elige[t]||!this.blancos(t).includes(e)?!1:(this.elige[t]=e,!0)}listos(t=this.humanos()){return t.every(e=>this.elige[e])}amanece(){let t=this.vive(this.lad)?this.elige[this.lad]||=_s(this.blancos(this.lad)):null,e=this.vive(this.abu)&&this.elige[this.abu]||null;this.ultAb=e;let n=t&&t===e;return this.hist.push({n:this.n,lad:this.lad,v:t,abu:e?this.abu:null,a:e,salva:!!n}),t&&!n?(this.robado=t,this.vivos=this.vivos.filter(s=>s!==t),this.libres=this.libres.filter(s=>s!==t)):this.salvado=t,this.revisa(),this.robado}solo(){return this.vive(this.det)}sospechosos(t){return this.vivos.filter(e=>e!==t&&!this.libres.includes(e))}vota(t,e){return this.voto[t]!==void 0||!this.humanos().includes(t)||this.solo()&&t!==this.det||e!=="nadie"&&!this.sospechosos(t).includes(e)?!1:(this.voto[t]=e,!0)}juicio(){let t=null;if(this.solo())t=this.voto[this.det];else{let n=this.humanos(),s={};for(let r of n)this.voto[r]&&this.voto[r]!=="nadie"&&(s[this.voto[r]]=(s[this.voto[r]]||0)+1);t=Object.keys(s).find(r=>s[r]>n.length/2)}(!t||t==="nadie")&&(t=null);let e=t===this.lad;return this.hist.at(-1).acu=t,t&&!e&&this.libres.push(t),e?this.fin="pueblo":this.revisa(),{x:t,ok:e}}revisa(){this.fin||(this.vive(this.lad)?(this.vivos.length<=2||!this.humanos().some(t=>t!==this.lad))&&(this.fin="ladron"):this.fin="pueblo")}migajas(){let t=this.todos,e=t.indexOf(this.lad),n=t.map((r,a)=>a).filter(r=>r!==e),s=_s(n);return{x:t[s],lado:e<s?"izq":"der"}}saca(t){this.vivos=this.vivos.filter(e=>e!==t),t===this.lad?this.fin||="pueblo":this.revisa()}ganan(){return this.fin==="ladron"?this.gente.filter(t=>t===this.lad):this.gente.filter(t=>t!==this.lad)}};var vr=null,Tu=null,gM=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>e(new Error("No carg\xF3 "+i)),document.head.append(n)}),gc=class{constructor(){this.v=document.createElement("video"),this.v.muted=!0,this.v.playsInline=!0,this.lm=null,this.t=0,this.on=!1,this.ms=0,this.im=document.createElement("canvas"),this.hay=!1}get ar(){return this.v.videoWidth?this.v.videoWidth/this.v.videoHeight:16/9}async abre(){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error("sin c\xE1mara"),{name:"NotFoundError"});if(this.s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"}}),this.fin){this.cierra();return}if(this.v.srcObject=this.s,await this.v.play(),this.on=!0,!vr){Tu||=(async()=>{let t=new URL("v/",document.baseURI).href;window.Pose||await gM(t+"pose.js");let e=new window.Pose({locateFile:n=>t+n});return e.setOptions({modelComplexity:1,smoothLandmarks:!0,minDetectionConfidence:.55,minTrackingConfidence:.5}),await e.initialize(),e})();try{vr=await Tu}catch(t){throw Tu=null,t}}vr.reset?.(),vr.onResults(t=>{this.lm=t.poseLandmarks||null,this.t=performance.now();let e=t.image?.width,n=t.image?.height;e&&this.on&&((this.im.width!==e||this.im.height!==n)&&(this.im.width=e,this.im.height=n),this.im.getContext("2d").drawImage(t.image,0,0),this.hay=!0)}),this.gira()}async gira(){let t=0,e=!1;for(;this.on;){if(this.v.readyState>=2){let n=performance.now();try{await vr.send({image:this.v})}catch(s){console.warn(s),await new Promise(r=>setTimeout(r,400))}this.ms+=(performance.now()-n-this.ms)*.15,!e&&++t>40&&this.ms>130&&(e=!0,vr.setOptions({modelComplexity:0}))}await new Promise(n=>setTimeout(n,16))}}cuadro(){return this.hay?this.im:this.v}puntos(){return performance.now()-this.t<900?this.lm:null}cierra(){this.on=!1,this.fin=!0,this.s?.getTracks().forEach(t=>t.stop()),this.v.srcObject=null,this.lm=null}};var pi=(i,t)=>i+Math.random()*(t-i),xm=i=>i[Math.floor(Math.random()*i.length)],Ra=Math.hypot,mi=(i,t,e=.5)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Ia=3,ym=25;function Mm(i,t){if(!i||i.length<29)return null;let e=i.map(u=>[(1-u.x)*t,u.y]),n=u=>(i[u].visibility??1)>.5,s=u=>e[u][0]>-.02&&e[u][0]<t+.02&&e[u][1]>-.03&&e[u][1]<1.03;if(![11,12,23,24].some(u=>n(u)&&s(u))||!(n(0)||n(7)||n(8)))return null;let r=mi(e[11],e[12]),a=mi(e[23],e[24]),o=Math.max(.045,Math.min(.34,Math.max(Ra(e[11][0]-e[12][0],e[11][1]-e[12][1]),Ra(r[0]-a[0],r[1]-a[1])*.6))),l=mi(mi(e[7],e[8]),e[0],.3),c=[{n:"cabeza",a:[l[0],l[1]-o*.1],b:[l[0],l[1]+o*.08],r:o*.36}],h=(u,g,v,_)=>{n(g)&&n(v)&&c.push({n:u,a:e[g],b:e[v],r:o*_})};c.push({n:"torso",a:mi(e[11],e[23],.08),b:e[23],r:o*.2},{n:"torso",a:mi(e[12],e[24],.08),b:e[24],r:o*.2},{n:"torso",a:r,b:a,r:o*.3});for(let u of[0,1])h("brazo",11+u,13+u,.15),h("brazo",13+u,15+u,.13),n(15+u)&&n(19+u)&&c.push({n:"mano",a:e[15+u],b:mi(e[15+u],e[19+u],1.25),r:o*.12}),h("pierna",23+u,25+u,.2),h("pierna",25+u,27+u,.15),n(27+u)&&n(31+u)&&e[31+u]&&c.push({n:"pie",a:e[27+u],b:e[31+u],r:o*.11});let f=c.flatMap(u=>[u.a[0]-u.r,u.a[0]+u.r,u.b[0]-u.r,u.b[0]+u.r]),d=c.flatMap(u=>[u.a[1]-u.r,u.a[1]+u.r,u.b[1]-u.r,u.b[1]+u.r]);return{l:c,w:o,cab:l,h:r,c:a,x0:Math.min(...f),x1:Math.max(...f),y0:Math.min(...d),y1:Math.max(...d),manos:[15,16].filter(n).map(u=>e[u]),entero:n(27)&&n(28)&&s(27)&&s(28)&&s(0),dentro:s(0)&&(s(23)||s(24))}}var _c=(i,t,e,n)=>{let s=Math.abs(i)-e,r=Math.abs(t)-n;return Ra(Math.max(s,0),Math.max(r,0))+Math.min(Math.max(s,r),0)},vc=Math.SQRT1_2;function _M(i,t,e,n=1){return t-=i.x+(i.vx||0)*n,e-=i.y+(i.vy||0)*n,i.t==="o"?Ra(t,e)-i.r:i.t==="c"?_c(t,e,i.r*.88,i.r*.88):i.t==="b"?_c(t,e,i.a,i.h):Math.min(_c((t+e)*vc,(e-t)*vc,i.r,i.r*.27),_c((t+e)*vc,(e-t)*vc,i.r*.27,i.r))}function xc(i,t,e=1){return i.l.filter(n=>t.some(s=>{for(let r=0;r<=8;r++){let[a,o]=mi(n.a,n.b,r/8);if(_M(s,a,o,e)<n.r*.72-i.w*.04)return!0}return!1}))}function vM(i,t,e,n){let s=Math.max(i.y1-i.c[1],i.w),r=e*s*.62,a=([o,l],c)=>{let h=l;return l<i.c[1]?h=l+r:h=l+r*Math.max(0,1-(l-i.c[1])/s),[o+t,h]};return{...i,x0:i.x0+t,x1:i.x1+t,l:i.l.filter(o=>!(n&&(o.n==="brazo"||o.n==="mano"))).map(o=>({...o,a:a(o.a),b:a(o.b)})).concat(n?[-1,1].map(o=>({n:"brazo",a:a([i.h[0]+o*i.w*.5,i.h[1]]),b:a([i.c[0]+o*i.w*.45,i.c[1]]),r:i.w*.14})):[])}}function xM(i,t,e){for(let n of[0,1])for(let s of[0,.4,.75])for(let r=0;r<=26;r++){let a=(r%2?1:-1)*Math.ceil(r/2)*i.w*.25,o=vM(i,a,s,n);if(!(a&&(o.x0<.01||o.x1>e-.01))&&!xc(o,t).length)return!0}return!1}var Au=["C","C","M","CC","M","CM","A","MM","G","CCM","GC","A","M*M","GM","AC","MMC*","G*","GMC","AM*","G*M"];function bm(i,t,e){let n=Au[Math.min(i-1,Au.length-1)],s=1+Math.max(0,i-Au.length)*.05;for(let r=0;r<90;r++){let a=[],o=t.w;for(let l=0;l<n.length;l++){let c=n[l];if(c==="*")continue;let h=n[l+1]==="*",f;if(c==="A"){let d=t.cab[1]+o*pi(.12,.4),u=Math.max(-.02,t.cab[1]-o*1.1);f={t:"b",x:e/2,y:(u+d)/2,a:e/2+.05,h:(d-u)/2,k:"A"}}else{let d=o*s*{C:pi(.36,.5),M:pi(.62,.8),G:pi(1.05,1.3)}[c],u=a.length?null:c==="G"?t.l.find(v=>v.n==="torso"):xm([t.l[0],...t.l.filter(v=>v.n!=="pie"&&v.n!=="pierna")]),g=u?mi(u.a,u.b,Math.random()):[pi(t.x0-o*.9,t.x1+o*.9),pi(t.y0-o*.1,t.c[1]+o*.6)];f={t:xm(["x","c","o","x"]),x:g[0]+(u?pi(-.25,.25)*d:0),y:g[1]+(u?pi(-.25,.25)*d:0),r:d,k:c}}if(h){let d=pi(1.1,1.8)*o*(Math.random()<.5?-1:1);f.vx=d,f.x-=d}a.push(f)}if(!a.some((l,c)=>l.t!=="b"&&(l.x+(l.vx||0)<l.r*.5||l.x+(l.vx||0)>e-l.r*.5||l.y<l.r*.3||a.some((h,f)=>f<c&&h.t!=="b"&&Ra(h.x+(h.vx||0)-l.x-(l.vx||0),h.y-l.y)<(h.r+l.r)*.9)))&&xc(t,a).length&&xM(t,a,e))return a}return[{t:"x",x:t.l[0].a[0],y:t.l[0].a[1],r:t.w*.45,k:"C"}]}var Sm=(i,t)=>i+Math.random()*(t-i),yM=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},wm=(i,t)=>{let e=yM(i);if(e.length<=2)return e.map(s=>[s]);e.length%2&&e.push(t);let n=[];for(let s=0;s<e.length;s+=2)n.push([e[s],e[s+1]]);return n},yc=class{constructor(t){this.eq=t.map(e=>({m:e,inf:0,n:0,pum:0,chi:0,esp:0,ev:null,k:0})),this.eq.forEach(e=>this.nuevo(e))}nuevo(t){t.l=0,t.quieto=0,t.min=Sm(50,72),t.max=Math.min(99,t.min+Sm(19,27))}de(t){return this.eq.find(e=>e.m.includes(t))}infla(t){return t.m[t.inf%t.m.length]}amarra(t){return t.m[(t.inf+1)%t.m.length]}toca(t,e){let n=this.de(t);return!n||this.infla(n)!==t||n.esp>0||!(e>0)?null:(n.quieto=0,n.l+=Math.min(e,12)*2.5,n.l>n.max?(n.pum++,this.sale(n,"pum")):null)}ata(t){let e=this.de(t);return!e||this.amarra(e)!==t||e.esp>0||e.l<10?null:e.l<e.min?(e.chi++,this.sale(e,"chico")):(e.n++,this.sale(e,"bien"))}sale(t,e){return t.ev={t:e,l:Math.min(t.l,100),k:++t.k},t.esp=e==="bien"?.55:.9,this.nuevo(t),t.ev}paso(t){for(let e of this.eq){if(e.esp>0){e.esp-=t;continue}e.quieto+=t,e.quieto>.45&&(e.l=Math.max(0,e.l-7*t))}}cambia(){for(let t of this.eq)t.m.length>1&&t.inf++}orden(){return[...this.eq].sort((t,e)=>e.n-t.n)}gana(){let t=this.orden();return t.length<2||t[0].n>t[1].n?t[0]:null}};var Ba=8,MM=8e3,bM=25e3,be="bot",Lt=()=>Date.now(),ue=+(new URLSearchParams(location.search).get("ritmo")||1),SM=(i,t)=>{try{sessionStorage.setItem(i,JSON.stringify(t))}catch{}},wM=i=>{try{return JSON.parse(sessionStorage.getItem(i))}catch{return null}},m={cod:"",f:"sala",jug:{},orden:[],cfg:{...Pc},modo:"penales",m:null,T:null,cola:[],listos:{},sel:{},tn:"",lim:0,ack:{},u:null,g:null,pron:{},run:0,orden2:null,instr:!1,camp:null,F:null,sac:[]},an=null,tt=null,F=new fc,Pu=null,Rm=!1,Da=!1,gi=!1,pe=null;var Im=0,Lu="",q=i=>m.jug[i],Ye=()=>m.orden.filter(i=>q(i)&&!q(i).fuera),Ge=i=>i.bot||Lt()-i.visto<MM,ys=()=>Ye().find(i=>Ge(q(i)))||Ye()[0],Sc=i=>m.m&&(m.m.a===i?"a":m.m.b===i?"b":null),bc=i=>i==="a"?"b":"a";function EM(){let i=m.m;return{v:1,f:m.f,q:Math.max(0,m.lim-Lt()),seg:m.cfg.seg,tn:m.tn,js:Ye().concat(i&&q(i.a)?.bot?[i.a]:[],i&&q(i.b)?.bot?[i.b]:[],m.F?.js.includes(be)?[be]:[]).map(t=>{let e=q(t);return{i:t,n:e.n,p:e.p,c:e.c,o:Ge(e)?1:0}}),h:ys(),ack:m.ack,modo:m.modo,cfg:m.cfg,m:i&&{a:i.a,b:i.b,t:i.turno,ga:bi(i,"a"),gb:bi(i,"b"),ti:i.tiros,k:i.r.a.length+i.r.b.length},ls:Object.keys(m.listos),sel:Object.keys(m.sel),u:m.u,g:m.g,cola:m.cola,T:m.T&&{r:m.T.rondas.map(t=>t.map(e=>[e.a,e.b,e.g])),n:m.nr},instr:m.instr,camp:m.camp,pr:Object.keys(m.pron),F:m.F&&FM(m.F),mj:m.mj?1:0,R:m.R&&{t:m.R.t,k:m.R.k,id:m.R.id,pts:m.R.pts,g:m.R.g,x:m.R.x?1:0,op:m.R.op,ver:m.R.ver??0},sac:m.sac}}var Cu=0,Sn=()=>{Cu||(Cu=setTimeout(()=>{Cu=0,Im=Lt(),Pu?.enviar(EM())},100))};function ft(){Sn(),La(),TM()}function TM(){SM("jgt",{cod:m.cod,jug:m.jug,orden:m.orden,cfg:m.cfg,T:m.T,modo:m.modo,instr:m.instr})}function AM(i){if(!i||typeof i.id!="string"||i.id.length>40||i.id===be)return;if(i.t==="v"){Sn();return}if(i.t==="h")return CM(i);let t=q(i.id);if(!(!t||t.fuera)){if(t.visto=Lt(),i.t==="r")return PM(t,i.e);if(i.t==="x"){if(m.f==="dibuja"){let e=m.F;e.P&&i.id===e.P.dib&&i.k===e.P.r&&["dibuja","lista"].includes(e.et)&&Zu(e.tr,i);return}if(m.f==="globo"){if(m.F.et==="juega"&&m.F.js.includes(i.id)&&i.g>0&&i.k===m.F.jk){let e=m.F,n=e.tap[i.id]||0;i.g>n&&(e.tap[i.id]=i.g,$m(i.id,i.g-n))}return}if(m.f==="casa"&&m.F.k&&i.k===m.F.k&&i.id===m.F.tu&&i.s&&typeof i.s=="object"){m.F.buf.push([Lt(),i.s]),m.F.buf.length>6&&m.F.buf.shift(),m.F.ini=1;return}m.f==="garra"&&an&&m.F.js.includes(i.id)&&i.x>=0&&i.x<=1&&an.mueve(m.F.js.indexOf(i.id),+i.x);return}if(i.t==="a"){if(!(i.n>(m.ack[i.id]||0))){Sn();return}m.ack[i.id]=i.n,RM(t,i.k,i.v),Sn()}}}function CM(i){let t=q(i.id),e=pf(i.n)||"Jugador",n=Ac.some(c=>c.id===i.p)?i.p:"leon",s=za.some(c=>c.id===i.c)?i.c:null,r=new Set(Ye().filter(c=>c!==i.id).map(c=>q(c).c));if(m.m)for(let c of[m.m.a,m.m.b])q(c)?.bot&&r.add(q(c).c);if(i.vuelve&&(m.sac=m.sac.filter(c=>c!==i.id)),t?.fuera&&!i.vuelve||m.sac.includes(i.id)){Sn();return}if(!t||t.fuera){if(Ye().length>=Ba){Sn();return}let c=!t;return t=m.jug[i.id]={id:i.id,n:e,p:n,c:s&&!r.has(s)?s:za.find(h=>!r.has(h.id)).id,visto:Lt()},(i.n0>0||c)&&(m.ack[i.id]=i.n0||0),m.orden=m.orden.filter(h=>h!==i.id).concat(i.id),m.f!=="sala"&&m.modo==="penales"&&m.cola.push(i.id),F.entra(),m.f==="sala"&&tt&&(tt.humor=.7),ft()}let a=Ge(t);t.visto=Lt();let o=!a;(m.ack[i.id]||0)>(i.n0||0)+1e3&&(m.ack[i.id]=i.n0),!(m.f!=="sala"&&(Sc(i.id)||m.T||m.F))&&(t.n!==e||t.p!==n||s&&s!==t.c&&!r.has(s))&&(t.n=e,t.p=n,s&&!r.has(s)&&(t.c=s),o=!0),o&&ft()}function RM(i,t,e){let n=i.id===ys(),s=Sc(i.id);if(t==="zona"&&m.f==="turno"&&s&&e?.tn===m.tn&&!m.sel[s]&&e.z>=0&&e.z<6)m.sel[s]={z:e.z|0},F.listo(),ft();else if(t==="listo"&&m.f==="versus"&&s)m.listos[s]=1,F.listo(),ft();else if(t==="listo"&&m.f==="intro"&&m.F.js.includes(i.id))m.listos[i.id]=1,F.listo(),ft();else if(t==="baja"&&m.f==="garra"&&an&&m.F.js.includes(i.id)){let r=m.F.js.indexOf(i.id);e?.x>=0&&e.x<=1&&an.mueve(r,+e.x),an.baja(r)&&F.boton(),Sn()}else if(t==="tira"&&m.f==="campana"&&m.F.et==="juega"&&e?.n===m.F.M.n&&m.F.M.turno===i.id)m.F.tirar=i.id;else if(t==="campana"&&m.f==="campana"&&m.F.et==="juega"&&m.F.M.vivos.includes(i.id))m.F.tq[i.id]??={n:+e?.n||0,ms:Math.max(120,Math.min(6e4,+e?.ms||6e4))};else if(t==="toca"&&m.f==="pista"&&e?.n===m.F.n&&m.F.et==="juega"&&m.F.si.includes(e.a)&&m.F.js.includes(i.id))m.F.tq[i.id]??={a:e.a,ms:Math.max(150,Math.min(6e4,+e.ms||6e4))};else if(t==="mal"&&m.f==="pista"&&e?.n===m.F.n)m.F.mal[i.id]=(m.F.mal[i.id]||0)+1,F.tono([[190,.16,0,120]],"square",.08),ft();else if(t==="abre"&&m.f==="sala"&&i.id===ys())m.mj=e?1:0,F.boton(),ft();else if(t==="cuantos"&&m.f==="cuantos"&&i.id===ys())km(+e);else if(t==="seguir"&&m.f==="tabla")i.id===ys()&&(pe="seguir");else if(t==="quien"&&m.f==="esquiva"&&m.F.et==="quien"&&m.F.falt.includes(e))m.F.quien=e;else if(t==="gal"&&m.F?.modo==="galleta"&&m.F.C&&e)XM(i.id,e);else if(t==="dib"&&m.f==="dibuja"&&m.F.P&&i.id===m.F.P.dib&&e?.k===m.F.P.r&&Array.isArray(e.t)&&["dibuja","adivina"].includes(m.F.et))m.F.tr=e.t.slice(0,200);else if(t==="adi"&&m.f==="dibuja"&&e?.r===m.F.P?.r&&["dibuja","adivina"].includes(m.F.et))m.F.P.prueba(i.id,String(e.t||"").slice(0,40))==="no"&&(m.F.nop[i.id]=(m.F.nop[i.id]||0)+1,F.tono([[240,.09,0,200]],"triangle",.14)),ft();else if(t==="glo"&&m.f==="globo"&&m.F.et==="juega"&&e?.jk===m.F.jk)Ou(m.F.G.ata(i.id));else if(t==="esc"&&m.F?.modo==="escon"&&m.F.X&&e?.n===m.F.X.r){let r=m.F.X;m.F.et==="esconde"&&r.esconde(i.id,e.l)?(F.listo(),ft()):m.F.et==="busca"&&i.id===r.busca&&!m.F.pide&&e.k===r.abiertos.length&&r.libres().includes(e.l)&&(m.F.pide=e.l)}else t==="cas"&&m.F?.modo==="casa"&&m.F.C&&e?vb(i.id,e):t==="pron"&&m.f==="turno"&&!s&&e?.tn===m.tn?(m.pron[i.id]=e.g?1:0,ft()):t==="salir"?(m.sac.push(i.id),Du(i.id)):t==="fin"&&["rev","sig","menu"].includes(e)&&(n||s)&&(m.f==="fin"||m.f==="campeon"||m.f==="podio"||m.f==="final"||m.f==="rey")&&!(m.R&&m.f!=="rey")?pe=e:n&&t==="seguir"&&m.f==="llave"?pe="seguir":n&&t==="jugar"?Dm(e):n&&t==="menu"?De():n&&t==="sacar"&&q(e)?(m.sac.push(e),Du(e)):n&&t==="cfg"&&e&&uf(e.k,e.v)&&Pm(e.k,e.v)}function Du(i){let t=q(i);t&&(t.fuera=!0,m.cola=m.cola.filter(e=>e!==i),m.f==="sala"&&(delete m.jug[i],m.orden=m.orden.filter(e=>e!==i)),ft())}function Pm(i,t){m.cfg[i]=t,(i==="mus"||i==="efe")&&(F.vol(m.cfg.mus/10,m.cfg.efe/10),i==="efe"&&F.boton()),i==="cal"&&(tt?.calidad(t==="auto"?"alta":t),tt?.mediaFps()),ft()}var IM=["alegre","enojado","triste","guino"];function PM(i,t){if(!IM.includes(t)||Lt()-(i.ur||0)<350)return;i.ur=Lt();let e=document.createElement("div");e.className="burbuja",e.style.left=6+Math.random()*84+"%",e.innerHTML=`<img src="${ln(i.p,t)}" alt=""><b style="--c:${fe(i.c).c[0]}">${Bt(i.n)}</b>`,St("#burbujas").append(e),setTimeout(()=>e.remove(),3200),F.tono([[300+Math.random()*200,.08,0,620]],"triangle",.16),tt&&(tt.humor=Math.max(tt.humor,.5))}var Ua=class extends Error{},pt=(i,t)=>Zt(()=>!1,i,t);function Zt(i,t,e){let n=Lt()+t*ue;return new Promise((s,r)=>{let a=setInterval(()=>{m.run!==e?(clearInterval(a),r(new Ua)):i()?(clearInterval(a),s(!0)):Lt()>=n&&(clearInterval(a),s(!1))},40)})}var LM=i=>{if(m.run!==i)throw new Ua};function De(){m.run++,Lm()}function Lm(){m.f="sala",m.m=m.T=m.u=m.g=m.camp=m.F=m.R=null,m.mj=0,Bu(),m.cola=[],m.listos={},m.sel={},m.lim=0,delete m.jug[be];for(let i of m.orden)q(i)?.fuera&&delete m.jug[i];m.orden=m.orden.filter(i=>q(i)),gi=!1,tt?.quitar(),tt?.limpiarConfeti(),tt&&(tt.b.visible=!1,tt.letrero("Jueguitos"),tt.camara([0,4.2,15],[0,4.4,0],1.2,46)),F.musica("menu"),F.gente(.25),ft()}async function Dm(i){if(m.f!=="sala"||!tt)return;let t=Ye().filter(n=>Ge(q(n)));if(!t.length||i==="torneo"&&t.length<3||!["torneo","penales","garra","pista","campana","casa","escon","globo","esquiva","dibuja","galleta","rey"].includes(i)||["casa","escon","globo","dibuja","galleta","rey"].includes(i)&&t.length<2)return;let e=++m.run;m.modo=i,F.boton(),gi=!1;try{i==="torneo"?await UM(t,e):i==="penales"?await DM(t,e):i==="rey"?await tb(t,e):i==="casa"?await jm(t,e):i==="galleta"?await Fm(t,e):await Bm(i,t,e)}catch(n){n instanceof Ua||(console.error(n),m.run===e&&De())}}function Uu(){let i=new Set(Ye().map(e=>q(e).c)),t=new Set(Ye().map(e=>q(e).p));return m.jug[be]={id:be,bot:!0,n:"Robo",p:Kn(Ac.filter(e=>!t.has(e.id)))[0].id,c:Kn(za.filter(e=>!i.has(e.id)))[0].id},be}async function DM(i,t){m.cola=i.slice(2);let e=i[0],n=i[1]||Uu();for(;;){let s=await Nm(e,n,t),r=s==="a"?e:n,a=s==="a"?n:e;!q(a)?.fuera&&!q(a)?.bot&&m.cola.push(a),m.cola=m.cola.filter(h=>q(h)&&!q(h).fuera&&h!==r),await Um(r,a,t),pe=null;let o=m.cola.some(h=>h!==a);m.haySig=o,m.lim=o?Lt()+25e3*ue:0,ft(),await Zt(()=>pe,o?25e3:6e8,t);let l=pe||"sig";if(F.boton(),l==="menu")return De();if(l==="rev"&&!q(r)?.fuera&&!q(a)?.fuera){m.cola=m.cola.filter(h=>h!==a),[e,n]=[n,e];continue}let c=()=>{for(;m.cola.length;){let h=m.cola.shift();if(q(h)&&!q(h).fuera&&Ge(q(h)))return h}return null};if(e=q(r)&&!q(r).fuera&&!q(r).bot?r:c(),!e)return De();n=c()||Uu(),n!==be&&delete m.jug[be]}}async function UM(i,t){for(;;){let e=m.T=_d(i);m.camp=null;let n;for(;n=Qa(e);){m.m=null,m.prox=n,m.nr=ih(e,n.r),m.f="llave",pe=null,m.lim=Lt()+9e3*ue,tt.quitar(),tt.b.visible=!1,tt.camara([0,4.2,15],[0,4.4,0],1,46),F.musica("menu"),ft(),await Zt(()=>pe,9e3,t);let a=await Nm(n.a,n.b,t),o=a==="a"?n.a:n.b;if(nh(e,n.r,n.k,o),Qa(e)){if(await Um(o,a==="a"?n.b:n.a,t),m.lim=Lt()+6e3*ue,pe=null,ft(),await Zt(()=>pe,6e3,t),pe==="menu")return De()}else m.camp=o}m.f="campeon",m.g=m.camp,m.lim=0;let s=q(m.camp);tt.letrero("Campe\xF3n"),tt.vitrina([s],0),tt.actores[0].g.position.set(-.9,0,5),tt.trofeo(1.25,5.1),tt.camara([-1.8,1.4,11.5],[.1,1.9,5],0,38),tt.camara([1.6,2.4,11],[.1,1.9,5],9,38),tt.humor=1,F.fanfarria(),F.toca("gol",.9),F.gente(.6),F.musica("menu"),ft(),pe=null;let r=setInterval(()=>{if(m.run!==t||m.f!=="campeon")return clearInterval(r);tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...fe(s.c).c,"#ffc928","#ffffff"]),tt.humor=1},3600);if(tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...fe(s.c).c,"#ffc928","#ffffff"]),await Zt(()=>pe,6e8,t),clearInterval(r),F.boton(),pe!=="rev"||(i=Ye().filter(a=>Ge(q(a))),i.length<3))return De()}}async function Um(i,t,e){m.f="fin",m.g=i,m.lim=0,m.haySig=!1;let n=q(i),s=q(t);tt.letrero(`${fe(n.c).n} gana`),tt.vitrina([n,s],0),tt.actores[0].g.position.set(-1.7,0,5.4),tt.actores[1].g.position.set(1.9,0,4.4),tt.camara([-.6,1.7,13],[0,1.9,4.5],0,36),tt.camara([.5,2,12.4],[0,1.9,4.5],6,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...fe(n.c).c,"#ffc928","#ffffff"]),F.fanfarria(),F.gente(.5),F.musica("menu"),ft(),await pt(1200,e)}var Be=i=>{let t=q(i);return!t||t.fuera||!t.bot&&Lt()-t.visto>bM};async function Nm(i,t,e){let n=m.m=gd(i,t,m.cfg.tiros),s=Math.random().toString(36).slice(2,6);Object.assign(m,{f:"versus",listos:{},sel:{},u:null,g:null,pron:{},lim:Lt()+15e3*ue}),q(i).bot&&(m.listos.a=1),q(t).bot&&(m.listos.b=1),tt.letrero([fe(q(i).c).n,fe(q(t).c).n],NM(fe(q(i).c).c),"#25e6d6"),tt.vitrina([q(i),q(t)]),tt.actores[0].g.position.set(-2.5,0,5),tt.actores[1].g.position.set(2.5,0,5),tt.actores[0].g.rotation.y=.35,tt.actores[1].g.rotation.y=-.35,tt.camara([0,1.6,15],[0,1.95,4.5],0,34),tt.camara([0,1.9,13.6],[0,1.95,4.5],2,34),tt.actores.forEach(l=>l.cara("enojado")),F.musica("partido"),F.gente(.4),F.zas(),ft(),await Zt(()=>m.listos.a&&m.listos.b||Be(i)||Be(t),15e3,e),m.instr=!0,await pt(350,e);let r=()=>Be(i)?"b":Be(t)?"a":null,a=0,o=!1;for(;;){if(r())return m.wo=!0,r();m.wo=!1;let l=n.turno,c=bc(l);Lr(n)&&n.r.a.length===n.r.b.length&&!o&&(o=!0,Fi("Muerte s\xFAbita","ms"),F.toca("silbato",.5),await pt(1700,e),Fi("")),tt.poner(q(n[l]),q(n[c])),a?tt.planoTurno(0):(tt.camara([-7,3.4,16],[0,2,0],0,38),tt.planoTurno(1.6)),tt.limpiarConfeti(),Object.assign(m,{f:"turno",tn:`${s}-${a++}`,sel:{},pron:{},u:null,lim:Lt()+m.cfg.seg*1e3*ue});for(let p of[l,c])q(n[p]).bot&&setTimeout(()=>{m.run===e&&m.f==="turno"&&!m.sel[p]&&(m.sel[p]={z:Math.floor(Math.random()*6)},ft())},(900+Math.random()*1800)*ue);if(F.toca("silbato",.45),ft(),await Zt(()=>m.sel.a&&m.sel.b||r(),m.cfg.seg*1e3+1300,e),r())continue;for(let p of"ab")m.sel[p]||={z:Math.floor(Math.random()*6),az:1};let f=m.sel[l].z,d=m.sel[c].z,u=f!==d,g=structuredClone(n),v=!!eh(g,u)||Lr(n);m.f="tiro",m.lim=0,ft(),await pt(420,e),await tt.tirar(f,d,{patada:()=>{F.toca("patada",1),F.zas()},contacto:p=>{p?(F.toca("gol",1),F.gente(.9)):(F.toca("patada",.7),F.toca("uy",.9),F.gente(.7)),Fi(p?"\xA1Gol!":"\xA1Atajada!",p?"gol":"ata")}},v&&!document.hidden),LM(e);let _=eh(n,u);if(m.f="res",m.u={gol:u?1:0,t:n[l],d:n[c],w:_?n[_]:null},ft(),tt.reaccion(u),await pt(2700,e),Fi(""),F.gente(.4),_)return _}}var NM=i=>i.find(t=>[1,3,5].reduce((e,n)=>e+parseInt(t.slice(n,n+2),16),0)<430)||"#ff2f92",BM={garra:"Garra de peluches",pista:"Encuentra el personaje",campana:"Campanazo",casa:"Impostor: Cuida al H\xE1mster",escon:"Escondidas",globo:"Infla el globo",esquiva:"\xA1Esquiva!",dibuja:"Dibuja y adivina",galleta:"El ladr\xF3n de galletas"},OM={garra:3,pista:5,campana:0,escon:10,globo:0,esquiva:0,dibuja:6},FM=i=>i.modo==="casa"?_b(i):i.modo==="escon"?ub(i):i.modo==="globo"?ob(i):i.modo==="dibuja"?JM(i):i.modo==="galleta"?$M(i):i.modo==="esquiva"?{mo:"esquiva",js:i.js,pts:i.pts,meta:0,et:i.et,tu:i.tu||null,falt:i.falt||[],vida:i.vida,n:i.n,eqg:i.eqg||null,orden:i.orden}:{mo:i.modo,js:i.js,pts:i.pts,meta:i.meta,...i.modo==="campana"?{msg:i.msg,et:i.et,...i.M?{n:i.M.n,tu:i.M.turno,vi:i.M.vivos,mz:Object.fromEntries(i.js.map(t=>[t,i.M.mazo[t].length]))}:{}}:i.modo==="garra"?{lib:i.js.map((t,e)=>an?.libre(e)?1:0),msg:i.msg}:{n:i.n,et:i.et,ops:i.et==="juega"||i.et==="ya"?i.ops:null,si:i.et==="juega"||i.et==="ya"?i.si:null,gan:i.gan},orden:i.orden},zM={},Hn=i=>zM[i]||=new Promise(t=>{let e=new Image;e.onload=e.onerror=()=>t(e),e.src=i}),wc=i=>Promise.all(Object.keys(Cc).map(t=>Hn(`p/${t}${i?"":"-m"}.webp`)));function Bu(){an?.fin(),an=null,tt&&(tt.oculto=!1)}async function Bm(i,t,e){for(;;){if((i==="escon"||i==="globo"||i==="dibuja")&&t.length<2)return m.R?null:De();t.length===1&&i!=="esquiva"?t=[t[0],Uu()]:delete m.jug[be];let n=m.F={modo:i,js:t.slice(0,Ba),pts:Object.fromEntries(t.map(r=>[r,0])),meta:OM[i],n:0,et:"",msg:{},mal:{},tq:{}};m.listos={},n.js.includes(be)&&(m.listos[be]=1),m.g=null,m.f="intro",m.lim=Lt()+15e3*ue,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,F.musica(i),F.gente(0),F.zas(),ft(),await Zt(()=>n.js.every(r=>m.listos[r]||!Ge(q(r))||q(r).fuera),15e3,e),await Promise.race([i==="esquiva"||i==="dibuja"?null:i==="globo"?Promise.all(["g/feria.webp","g/meta.webp",...Na.map(r=>`g/${r[0]}.webp`)].map(Hn)):i==="escon"?Promise.all(["m/mapa.webp",...n.js.flatMap(r=>[Wi(q(r)),Wi(q(r),"t")])].map(Hn)):i==="campana"?HM():Promise.all([wc(0),i==="pista"&&wc(1)]),pt(9e3,e)]),await pt(400,e);let s=i==="garra"?await kM(n,e):i==="pista"?await VM(n,e):i==="escon"?await fb(n,e):i==="globo"?await lb(n,e):i==="esquiva"?await ib(n,e):i==="dibuja"?await ZM(n,e):await GM(n,e);if(!s)return m.R?null:De();if(await Eb(n,s,e),m.R)return await pt(4500,e),n.eqg||[s];if(pe=null,await Zt(()=>pe,6e8,e),F.boton(),pe!=="rev"||(t=Ye().filter(r=>Ge(q(r))),!t.length))return De()}}var zi=i=>i.js.filter(t=>!Be(t)&&t!==be),ki=i=>[...i.js].sort((t,e)=>i.pts[e]-i.pts[t]);async function kM(i,t){let e=null,n=(o,l)=>{i.msg[i.js[o]]={n:(i.msg[i.js[o]]?.n||0)+1,t:l}};an=new Yu(St("#c2"),i.js.length,(o,l,c)=>{if(m.run!==t)return;let h=i.js[l];o==="baja"&&F.tono([[520,.5,0,240]],"triangle",.14),o==="cierra"&&F.tono([[240,.05,0],[180,.07,.05]],"square",.1),o==="nada"&&n(l,"nada"),o==="cae"&&(n(l,"cae"),F.tono([[500,.28,0,150]],"triangle",.22)),o==="ajeno"&&(n(l,"ajeno"),F.tono([[200,.14,0],[160,.2,.15]],"square",.1)),o==="punto"&&(i.pts[h]++,i.pre[h].push(c),n(l,"punto"),F.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3),i.pts[h]>=i.meta&&!e&&(e=h)),ft()}),i.pre=Object.fromEntries(i.js.map(o=>[o,[]])),window.JGM2=an,m.f="garra",m.lim=Lt()+18e4*ue,ft();let s=i.js.indexOf(be),r=Lt()+2500,a=s<0?0:setInterval(()=>{if(m.run!==t||!an||m.f!=="garra")return clearInterval(a);if(Lt()<r||!an.libre(s))return;let o=an.alcance(s);if(!o.length)return;let l=o[Math.floor(Math.random()*o.length)];an.garras[s].tx=l.x+(Math.random()+Math.random()-1)*l.r*.8,r=Lt()+5200+Math.random()*2500,setTimeout(()=>an?.baja(s),1100)},200);if(await Zt(()=>e||!zi(i).length,18e4,t),!e){let o=ki(i);i.pts[o[0]]===i.pts[o[1]]&&zi(i).length&&(m.lim=0,ft(),await Zt(()=>{let l=ki(i);return e||i.pts[l[0]]!==i.pts[l[1]]||!zi(i).length},12e4,t))}return await pt(900,t),clearInterval(a),e||ki(i)[0]}async function VM(i,t){let e=[];for(;;){e.length||(e=ju());let n=Xu(e.pop());if(Object.assign(i,{n:i.n+1,et:"lista",ops:n.ops,si:n.si,txt:n.t,gan:null,mal:{},tq:{}}),m.f="pista",m.lim=0,ft(),F.zas(),await pt(1500,t),i.et="juega",m.lim=Lt()+12e3*ue,F.listo(),ft(),i.js.includes(be)){let r=i.n;setTimeout(()=>{m.run===t&&i.n===r&&i.et==="juega"&&(i.tq[be]??={a:n.si[0],ms:9e3})},(3200+Math.random()*5e3)*ue)}if(await Zt(()=>Object.keys(i.tq).length||!zi(i).length,12600,t),Object.keys(i.tq).length&&await pt(350,t),!zi(i).length)return ki(i)[0];let s=Object.entries(i.tq).sort((r,a)=>r[1].ms-a[1].ms)[0];if(i.et="ya",m.lim=0,i.gan=s?{i:s[0],a:s[1].a}:null,s?(i.pts[s[0]]++,F.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3)):F.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),ft(),await pt(s?2900:3300,t),s&&i.pts[s[0]]>=i.meta)return s[0]}}var HM=()=>Promise.all([...Object.keys(pc).map(i=>Hn(`p/f-${i}.webp`)),Hn("p/campana.webp")]);async function GM(i,t){let e=i.M=new dc(i.js),n=(h,f,d)=>{i.msg[h]={n:(i.msg[h]?.n||0)+1,t:f,v:d}},s=Lt()+3e5*ue,r=()=>{for(let h of i.js)i.pts[h]=e.mazo[h].length};i.et="juega",i.fin=s,i.no5=0,r(),m.f="campana",m.lim=0,ft(),F.toca("silbato",.4),await pt(900,t);let a=Lt(),o=-1,l=()=>{if(!i.js.includes(be)||!e.vivos.includes(be)||o===e.n)return;let h=o=e.n;if(e.turno===be&&setTimeout(()=>{m.run===t&&i.et==="juega"&&e.n===h&&e.turno===be&&(i.tirar=be)},(1100+Math.random()*900)*ue),e.cinco()?Math.random()<.85:Math.random()<.015){let f=1e3+Math.random()*1900;setTimeout(()=>{m.run===t&&i.et==="juega"&&e.n===h&&(i.tq[be]??={n:h,ms:f})},f*ue)}};for(;e.vivos.length>1&&Lt()<s&&zi(i).length;){for(let d of[...e.vivos])d!==be&&Be(d)&&(e.saca(d),n(d,"fuera"));if(e.vivos.length<2)break;i.tq={},i.tirar=null,l(),r(),ft();let h=e.turno,f=e.n;if(await Zt(()=>Object.keys(i.tq).length||i.tirar===h&&Lt()-a>750||Be(h),Math.max(60,a+5400*ue-Lt())/ue,t),Object.keys(i.tq).length){await pt(300,t);let d=Object.entries(i.tq).map(([g,v])=>({i:g,ms:v.ms,f:e.buena(v.n)})).filter(g=>e.vivos.includes(g.i)).sort((g,v)=>g.ms-v.ms),u=d.find(g=>g.f)||d[0];if(!u)continue;if(F.campana(),i.et="ya",i.res={i:u.i,f:u.f,c:e.enMesa(),k:0},u.f){Fi(`\xA15 ${pc[u.f]}!`,"cinco");for(let g of i.js)n(g,g===u.i?"gano":"otro",g===u.i?i.res.c:q(u.i)?.n);ft(),await pt(1500,t),Fi(""),i.res={...i.res,k:1},F.zas(),ft(),await pt(750,t),e.gana(u.i),F.entra()}else{F.tono([[220,.25,.25],[160,.4,.5]],"square",.12),Fi("No hab\xEDa 5","no5");let g=e.vivos.filter(_=>_!==u.i),v=e.paga(u.i);i.res.c=v,n(u.i,"mal",v);for(let _ of g)n(_,"regalo",q(u.i)?.n);r(),ft(),await pt(1900,t),Fi("")}m.run===t&&!e.vivos.includes(u.i)&&n(u.i,"fuera"),i.res=null,i.et="juega",a=Lt(),r(),ft();continue}e.n===f&&e.turno===h&&e.vivos.includes(h)&&(e.tira(h),F.carta(),e.vivos.includes(h)||(n(h,"fuera"),F.tono([[300,.2,.1],[200,.35,.3]],"triangle",.2)),a=Lt())}r();let c=[...e.vivos].sort((h,f)=>e.mazo[f].length-e.mazo[h].length);return i.rank=[...c,...e.fuera.reverse()],i.et="ya",ft(),await pt(1100,t),i.rank.find(h=>q(h)&&!q(h).fuera)||i.rank[0]}function WM(i){let t=i.js.length;return`<div class="mesa m${t}"><div class="pano"></div>${i.js.map((e,n)=>{let s=t===2?n?0:Math.PI:Math.PI/2+n/t*Math.PI*2,r=80+Math.cos(s)*(t>4?60:54),a=45.5+Math.sin(s)*(t>4?30:28);return`<div class="silla" id="si${n}" style="left:${r.toFixed(1)}rem;top:${a.toFixed(1)}rem" data-x="${r}" data-y="${a}"><div class="pl"></div><div class="mz"></div><div class="ct"></div></div>`}).join("")}<div class="cam"><img src="p/campana.webp" alt=""></div><div class="dicho"></div><div class="crono"></div></div>`}function qM(){let i=m.F,t=i.M,e=St(".mesa");if(!t||!e)return;let n=i.res,s=n&&n.k?St("#si"+i.js.indexOf(n.i)):null;i.js.forEach((r,a)=>{let o=St("#si"+a),l=q(r),c=t.vivos.includes(r),h=i.et==="juega"&&c&&t.turno===r&&t.vivos.length>1,f=t.encima(r),d=t.mazo[r].length;o.className=`silla ${c?"":"muerta"} ${h?"tu":""} ${n?.i===r?n.f?"bien":"mala":""}`,ne(St(".pl",o),`<img src="${ln(l?.p||"leon",n?.i===r?n.f?"alegre":"triste":c?"neutral":"triste")}" alt=""><b>${Bt(l?.n)}</b><em>${c?d:"Fuera"}</em>${h?`<i class="cu" data-n="${t.n}" style="animation-duration:${5*ue}s"></i>`:""}`),ne(St(".mz",o),d?`<div class="do" style="--g:${Math.min(10,Math.ceil(d/3))}"></div>`:"");let u=St(".ct",o);ne(u,f?`<div class="cf" data-q="${t.pila[r].length}"><div class="fr f${f.n}">${`<img src="p/f-${f.f}.webp" alt="">`.repeat(f.n)}</div></div>`:""),u.classList.toggle("es",!!(n?.f&&f?.f===n.f)),u.classList.toggle("va",!!s),s&&(u.style.setProperty("--dx",s.dataset.x-o.dataset.x+"rem"),u.style.setProperty("--dy",s.dataset.y-o.dataset.y+"rem"))}),St(".cam").classList.toggle("suena",i.et==="ya"&&!!n),ne(St(".dicho"),n?`<span class="${n.f?"":"malo"}">${Bt(q(n.i)?.n)} ${n.f?`se lleva ${n.c} cartas`:`paga ${n.c} ${n.c===1?"carta":"cartas"}`}</span>`:"")}var Om=["rosa","aqua","oro","vio","verde","azul","nar","rojo"],Pa=()=>m.F.C.humanos().filter(i=>!Be(i));function $M(i){let t=i.C,e={mo:"galleta",js:i.js,pts:{},meta:0,bots:i.bots,et:i.et};if(!t)return e;let n={};for(let s of t.gente){let r=t.vive(s);n[s]={rol:t.rol(s),bl:i.et==="noche"&&r?t.blancos(s):[],sel:t.elige?.[s]||null,sos:i.et==="acusa"&&r?t.sospechosos(s):[],pue:i.et==="acusa"&&r&&(!t.solo()||s===t.det)?1:0,hist:r&&i.et!=="final"?null:t.hist.filter(a=>!i.tapa||a.n<t.n).slice(-6)}}return{...e,pr:n,r:t.n,viv:t.vivos,todos:t.todos,sal:Object.keys(t.salta||{}),vot:Object.keys(t.voto||{}),solo:t.solo()?1:0,rob:i.et==="dia"?t.robado:null,fin:i.et==="final"?{g:t.fin,lad:t.lad,abu:t.abu,det:t.det}:null}}function XM(i,t){let e=m.F,n=e.C;t.r!==n.n||!n.vive(i)||(t.q==="noche"&&e.et==="noche"?n.toca(i,t.x)&&(F.boton(),ft()):t.q==="salta"&&e.et==="habla"?(n.salta[i]=1,F.boton(),ft()):t.q==="acusa"&&e.et==="acusa"&&n.vota(i,t.x)&&(F.boton(),ft()))}async function Fm(i,t){for(;;){delete m.jug[be];let e=i.slice(0,Ba),n=Object.fromEntries(Kn(Fu).slice(0,Math.max(0,5-e.length)).map(([l,c])=>["b-"+l,{n:c,im:`p/${l}-m.webp`}])),s=m.F={modo:"galleta",js:e,pts:{},meta:0,bots:n,et:"",msg:{},mal:{},tq:{}};m.listos={},m.g=null,m.f="intro",m.lim=Lt()+3e4*ue,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,F.musica("galleta"),F.gente(0),F.zas(),ft(),await Zt(()=>e.every(l=>m.listos[l]||!Ge(q(l))||q(l).fuera),3e4,t),await Promise.race([Promise.all(["c/noche.webp","c/dia.webp",...Om.map(l=>`c/${l}.webp`)].map(Hn)),pt(9e3,t)]),await pt(300,t);let r=s.C=new mc(e,Object.keys(n));window.JGP=r,m.f="galleta";let a=(l,c)=>{s.et=l,s.lt=c,m.lim=c?Lt()+c*1e3*ue:0,ft()},o=()=>{for(let l of r.humanos())Be(l)&&r.saca(l);return r.fin||!Pa().length};for(a("papel",9),F.tono([[262,.3,0],[311,.3,.3],[370,.6,.6]],"triangle",.2),await pt(9e3,t);!r.fin&&!(o()||(r.noche(),s.jui=null,s.pista=null,s.tapa=1,a("noche",25),F.grillo(),await Zt(()=>r.listos(Pa())||o(),25e3,t),r.fin)||(await pt(900,t),r.amanece(),s.tapa=0,s.ver=0,F.gallo(),a("dia",0),await pt(2600,t),s.ver=1,r.robado?F.mal():F.bien(),ft(),await pt(4200,t),r.fin)||(Object.keys(n).length&&(s.pista=r.migajas()),o())||(a("habla",60),F.toca("silbato",.3),await Zt(()=>{let l=Pa();return l.filter(c=>r.salta[c]).length>l.length/2||o()},6e4,t),r.fin)||(F.zas(),a("acusa",30),await Zt(()=>(r.solo()?r.voto[r.det]!==void 0:Pa().every(l=>r.voto[l]!==void 0))||o(),3e4,t),r.fin));)await pt(400,t),s.jui={...r.juicio(),v:0},a("juicio",0),s.jui.x?(F.redoble(1.7),await pt(2e3,t),s.jui.v=1,s.jui.ok?(F.fanfarria(),F.toca("gol",.6)):F.mal(),ft()):F.zas(),await pt(3400,t);if(!Pa().length&&!r.fin)return m.R?null:De();if(r.fin||="pueblo",s.et="final",m.f="final",m.lim=0,s.jui=null,s.pista=null,r.fin==="pueblo"?(F.fanfarria(),F.toca("gol",.7)):(F.mal(),F.toca("uy",.8)),F.musica("menu"),ft(),await pt(1500,t),m.R)return await pt(6e3,t),r.ganan();if(pe=null,await Zt(()=>pe,6e8,t),F.boton(),pe!=="rev"||(i=Ye().filter(l=>Ge(q(l))),i.length<2))return De()}}var jM=()=>`<div class="cie no"></div><div class="cie di"></div><div class="cap n${m.F.C?.todos.length||5}">${(m.F.C?.todos||[]).map((t,e)=>`<div class="cca" id="cc${e}"></div>`).join("")}</div><div class="ctx"></div><div class="cti"></div>`;function YM(){let i=m.F,t=i.C;if(!t||!St(".cap"))return;let e=i.et,n=e==="noche"||e==="papel",s=h=>Bt(He(h).n),r=e==="final";document.body.classList.toggle("denoche",n||e==="dia"&&!i.ver),t.todos.forEach((h,f)=>{let d=t.vive(h),u=e==="dia"&&i.ver&&t.robado===h,g=t.gente.includes(h)&&d&&(e==="habla"&&t.salta[h]||e==="acusa"&&!t.solo()&&t.voto[h]!==void 0),v=i.jui?.x===h,_=r?t.rol(h):null;ne(St("#cc"+f),`<img class="cas" src="c/${Om[f]}.webp" alt=""><div class="cpe ${d?"":"sin"} ${u?"rob":""} ${v?"jui":""}"><img src="${d||!q(h)?He(h).im:ln(q(h).p,"triste")}" alt="">${d&&!r?'<img class="cga" src="h/1f36a.webp" alt="">':""}</div><b>${s(h)}</b>${r?`<em class="r-${_}">${vm[_]}</em>`:d?t.libres.includes(h)?'<em class="ino">Inocente</em>':g?`<em class="ino">${e==="habla"?"Saltar":"Listo"}</em>`:"":'<em class="sg">Sin galletas</em>'}`)});let o=i.jui,l=t.solo()?"El detective":"El pueblo",c="";e==="papel"?c="<h2>Mira tu celular en secreto</h2><p>Ah\xED dice qui\xE9n eres</p>":e==="noche"?c=`<h2>Noche ${t.n}</h2><p>Todos escogen algo en su celular. No hagan ruido</p>`:e==="dia"?c=i.ver?t.robado?`<h2 class="ma">\xA1A ${s(t.robado)} le robaron las galletas!</h2>`:'<h2 class="bi">\xA1La abuelita salv\xF3 a alguien!</h2><p>Nadie se qued\xF3 sin galletas</p>':"<h2>Ya amaneci\xF3\u2026</h2>":e==="habla"?c=`<h2>\xBFQui\xE9n fue?</h2><p>${i.pista?`Hay migajas a la <b>${i.pista.lado==="izq"?"izquierda":"derecha"}</b> de la casa de <b>${s(i.pista.x)}</b>`:"Platiquen. El detective los est\xE1 escuchando"}</p>`:e==="acusa"?c=t.solo()?"<h2>El detective est\xE1 decidiendo</h2>":"<h2>\xA1Voten todos!</h2><p>El detective se qued\xF3 sin galletas</p>":e==="juicio"?c=o.x?o.v?o.ok?`<h2 class="bi">\xA1${s(o.x)} era el ladr\xF3n!</h2>`:`<h2 class="ma">${s(o.x)} es inocente</h2><p>El ladr\xF3n sigue suelto</p>`:`<h2>${l} cree que fue\u2026 ${s(o.x)}</h2>`:`<h2>${l} no acus\xF3 a nadie</h2>`:r&&(c=`<h2 class="${t.fin==="pueblo"?"bi":"ma"}">${t.fin==="pueblo"?"\xA1Atraparon al ladr\xF3n!":"\xA1El ladr\xF3n se comi\xF3 todo!"}</h2><p>Era <b>${s(t.lad)}</b></p>`),ne(St(".ctx"),c),ne(St(".cti"),`${m.lim?'<div id="reloj"></div>':""}${r&&!m.R?`<div class="bts">${fn("fin","Revancha","oro","rev")}${fn("fin","Men\xFA","","menu")}</div>`:""}`)}function JM(i){let t=i.P,e={mo:"dibuja",js:i.js,pts:i.pts,meta:i.meta,et:i.et,eqg:i.eqg||null,orden:i.orden};return t?{...e,r:t.r,dib:t.dib,pr:["lista","dibuja"].includes(i.et)?{[t.dib]:t.pal}:{},pal:i.et==="fin"?t.pal:null,gano:t.gana,nop:i.nop||{},ad:t.adivinan}:e}async function ZM(i,t){let e=i.P=new Ju(i.js,i.meta);i.pts=e.pts,window.JGD=e;let n=(s,r)=>{i.et=s,i.lt=r,m.lim=r?Lt()+r*1e3*ue:0,ft()};for(;;){let s=i.js.filter(o=>!Be(o));if(s.length<2)return ki(i)[0];e.nueva(s),i.tr=[],i.nop={},m.f="dibuja",F.zas(),n("lista",0),await pt(4e3,t);let r=()=>e.gana||Be(e.dib)||e.adivinan.every(Be);F.toca("silbato",.35),n("dibuja",15),await Zt(r,15e3,t),!e.gana&&!r()&&(F.listo(),n("adivina",20),await Zt(r,2e4,t)),e.gana?(F.fanfarria(),F.toca("gol",.4)):F.toca("uy",.7),n("fin",0),await pt(4600,t);let a=e.ganador();if(a)return a.length>1&&(i.eqg=a),a[0]}}var KM=()=>'<div class="ptab"><canvas id="lpiz" width="960" height="1056"></canvas></div><div class="ptx"></div><div class="pca"></div><div class="pre"></div><div class="egen pju"></div>';function QM(){let i=m.F,t=i.P;if(!t||!St(".ptab"))return;let e=r=>Bt(q(r)?.n||""),n=i.et==="fin",s=t.dib;ne(St(".pca"),`<img src="${ln(q(s)?.p||"leon",n?t.gana?"alegre":"triste":"neutral")}" alt=""><small>Dibuja</small><b>${e(s)}</b>`),ne(St(".ptx"),i.et==="lista"?"<h2>Prep\xE1rense</h2>":i.et==="dibuja"?"<h2>\xBFQu\xE9 es?</h2><p>Escriban en su celular</p>":i.et==="adivina"?"<h2>\xA1\xDAltimos segundos!</h2><p>\xBFQu\xE9 dibuj\xF3?</p>":""),ne(St(".pre"),`${m.lim?'<div id="reloj"></div>':""}${n?`<div class="pfi ${t.gana?"bi":""}"><small>Era</small><b>${Bt(t.pal)}</b><em>${t.gana?`\xA1${e(t.gana)} le atin\xF3!`:"Nadie le atin\xF3"}</em></div>`:""}`),ne(St(".pju"),i.js.filter(r=>q(r)).map(r=>{let a=n&&t.gana&&(r===t.gana||r===s);return`<div class="${r===s?"bu":""}"><img src="${ln(q(r).p,a?"alegre":"neutral")}" alt=""><b>${e(r)}</b><strong>${i.pts[r]}</strong>${a?"<u>+1</u>":""}${r===s?"<em>Dibuja</em>":!n&&i.nop[r]?`<em>${i.nop[r]} ${i.nop[r]===1?"intento":"intentos"}</em>`:""}</div>`}).join(""))}function zm(){if(requestAnimationFrame(zm),m.f!=="dibuja"||!m.F?.tr)return;let i=St("#lpiz");i&&Ku(i,m.F.tr)}requestAnimationFrame(zm);var km=i=>{m.f==="cuantos"&&m.R?.op.includes(i)&&(m.R.t=i,F.listo())},Nu=()=>Object.keys(m.R.pts).filter(i=>q(i)).sort((i,t)=>m.R.pts[t]-m.R.pts[i]);async function tb(i,t){for(;;){let e=m.R={t:0,k:0,id:null,us:[],pts:Object.fromEntries(i.map(f=>[f,0])),g:[],x:!1,op:[3,5,br(i.length).length].filter((f,d,u)=>u.indexOf(f)===d&&f<=br(i.length).length)},n=f=>{m.F=null,m.m=null,m.g=null,m.f=f,m.lim=0,m.listos={},Bu(),tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,ft()};n("cuantos"),F.musica("menu"),await Zt(()=>e.t,6e8,t);let s=0,r=null;for(;!r;){if(i=Ye().filter(p=>Ge(q(p))),i.length<2)return De();for(let p of i)e.pts[p]??=0;let f=br(i.length).filter(p=>!e.us.includes(p.id));f.length||(e.us=e.us.slice(-1),f=br(i.length).filter(p=>!e.us.includes(p.id)));let d=Kn(f)[0];e.us.push(d.id),e.id=null,F.musica("menu"),n("sorteo");for(let p=0;p<15;p++){let w=ka[1+p%(ka.length-1)],E=St("#rul");E&&ne(E,Vm(w)),F.tic(!1),await pt(90+p*9,t)}e.id=d.id,F.bien(),ft(),await pt(2300,t);let u=d.id==="casa"?await jm(i,t):d.id==="galleta"?await Fm(i,t):await Bm(d.id,i,t);if(m.run!==t)return;if(!u){if(++s>6)return De();continue}e.k++,e.g=u.filter(p=>p in e.pts);for(let p of e.g)e.pts[p]++;let g=Nu(),v=e.pts[g[0]],_=g.filter(p=>e.pts[p]===v);if(e.x=e.k>=e.t&&_.length>1,pe=null,F.musica("menu"),e.k>=e.t&&_.length===1){r=_[0];break}n("tabla"),F.fanfarria(),await Zt(()=>pe,e.x?6e3:12e3,t)}let a=Nu(),o=q(r),l=Math.min(3,a.length),c=f=>{e.ver=f,ft()};n("rey"),e.ver=0,tt.oculto=!1,tt.letrero("\xBFQui\xE9n ser\xE1?"),tt.vitrina(a.slice(0,3).map(q),0),tt.podio(l).forEach((f,d)=>tt.actores[d]?.g.position.set(...f)),tt.actores.forEach((f,d)=>{f.g.rotation.y=0,f.g.visible=!1,d&&(f.clip("idle"),f.cara("neutral"))});let h=f=>{let d=tt.actores[f];if(!d)return;d.g.visible=!0;let u=d.g.position.y;tt.tarea(.5,g=>{d.g.position.y=u+Math.sin(Math.min(1,g)*Math.PI)*.9}),f&&d.cara("alegre")};if(tt.camara([0,2.9,17.4],[.1,3.05,4.3],0,36),ft(),F.latido(),await pt(2600,t),l>2&&(h(2),F.bien(),c(3),await pt(3600,t)),h(1),F.bien(),c(2),await pt(3800,t),c(9),F.musica(null),tt.camara([0,3,14.2],[0,3.25,4.3],3.4,34),F.redoble(3.4),await pt(3400,t),m.g=r,h(0),tt.letrero("El Rey"),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...fe(o.c).c,"#ffffff"]),F.fanfarria(),F.toca("gol",.8),c(1),await pt(4200,t),F.musica("menu"),tt.camara([1.1,3.1,19.4],[1.6,2.55,4.3],2,36),tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...fe(o.c).c,"#ffffff"]),c(4),await pt(600,t),pe=null,await Zt(()=>pe,6e8,t),F.boton(),pe!=="rev"||(i=Ye().filter(f=>Ge(q(f))),i.length<2))return De()}}var Vm=i=>`<div class="rcu" style="background:${i.c}"><img src="${i.im}" alt=""><b>${i.n}</b></div>`;function eb(){let i=m.R,t=Nu();if(m.f==="cuantos")return`<div class="rfo"><img class="rco" src="h/1f451.webp" alt=""><h2>Rey de los Jueguitos</h2><p>\xBFCu\xE1ntos juegos van a jugar?</p><div class="rop">${i.op.map(s=>`<button data-a="cuantos" data-v="${s}"><b>${s}</b>${s===i.op.at(-1)&&s>5?"Todos":"juegos"}</button>`).join("")}</div></div>`;if(m.f==="sorteo")return`<div class="rfo"><h2>${i.x?"\xA1Empate! Juego extra":i.k+1>=i.t?i.t>1?"\xA1\xDAltimo juego!":"El juego es":`Juego ${i.k+1} de ${i.t}`}</h2><div id="rul" class="${i.id?"ya":""}">${i.id?Vm(Qu(i.id)):""}</div></div>`;if(m.f==="tabla"){let s=0,r=null;return`<div class="rfo ta"><h2>Tabla de posiciones</h2><p>${i.x?"Hay empate, viene un juego extra":i.k>=i.t?"Se acabaron los juegos":`Van ${i.k} de ${i.t} juegos`}</p><ol class="rta n${t.length}">${t.map((a,o)=>{i.pts[a]!==r&&(s=o+1,r=i.pts[a]);let l=i.g.includes(a);return`<li class="${s===1&&r?"pri":""}" style="animation-delay:${.08*o}s"><em>${s}</em><img src="${ln(q(a).p,l?"alegre":"neutral")}" alt=""><b>${Bt(q(a).n)}</b>${l?"<u>+1</u>":""}<strong>${r}<small>${r===1?"juego":"juegos"}</small></strong></li>`}).join("")}</ol>${i.k<i.t||i.x?fn("seguir","Siguiente juego","oro rsi","seguir"):""}</div>`}let e=s=>`${s} ${s===1?"juego ganado":"juegos ganados"}`,n=i.ver;return n?n===9?'<h2 class="rmi tam">Y el Rey de los Jueguitos es\u2026</h2>':n===3||n===2?`<div class="rlg" data-l="${n}"><small>${n===3?"3er lugar":"2do lugar"}</small><b>${Bt(q(t[n-1])?.n||"")}</b><em>${e(i.pts[t[n-1]])}</em></div>`:n===1?`<div class="rlg rey"><small>Rey de los Jueguitos</small><b>${Bt(q(m.g).n)}</b><em>${e(i.pts[m.g])}</em></div>`:`<h2 class="ganador camp" style="--c:#ffc928">${Bt(q(m.g).n)}<small>Rey de los Jueguitos</small></h2><ol class="lugares rlu">${t.map(s=>`<li><b>${Bt(q(s).n)}</b><span>${i.pts[s]}</span></li>`).join("")}</ol><div class="bts">${fn("fin","Otra vez","oro","rev")}${fn("fin","Men\xFA","","menu")}</div>`:'<h2 class="rmi">\xBFQui\xE9n ser\xE1 el Rey?</h2>'}var Gn=null,nb=["#ff2f92","#ffc928","#25e6d6"];async function ib(i,t){let e=(s,r)=>{i.et=s,i.lt=r,m.lim=r?Lt()+r*1e3*ue:0,ft()};Object.assign(i,{falt:[...i.js],fotos:[],cosas:null,mal:null,tu:null,vida:Ia}),m.f="esquiva",Gn?.cierra();let n=Gn=new gc;try{e("camara",0);let s=null;if(n.abre().then(()=>{s=1},o=>{console.warn(o),s=o}),await Zt(()=>s,9e4,t),s!==1)return i.err=s?.name==="NotAllowedError"?"permiso":s?.name==="NotFoundError"?"no hay":"falla",e("sincam",0),await pt(9e3,t),null;for(;i.falt.length&&(i.falt=i.falt.filter(h=>q(h)&&!q(h).fuera),!!i.falt.length);){Object.assign(i,{tu:null,cosas:null,mal:null,n:0,vida:Ia,quien:null}),e("quien",0),F.zas(),await Zt(()=>i.quien&&i.falt.includes(i.quien),6e8,t),i.tu=i.quien,i.falt=i.falt.filter(h=>h!==i.tu),F.listo(),e("lugar",0);let o=0,l=Lt(),c=l;for(await Zt(()=>{let h=Lt(),f=i.q;return o=f?.entero?o+h-l:f?.dentro&&h-c>9e3?o+(h-l)*.7:0,l=h,i.bien=Math.min(1,o/1500),o>1500},6e8,t);i.vida>0&&i.n<ym;){await Zt(()=>i.q?.dentro,5e3,t),i.n++,i.mal=null,i.fuera=!1,i.cosas=i.q?bm(i.n,i.q,n.ar):[{t:"x",x:n.ar/2,y:.4,r:.09}],i.ini=performance.now(),i.dur=3e3*ue;for(let u of i.cosas)u.col=nb[Math.floor(Math.random()*3)];F.tono([[523,.09,0],[784,.12,.08]],"square",.1),e("va",0);for(let u=3;u>0;u--)F.tic(u===1),await pt(1e3,t);let h=i.q,f=h?xc(h,i.cosas):[];i.fuera=!h?.dentro;let d=i.fuera||f.length>0;i.mal=f,i.flash=performance.now(),F.foto(),i.foto=Em(i),d?(i.vida--,i.fotos.push({i:i.tu,u:Em(i,!0)})):i.pts[i.tu]=i.n-(Ia-i.vida),i.bueno=!d,e("foto",0),await pt(250,t),d?F.mal():F.bien(),await pt(d?2100:1100,t)}i.cosas=null,e("turno",0),i.pts[i.tu]>5?F.fanfarria():F.toca("uy",.6),await pt(3200,t)}let r=ki(i);i.fotos.length&&(i.fotos=Kn(i.fotos).slice(0,6),e("fotos",0),F.fanfarria(),await pt(7e3,t));let a=i.pts[r[0]];if(r.length>1){let o=r.filter(l=>i.pts[l]===a);o.length>1&&(i.eqg=o)}return r[0]}finally{n.cierra(),Gn===n&&(Gn=null),i.fotos=[],i.foto=null,i.q=null}}var Hm=(i,t,e,n)=>{i.save(),i.translate(t+e,0),i.scale(-1,1),i.drawImage(Gn.cuadro(),0,0,e,n),i.restore()};function Em(i,t){if(!Gn)return null;let e=document.createElement("canvas"),n=960,s=540,r=e.getContext("2d");e.width=n,e.height=s;let a=Gn.ar*s,o=(n-a)/2,l=i.q;if(t&&l){let c=Math.max(1,Math.min(2.6,.92/Math.max(.3,Math.min(1,l.y1)-Math.max(0,l.y0)))),h=o+(l.x0+l.x1)/2*s,f=(Math.max(0,l.y0)+Math.min(1,l.y1))/2*s;r.translate(Math.min(0,Math.max(n-n*c,n/2-h*c)),Math.min(0,Math.max(s-s*c,s/2-f*c))),r.scale(c,c)}r.fillStyle="#12063a",r.fillRect(0,0,n,s),Hm(r,o,a,s);for(let c of i.cosas)Gm(r,c,s,o,1,0);return e.toDataURL("image/jpeg",.82)}var Mc=i=>Bt(q(i)?.n||""),sb=()=>'<canvas id="ecam" width="1280" height="720"></canvas><div class="qca"></div><div class="qtx"></div>';function rb(){let i=m.F,t=St(".qca"),e=St(".qtx");if(!t)return;let n=i.tu&&i.et!=="quien",s=i.et;ne(t,n?`<div class="qju"><img src="${ln(q(i.tu)?.p||"leon",i.et==="foto"?i.bueno?"alegre":"triste":"neutral")}" alt=""><b>${Mc(i.tu)}</b></div><div class="qvi">${Array.from({length:Ia},(r,a)=>`<img class="${a<i.vida?"":"no"}" src="h/${a<i.vida?"2764":"1f494"}.webp" alt="">`).join("")}</div>${i.n?`<div class="qpu">${i.pts[i.tu]}</div>`:""}`:""),ne(e,s==="camara"?'<div class="qpa"><h2>Preparando la c\xE1mara</h2><p>Si la laptop pregunta, toca <b>Permitir</b>. El video no sale de la laptop.</p></div>':s==="sincam"?`<div class="qpa"><h2>No se pudo usar la c\xE1mara</h2><p>${i.err==="permiso"?"Falta el permiso. Toca el candado junto a la direcci\xF3n, permite la c\xE1mara y recarga la p\xE1gina.":i.err==="no hay"?"Esta computadora no tiene c\xE1mara, o est\xE1 apagada.":"Revisa que ning\xFAn otro programa la est\xE9 usando e intenta otra vez."}</p></div>`:s==="quien"?`<h2 class="qar">\xBFQui\xE9n es este jugador?</h2><div class="qno">${i.falt.map(r=>`<button data-a="quien" data-v="${Bt(r)}"><img src="${ln(q(r)?.p||"leon","alegre")}" alt=""><b>${Mc(r)}</b></button>`).join("")}</div>`:s==="lugar"?'<h2 class="qar ab">Hazte para atr\xE1s hasta que se vea todo tu cuerpo</h2>':s==="foto"?`<h2 class="qme ${i.bueno?"bi":"ma"}">${i.bueno?"\xA1Esquivaste!":i.fuera?"\xA1No te salgas!":`\xA1Te toc\xF3${i.mal[0]?` ${{cabeza:"la cabeza",torso:"la panza",brazo:"el brazo",mano:"la mano",pierna:"la pierna",pie:"el pie"}[i.mal[0].n]}`:""}!`}</h2>`:s==="turno"?`<div class="qpa"><h2>${Mc(i.tu)} esquiv\xF3 ${i.pts[i.tu]}</h2><p>${i.falt.length?"Pasa el siguiente jugador":"\xA1Eso fue todo!"}</p></div>`:s==="fotos"?`<div class="qpa fo"><h2>Las mejores fotos</h2><div>${i.fotos.map(r=>`<figure><img src="${r.u}" alt=""><b>${Mc(r.i)}</b></figure>`).join("")}</div></div>`:"")}function Gm(i,t,e,n,s,r){let a=n+(t.x+(t.vx||0)*s)*e,o=(t.y+(t.vy||0)*s)*e;i.save(),i.translate(a,o),i.lineJoin="round";let l=t.col||"#ff2f92";i.shadowColor="#12063acc",i.shadowBlur=e*.02;let c=1+.035*Math.sin(r*.012);if(t.t==="b"){let f=t.a*e,d=t.h*e;i.fillStyle=l,i.fillRect(-f,-d,f*2,d*2),i.shadowBlur=0,i.save(),i.beginPath(),i.rect(-f,-d,f*2,d*2),i.clip(),i.fillStyle="#12063a";let u=e*.11;for(let g=-Math.ceil(f/u)-2;g<f/u+2;g+=2){let v=g*u+r*.03%(u*2);i.beginPath(),i.moveTo(v,d),i.lineTo(v+u,d),i.lineTo(v+u+d,-d),i.lineTo(v+d,-d),i.fill()}i.restore(),i.strokeStyle="#fff",i.lineWidth=e*.009,i.strokeRect(-f,-d,f*2,d*2),i.restore();return}i.scale(c,c);let h=t.r*e;if(i.beginPath(),t.t==="o")i.arc(0,0,h,0,7);else if(t.t==="c")i.roundRect(-h*.88,-h*.88,h*1.76,h*1.76,h*.16);else{i.rotate(Math.PI/4);let f=h*.27;[[-f,-h],[f,-h],[f,-f],[h,-f],[h,f],[f,f],[f,h],[-f,h],[-f,f],[-h,f],[-h,-f],[-f,-f]].forEach(([u,g],v)=>v?i.lineTo(u,g):i.moveTo(u,g)),i.closePath()}i.fillStyle=l,i.fill(),i.shadowBlur=0,i.strokeStyle="#fff",i.lineWidth=e*.011,i.stroke(),i.restore()}function Wm(i){requestAnimationFrame(Wm);let t=m.F;if(m.f!=="esquiva"||!t||!Gn)return;let e=St("#ecam");if(!e)return;let n=e.getContext("2d"),s=1280,r=720;if(t.et==="foto"&&t.foto)return ab(n,t,s,r,i);if(n.fillStyle="#12063a",n.fillRect(0,0,s,r),Gn.v.readyState<2)return;let o=Gn.ar,l=o*r,c=(s-l)/2;Hm(n,c,l,r),t.q=Mm(Gn.puntos(),o),t.X=c;let h=t.q;if(h&&t.et!=="camara"&&qm(n,h,r,c,t.et==="lugar"?h.entero?"#5dff6e":"#ffc928":"#25e6d6"),t.cosas&&t.et==="va"){let f=Math.min(1,(performance.now()-t.ini)/t.dur);for(let g of t.cosas)Gm(n,g,r,c,f,i);let d=Math.max(1,Math.ceil(3*(1-f))),u=3*(1-f)%1;n.fillStyle="#fff",n.strokeStyle="#12063a",n.lineWidth=16,n.lineJoin="round",n.textAlign="center",n.font=`${Math.round(110+50*u)}px Anton`,n.strokeText(d,s/2,150),n.fillText(d,s/2,150)}t.et==="lugar"&&(n.fillStyle="#ffffff44",n.fillRect(s*.3,r-46,s*.4,20),n.fillStyle="#5dff6e",n.fillRect(s*.3,r-46,s*.4*(t.bien||0),20))}function qm(i,t,e,n,s,r){i.lineCap="round";for(let[a,o]of[[8,"#12063a55"],[0,null]])for(let l of t.l){let c=r?.includes(l);l.n==="torso"&&!c||(i.strokeStyle=o||(c?"#ff1f4b":s),i.globalAlpha=o?.6:.5,i.lineWidth=Math.max(5,(c?l.r*2:l.r*.5)*e)+a,i.beginPath(),i.moveTo(n+l.a[0]*e,l.a[1]*e),i.lineTo(n+l.b[0]*e+.1,l.b[1]*e),i.stroke())}i.globalAlpha=1}var xr=new Image;function ab(i,t,e,n,s){xr._u!==t.foto&&(xr._u=t.foto,xr.src=t.foto);let r=performance.now()-t.flash;xr.complete&&xr.naturalWidth&&i.drawImage(xr,0,0,e,n),t.mal?.length&&t.q&&qm(i,{...t.q,l:t.mal},n,t.X,"#ff1f4b",t.mal),r<260&&(i.fillStyle=`rgba(255,255,255,${1-r/260})`,i.fillRect(0,0,e,n))}requestAnimationFrame(Wm);var Na=[["rosa","#ff2f92"],["aqua","#12b8aa"],["oro","#f5a300"],["vio","#7a45e8"]];function ob(i){let t=i.G,e={mo:"globo",js:i.js,pts:i.pts,meta:0,et:i.et,bots:i.bots,orden:i.orden,eqg:i.eqg||null};return t?{...e,jk:i.jk,eq:t.eq.map((n,s)=>({m:n.m,inf:t.infla(n),ata:t.amarra(n),n:n.n,ev:n.ev&&[n.ev.t,n.ev.k],c:s}))}:e}function Ou(i){if(!i)return;i.t==="bien"?F.bien():i.t==="pum"?F.pum():F.chico();let t=m.F;for(let e of t.G.eq)for(let n of e.m)t.pts[n]=e.n;ft()}function $m(i,t){let e=m.F.G,n=e.de(i),s=n?.l,r=e.toca(i,t);r?Ou(r):n&&n.l!==s&&Lt()-(m.F.ts||0)>70&&(m.F.ts=Lt(),F.sopla(n.l/100))}async function lb(i,t){let[e,n]=Kn(Fu)[0];i.bots={["b-"+e]:{n,im:`p/${e}-m.webp`}};let s=i.G=new yc(wm(i.js,"b-"+e));window.JGG=s,i.tap={},i.jk=Math.random().toString(36).slice(2,7),m.f="globo",i.lt=60;let r=(u,g)=>{i.et=u,g&&(i.lt=g),m.lim=g?Lt()+g*1e3*ue:0,ft()};r("equipos",0),await pt(4200,t),r("juega",60),F.toca("silbato",.4);let a=s.eq.some(u=>u.m.length>1),o=new Map,l=u=>u in i.bots||Be(u),c=Lt(),h=!a,f=()=>{let u=Lt(),g=Math.min(.3,(u-c)/1e3);c=u,s.paso(g),!h&&m.lim&&m.lim-u<3e4*ue&&(h=!0,s.cambia(),i.cam=1,F.toca("silbato",.4),ft(),setTimeout(()=>{i.cam=0,m.F===i&&La()},2200));for(let v of s.eq){let _=o.get(v)||{u:0,k:-1};if(o.set(v,_),_.k!==v.k&&(_.k=v.k,_.v=v.min+3+Math.random()*(Math.random()<.12?30:13)),l(s.infla(v)))for(_.u+=g*6.3;_.u>1;)_.u--,(v.l<_.v||v.m.length>1)&&$m(s.infla(v),1);l(s.amarra(v))&&v.l>=_.v&&Ou(s.ata(s.amarra(v)))}};await Zt(()=>(f(),!zi(i).length),6e4,t),!s.gana()&&zi(i).length&&(r("empate",0),i.et="juega",i.emp=1,ft(),c=Lt(),await Zt(()=>(f(),s.gana()),25e3,t));let d=s.gana()||s.orden().sort((u,g)=>g.n-u.n||u.pum-g.pum)[0];return i.eqg=d.m,i.emp=0,i.rank=[d,...s.orden().filter(u=>u!==d)].flatMap(u=>u.m),F.toca("silbato",.5),r("fin",0),await pt(2600,t),d.m.find(u=>q(u))}var cb=()=>{let i=m.F,t=i.G;return`<div class="feria"></div><div class="geq g${t.eq.length}">${t.eq.map((n,s)=>`<div class="gco" style="--c:${Na[s][1]}"><div class="gnu" id="gn${s}"></div><div class="gzo"><img class="gme" id="gm${s}" src="g/meta.webp" alt=""><img class="ggl" id="gg${s}" src="g/${Na[s][0]}.webp" alt=""><div class="gbo"></div><div class="gev" id="ge${s}"></div></div><div class="gju" id="gj${s}"></div></div>`).join("")}</div><div class="gti"></div><div class="gav"></div>`};function hb(){let i=m.F,t=i.G;if(!t||!St(".geq"))return;let e=s=>s.map(r=>Bt(He(r).n)).join(" y ");t.eq.forEach((s,r)=>{let a=s.m.length>1;ne(St("#gn"+r),`<span>${s.n}</span>`),ne(St("#gj"+r),s.m.map(l=>{let c=t.infla(s)===l;return`<div class="${c?"in":"am"}"><img src="${He(l).im}" alt=""><b>${Bt(He(l).n)}</b><em>${a?c?"Infla":"Amarra":"Infla y amarra"}</em></div>`}).join(""));let o=s.ev;ne(St("#ge"+r),o?`<i hidden>${o.k}</i>${o.t==="bien"?`<img class="sube" style="--k:${(.2+.8*o.l/100).toFixed(2)}" src="g/${Na[r][0]}.webp" alt=""><strong class="bi">\xA1Bien!</strong>`:o.t==="pum"?`<div class="tru">${Array.from({length:12},(l,c)=>`<u style="--a:${c*30}deg"></u>`).join("")}</div><strong>\xA1PUM!</strong>`:'<strong class="chi">Muy chiquito</strong>'}`:"")}),ne(St(".gti"),m.lim?'<div id="reloj"></div>':"");let n=i.eqg;ne(St(".gav"),i.et==="equipos"?`<div class="gfo"><h2>${t.eq[0].m.length>1?"\xA1Estas son las parejas!":"\xA1Uno contra otro!"}</h2><div>${t.eq.map((s,r)=>`<p style="background:${Na[r][1]}">${s.m.map(a=>`<img src="${He(a).im}" alt="">`).join("")}<b>${e(s.m)}</b></p>`).join("")}</div></div>`:i.et==="fin"?'<h2 class="gba">\xA1Tiempo!</h2>':i.emp?'<h2 class="gba ch">Empate. El siguiente globo gana</h2>':i.cam?'<h2 class="gba">\xA1Cambien!</h2>':"")}var vs=[0,0,0,0];function Xm(i){requestAnimationFrame(Xm),!(m.f!=="globo"||!m.F?.G)&&m.F.G.eq.forEach((t,e)=>{let n=St("#gg"+e),s=St("#gm"+e);if(!n)return;vs[e]=t.l<vs[e]-15?t.l:vs[e]+(t.l-vs[e])*.35;let r=l=>.2+.8*l/100,a=Math.max(0,(vs[e]-t.max+13)/13),o=a>0?a*Math.sin(i*.06)*2.4:Math.sin(i*.002+e)*.8;n.style.transform=`scale(${r(vs[e]).toFixed(3)}) rotate(${o.toFixed(2)}deg)`,n.style.filter=a>0?`saturate(${1+a}) brightness(${1+a*.18}) hue-rotate(${(-a*14).toFixed(0)}deg)`:"",n.style.opacity=t.esp>.15?0:1,s.style.transform=`scale(${r(t.min).toFixed(3)})`,s.classList.toggle("ya",vs[e]>=t.min)})}requestAnimationFrame(Xm);function ub(i){let t=i.X,e={mo:"escon",js:i.js,pts:i.pts,meta:i.meta,et:i.et,orden:i.orden};return t?{...e,n:t.r,bu:t.busca,esc:t.esc,ya:Object.keys(t.en),mio:t.en,ab:t.abiertos,q:t.quedan,ha:t.hallados,lug:i.lug,sal:i.et==="fin"?t.salvados:null}:e}async function fb(i,t){let e=i.X=new tf(i.js,i.meta);i.pts=e.pts,window.JGX=e;let n=(s,r)=>{i.et=s,i.lt=r,m.lim=r?Lt()+r*1e3*ue:0,ft()};for(;;){let s=i.js.filter(a=>!Be(a));if(s.length<2)return ki(i)[0];for(e.nueva(s),i.lug=null,i.ve=0,i.pide=null,m.f="escon",F.zas(),n("lista",0),await pt(2600,t),F.listo(),n("esconde",20),await Zt(()=>e.esc.every(a=>e.en[a]||Be(a)),2e4,t),e.completa(),await pt(500,t);!e.acabo();){i.lug=null,i.ve=0,i.pide=null,n("busca",20),await Zt(()=>i.pide||Be(e.busca),2e4,t);let a=e.libres(),o=i.pide||a[Math.floor(Math.random()*a.length)];i.lug=o,F.zas(),n("abre",0),await pt(700,t);for(let l=0;l<2;l++)F.latido(),await pt(750,t);i.h=e.abre(o),i.ve=1,i.h.length?(F.bien(),F.toca("gol",.35)):F.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),ft(),await pt(i.h.length?3e3:2100,t)}e.cierra(),i.lug=null,i.ve=0,e.salvados.length?F.fanfarria():F.toca("uy",.7),n("fin",0),await pt(4800,t);let r=e.gana();if(r)return r}}var db=i=>{let t=Va[i],e=2.35,n=Math.min(0,Math.max(160-160*e,80-t.x*e)),s=Math.min(0,Math.max(90-90*e,44-t.y*e));return{k:e,x:n,y:s,px:n+t.x*e,py:s+t.y*e}},pb=()=>'<div class="emar"><div class="emapa"></div></div><div class="epines"></div><div class="ecab"></div><div class="etxt"></div><div class="ehay"></div><div class="egen"></div>';function mb(){let i=m.F,t=i.X,e=St(".emapa");if(!t||!e)return;let n=i.et==="abre"?db(i.lug):null,s=l=>Bt(q(l)?.n||""),r=t.busca,a=i.et==="fin";e.style.transform=n?`translate(${n.x}rem,${n.y}rem) scale(${n.k})`:"",St(".epines").classList.toggle("va",!!n),ne(St(".epines"),n?"":Object.entries(Va).map(([l,c])=>{let h=t.abiertos.includes(l),f=a?t.salvados.filter(u=>t.en[u]===l):[],d=t.hallados.filter(u=>t.en[u]===l);return`<div class="${h?"ab":""} ${f.length?"sa":""}" style="left:${c.x}rem;top:${c.y}rem">${f.length||d.length&&i.et!=="lista"?`<p>${(f.length?f:d).map(u=>`<img src="${ln(q(u)?.p||"leon",f.length?"alegre":"triste")}" alt="">`).join("")}</p>`:""}<b>${h?gb:""}${c.n}</b></div>`}).join("")),ne(St(".ecab"),`<div class="ern">Ronda ${t.r}</div>${["busca","abre"].includes(i.et)?`<div class="eop">${Array.from({length:t.quedan+t.abiertos.length},(l,c)=>`<img class="${c<t.quedan?"":"no"}" src="h/1f50e.webp" alt="">`).join("")}</div>`:""}${m.lim?'<div id="reloj"></div>':""}`);let o="";i.et==="esconde"?o=`<h2>\xA1Esc\xF3ndanse!</h2><p>Escojan su lugar en el celular. Busca <b>${s(r)}</b></p>`:i.et==="busca"?o=`<h2>\xBFD\xF3nde buscas, ${s(r)}?</h2><p>${t.quedan===1?"Te queda 1 oportunidad":`Te quedan ${t.quedan} oportunidades`}</p>`:a&&(o=`<h2>${t.salvados.length?`\xA1Se ${t.salvados.length===1?"salv\xF3":"salvaron"} ${t.salvados.map(s).join(", ").replace(/, ([^,]*)$/," y $1")}!`:`\xA1${s(r)} encontr\xF3 a todos!`}</h2>`),ne(St(".etxt"),o),ne(St(".ehay"),i.et==="lista"?`<div class="ebu"><img src="${Wi(q(r))}" alt=""><h2>Busca ${s(r)}</h2></div>`:n?i.ve?`<div class="eha" style="left:${Math.min(125,Math.max(35,n.px))}rem;top:${n.py}rem">${i.h.map(l=>`<div><img src="${Wi(q(l),"t")}" alt=""><b>${s(l)}</b></div>`).join("")||""}</div><h2 class="${i.h.length?"bi":""}">${i.h.length?"\xA1Te encontr\xE9!":"No hay nadie"}</h2>`:`<h2 class="pre">\xBFHay alguien en ${Va[i.lug].en}?</h2>`:""),ne(St(".egen"),i.js.filter(l=>q(l)).map(l=>{let c=l===r||t.esc.includes(l),h=a?t.sumas[l]:0,f=l===r?"Busca":i.et==="esconde"?t.en[l]?"Listo":"":t.hallados.includes(l)?"Encontrado":"";return`<div class="${l===r?"bu":""} ${c?"":"mu"} ${t.hallados.includes(l)?"ha":""}"><img src="${ln(q(l).p,t.hallados.includes(l)?"triste":h?"alegre":"neutral")}" alt=""><b>${s(l)}</b><strong>${i.pts[l]}</strong>${h?`<u>+${h}</u>`:""}${f?`<em>${f}</em>`:""}</div>`}).join(""))}var gb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="5" fill="none"/></svg>',Fu=[["panda","Panda"],["buho","B\xFAho"],["mono","Mono"],["conejo","Conejo"],["rana","Rana"]],_i=i=>`h/${i}.webp`,He=i=>m.F.bots?.[i]||{n:q(i)?.n||"",im:ln(q(i)?.p||"leon","neutral")},xs=()=>m.F.C.humanos().filter(i=>!Be(i));function _b(i){let t=i.C,e={mo:"casa",js:i.js,pts:{},meta:0,bots:i.bots,et:i.et};if(!t)return e;let n={},s=!["pide","turno","revela"].includes(i.et);for(let r of t.gente){let a=t.esImp(r),o=t.mision,l=t.imps.length>1;n[r]={rol:a?1:0,dos:l?1:0,otro:a&&t.conocen?t.imps.filter(c=>c!==r):null,mis:o?.i===r?[o.t,o.x]:null,bl:s?t.blancos(r):[],se:a?t.semillas:0,ol:t.olio[r]||null,q:t.quedan[r],bu:a&&!t.conocen&&l?t.busco[r]||0:null,chat:a&&t.conocen&&l?t.chat.slice(-14):null}}return{...e,r:t.r,vida:t.vida,viv:t.vivos,at:t.at||[],pide:t.pide,k:i.k,tu:i.tu,in:i.in,ini:i.ini?1:0,res:i.res??null,sale:t.sale||{},sal:Object.keys(t.salta||{}),chicos:t.chicos?1:0,qui:Object.keys(t.quiere||{}),vot:Object.keys(t.voto||{}),pr:n,fin:i.et==="final"?{g:t.fin,imps:t.imps}:null}}function vb(i,t){let e=m.F,n=e.C;if(!n.gente.includes(i))return;let s=n.vivos.includes(i);if(t.q==="chat"){let r=String(t.t||"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,70);r&&n.esImp(i)&&n.conocen&&n.imps.length>1&&(n.chat.push({i,t:r}),n.chat.length>60&&n.chat.shift(),Sn());return}!s||t.r!==n.r||(t.q==="ini"&&e.et==="turno"&&e.tu===i&&t.k===e.k?e.ini||(e.ini=1,F.listo(),ft()):t.q==="res"&&e.et==="turno"&&e.tu===i&&t.k===e.k&&e.dado===null?e.dado=!!t.ok:t.q==="salta"&&e.et==="habla"?(n.salta[i]=1,F.boton(),ft()):t.q==="sino"&&e.et==="quieren"&&n.quiere[i]===void 0?(n.quiere[i]=t.x?1:0,F.boton(),ft()):t.q==="voto"&&e.et==="vota"?n.vota(i,t.x)&&(F.boton(),ft()):t.q==="oler"?n.oler(i)&&Sn():t.q==="sem"&&!["pide","turno","revela"].includes(e.et)?n.siembra(i,t.x)&&Sn():t.q==="busca"&&(n.busca(i,t.x),Sn()))}var xb=()=>Promise.all([rf(),...Object.values(Gi).map(i=>Hn(_i(i.ico))),...["asco","susto"].map(i=>Hn(_i("h-"+i))),Hn("h/cuarto.webp"),Hn(_i("2764")),Hn(_i("1f494"))]);async function jm(i,t){for(;;){delete m.jug[be];let e=i.slice(0,Ba),n=e.length<4?5-e.length:0,s=Object.fromEntries(Kn(Fu).slice(0,n).map(([c,h])=>["b-"+c,{n:h,im:`p/${c}-m.webp`}])),r=m.F={modo:"casa",js:e,pts:{},meta:0,bots:s,et:"",msg:{},mal:{},tq:{},cara:"feliz"};m.listos={},m.g=null,m.f="intro",m.lim=Lt()+3e4*ue,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,F.musica("casa"),F.gente(0),F.zas(),ft(),await Zt(()=>e.every(c=>m.listos[c]||!Ge(q(c))||q(c).fuera),3e4,t),await Promise.race([xb(),pt(9e3,t)]),await pt(300,t);let a=r.C=new lf(e,Object.keys(s));window.JGC=a,m.f="casa",r.et="papel",m.lim=Lt()+9e3*ue,r.lt=9,ft(),F.tono([[262,.3,0],[311,.3,.3],[370,.6,.6]],"triangle",.2),await pt(9e3,t);let o=()=>{for(let c of a.humanos())Be(c)&&a.saca(c);return a.fin||!xs().length},l=(c,h)=>{r.et=c,r.lt=h,m.lim=h?Lt()+h*1e3*ue:0,ft()};for(;!a.fin&&!o();){a.nueva(),Object.assign(r,{jui:null,nota:null,huele:null,v0:null,tu:null,k:null,res:null,cara:a.pide==="dormir"?"neutral":"triste"}),F.zas(),l("pide",0),await pt(3600,t);for(let[d,u]of a.at.entries()){for(let g=0;g<2&&!o();g++){if(!a.vivos.includes(u)){a.sale[u]="bien";break}let v=!a.gente.includes(u);Object.assign(r,{tu:u,in:g,ini:0,res:null,dado:null,buf:[],k:`${a.r}.${d}.${g}`}),F.zas(),l("turno",0),await pt(700,t),v?await Mb(r,a,u,t):(await Zt(()=>r.ini||Be(u),9e3,t),r.ini||(r.ini=1,ft()),await Zt(()=>r.dado!==null||Be(u),36e3,t),await pt(250,t));let _=yb(u)?!0:!!r.dado,p=r.buf.at(-1);p&&r.buf.push([Lt(),{...p[1],fin:_}]),r.res=_?1:0,r.v=1;let w=a.intento(u,_);if(_?F.bien():F.mal(),ft(),await pt(1900,t),!w)break}if(a.fin)break}if(a.fin||o())break;let c=a.resuelve();if(r.tu=null,r.k=null,r.cara=a.dano?"triste":"feliz",a.dano?F.latido():F.bien(),r.nota=a.dano?`Perdieron el juego. El h\xE1mster pierde ${a.dano===1?"un coraz\xF3n":a.dano+" corazones"}`:"\xA1Ganaron el juego!",a.cumplio&&(r.nota+=". Alguien cumpli\xF3 una misi\xF3n secreta"),l("revela",0),await pt(a.cumplio?3600:2700,t),a.fin||(r.nota=null,l("quieren",12),await Zt(()=>xs().every(d=>a.quiere[d]!==void 0)||o(),12e3,t),a.fin))break;await pt(400,t);let h=xs();if(r.dis=a.discuten(h),r.dis){if(a.daMision(h),l("habla",60),F.toca("silbato",.3),await Zt(()=>{let g=xs();return g.filter(v=>a.salta[v]).length>g.length/2||o()},6e4,t),a.fin||(F.zas(),l("vota",35),await Zt(()=>xs().every(g=>a.voto[g]!==void 0)||o(),35e3,t),a.fin))break;await pt(500,t);let d=xs(),u=a.juicio(d);r.votos=d.map(g=>[g,a.voto[g]??null]),r.jui=u.map(g=>({...g,v:0})),l("juicio",0),await pt(2400,t);for(let g of r.jui)g.v=1,r.cara=g.imp?"feliz":"triste",g.imp?(F.fanfarria(),F.toca("gol",.6)):(F.mal(),F.latido()),ft(),await pt(3e3,t);if(r.jui.listo=1,r.nota=[!u.length&&"No acusaron a nadie",a.cumplio&&"Alguien cumpli\xF3 una misi\xF3n secreta"].filter(Boolean).join(". ")||null,a.cumplio&&F.bien(),ft(),r.nota&&await pt(2400,t),r.nota=null,a.fin)break}else l("sigue",0),await pt(1500,t);let f=a.cierra();f&&(r.huele=f,r.cara="asco",F.apesta(),l("huele",0),await pt(4200,t))}if(!xs().length&&!a.fin)return m.R?null:De();if(a.fin||="cui",r.cara=a.fin==="cui"?"feliz":"triste",r.et="final",r.nota=null,m.f="final",m.lim=0,a.fin==="cui"?(F.fanfarria(),F.toca("gol",.7)):(F.mal(),F.toca("uy",.8)),F.musica("menu"),ft(),await pt(1500,t),m.R)return await pt(7e3,t),a.gente.filter(c=>a.esImp(c)===(a.fin==="imp"));if(pe=null,await Zt(()=>pe,6e8,t),F.boton(),pe!=="rev"||(i=Ye().filter(c=>Ge(q(c))),i.length<2))return De()}}var yb=i=>m.F.C.gente.includes(i)&&Be(i);async function Mb(i,t,e,n){await pt(1300,n);let s=new ef(t.pide,(t.r-1)/(Ic-1)),r=new nf(s,t.quiereBot(e));i.ini=1,ft();let a=Lt();await Zt(()=>{let o=Lt(),l=Math.min(1,(o-a)/1e3/ue);for(a=o;l>0;l-=.016)r.paso(Math.min(.016,l)),s.paso(Math.min(.016,l));return i.buf=[[o,structuredClone(s.s)]],s.s.fin!==null},4e4,n),i.dado=s.s.fin===!0}function Ym(i){requestAnimationFrame(Ym);let t=m.F;if(m.f!=="casa"||t?.et!=="turno")return;let e=St("#lreto");if(!e)return;let n=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));n&&e.width!==n&&(e.width=n,e.height=Math.round(n*1.1));let s=t.buf;if(!s?.length)return;let r=Lt()-130,a=s.length-1;for(;a>0&&s[a][0]>r;)a--;let o=s[a],l=s[a+1];af(e.getContext("2d"),t.C.pide,l?sf(o[1],l[1],Math.max(0,Math.min(1,(r-o[0])/(l[0]-o[0]||1)))):o[1],i/1e3)}requestAnimationFrame(Ym);function bb(){let i=m.F,t=i.C,e='<div class="cuarto"></div>';return t?i.et==="final"?`${e}${Sb(i,t)}`:`${e}<div class="hmo"></div><div class="hcab"><div class="hro"></div><div class="hvi"></div></div><div class="hpide"></div><div class="htur"></div><canvas id="lreto" width="600" height="660"></canvas><div class="htxt"></div><div class="hgen"></div>`:e}var Jm=i=>{let t=He(i);return`<img src="${t.im}" alt=""><b>${Bt(t.n)}</b>`};function Sb(i,t){let e=t.hist.map(n=>`<li><em>${n.r}</em><img src="${_i(Gi[n.p].ico)}" alt="">${n.q.map(s=>`<span class="${s.m?"ma":""}">${Bt(He(s.i).n)}</span>`).join("")}${n.a?.length?n.a.map(s=>`<small class="${s.imp?"si":""}">Acusaron a ${Bt(He(s.x).n)}</small>`).join(""):""}${n.s?`<small>${Bt(He(n.s).n)} apest\xF3</small>`:""}</li>`).join("");return`<div class="hmo fin"><img src="${_i("h-"+(t.fin==="cui"?"feliz":"triste"))}" alt=""></div><h2 class="ganador hfin">${t.fin==="cui"?"\xA1Salvaron al h\xE1mster!":"El h\xE1mster se escap\xF3"}</h2><div class="hera"><span>${t.imps.length>1?"Los impostores eran":"El impostor era"}</span>${t.imps.map(n=>`<div>${Jm(n)}</div>`).join("")}</div><ol class="hhis">${e}</ol>${m.R?"":`<div class="bts">${fn("fin","Revancha","oro","rev")}${fn("fin","Men\xFA","","menu")}</div>`}`}function wb(){let i=m.F,t=i.C,e=St(".hmo");if(!t||!e||i.et==="final")return;let n=t.vida,s=i.et==="turno";document.body.classList.toggle("enreto",s),ne(e,`<img class="c-${i.cara}" src="${_i("h-"+i.cara)}" alt="">`),ne(St(".hro"),i.et==="papel"?"":`Ronda ${t.r} <small>de ${Ic}</small>`),ne(St(".hvi"),Array.from({length:of},(c,h)=>`<img class="${h<n?"":"no"}" src="${_i(h<n?"2764":"1f494")}" alt="">`).join("")),ne(St(".hpide"),i.et==="pide"?`<img src="${_i(Gi[t.pide].ico)}" alt=""><b>${Gi[t.pide].t}</b>`:""),ne(St(".htur"),s?`<h2>Turno de ${Bt(He(i.tu).n)}</h2><p>${Gi[t.pide].n}</p>${i.res===null&&i.in?'<p class="ult">\xDAltimo intento</p>':""}`:"");let r=c=>c.map(h=>`<b>${Bt(He(h).n)}</b>`).join(", ").replace(/, ([^,]*)$/," y $1"),a="",o=i.jui?.filter(c=>c.v).at(-1);i.et==="papel"?a="<h2>Mira tu celular en secreto</h2><p>Ah\xED dice si eres cuidador o impostor</p>":i.et==="pide"?a=`<h2>${Gi[t.pide].n}</h2><p>Van uno por uno: ${r(t.at)}</p>`:s?a=i.res===null?i.ini?"":`<p>${t.gente.includes(i.tu)?"Toca Empezar en tu celular":"Se prepara"}</p>`:`<h2 class="${i.res?"bi":"ma"}">${i.res?"\xA1Lo logr\xF3!":i.in?"Fall\xF3 otra vez":"Fall\xF3. Le queda un intento"}</h2>`:i.et==="revela"?a=`<h2 class="${t.dano?"ma":"bi"}">${i.nota||""}</h2>`:i.et==="quieren"?a=`<h2>\xBFQuieren discutir?</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}`:"Voten s\xED o no en su celular"}</p>`:i.et==="habla"?a=`<h2>\xA1Discutan!</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}. `:""}Para votar ya, toquen Saltar</p>`:i.et==="vota"?a=`<h2>\xA1Voten!</h2><p>${t.chicos?"Pueden acusar a alguien o a nadie":"\xBFQui\xE9n es el impostor?"}</p>`:i.et==="juicio"?a=i.nota?`<h2>${i.nota}</h2>`:o?`<h2 class="${o.imp?"bi":"ma"}">${Bt(He(o.x).n)} ${o.imp?"era impostor":"es inocente"}</h2>${o.imp?"":"<p>El h\xE1mster pierde un coraz\xF3n</p>"}`:i.jui?.length?`<h2>${t.chicos?i.jui.map(c=>`${Bt(He(c.de).n)} acusa a ${Bt(He(c.x).n)}`).join("<br>"):`Acusan a ${Bt(He(i.jui[0].x).n)}`}</h2>`:"<h2>A ver los votos</h2>":i.et==="sigue"?a="<h2>No quieren discutir</h2>":i.et==="huele"&&(a=`<h2 class="ma">\xA1${Bt(He(i.huele).n)} apesta!</h2><p>Ten\xEDa una semilla podrida en la mochila. Queda fuera</p>`),ne(St(".htxt"),a+(m.lim?'<div id="reloj"></div>':""));let l=Object.fromEntries(i.et==="juicio"&&i.votos||[]);ne(St(".hgen"),t.todos.map(c=>{let h=t.vivos.includes(c),f=t.descubiertos.includes(c),d=h&&["pide","turno","revela","quieren","habla","vota"].includes(i.et)&&t.at?.includes(c),u=d&&i.et!=="pide"&&t.sale[c],g=h&&t.gente.includes(c)&&(i.et==="habla"&&t.salta[c]||i.et==="quieren"&&t.quiere[c]!==void 0||i.et==="vota"&&t.voto[c]!==void 0),v=l[c],_=i.et==="juicio"?i.votos.filter(p=>p[1]===c).length:0;return`<div class="${h?"":"mu"} ${d?"at":""} ${s&&i.tu===c?"tu":""} ${u==="mal"?"fa":""} ${_?"co":""} ${i.huele===c?"ap":""}">${Jm(c)}${f?'<em class="im">Impostor</em>':h?g?`<em class="li">${i.et==="habla"?"Saltar":"Listo"}</em>`:u?`<em class="${u==="mal"?"im":"li"}">${u==="mal"?"Fall\xF3":"Lo logr\xF3"}</em>`:"":"<em>Fuera</em>"}${_?`<strong>${_}</strong>`:""}${v!=null&&!t.chicos?`<small>${v==="nadie"?"Nadie":`Vot\xF3: ${Bt(He(v).n)}`}</small>`:""}</div>`}).join(""))}async function Eb(i,t,e){let n=[t,...(i.rank||ki(i)).filter(a=>a!==t)].filter(a=>q(a));i.orden=n,m.g=t,m.f="podio",m.lim=0,Bu();let s=q(t),r=n.slice(0,3);tt.letrero(`${fe(s.c).n} gana`),tt.vitrina(r.map(q),0),[[-1.1,5.4],[-4,4.2],[1.7,4.2]].forEach(([a,o],l)=>tt.actores[l]?.g.position.set(a,0,o)),tt.actores.forEach((a,o)=>{a.g.rotation.y=0,o&&(a.clip("idle"),a.cara("neutral"))}),tt.camara([-.8,1.7,13.6],[0,1.9,4.5],0,36),tt.camara([.6,2.1,12.8],[0,1.9,4.5],7,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...fe(s.c).c,"#ffc928","#ffffff"]),F.fanfarria(),F.toca("gol",.6),F.musica("menu"),ft(),await pt(1200,e)}var Tm=i=>`<div class="puntos p${i.js.length}">${i.js.map((t,e)=>{let n=q(t),s=i.modo==="garra"?Rc[e][1]:fe(n.c).c[0];return`<div class="pt ${Ge(n)&&!n.fuera?"":"off"} ${i.gan?.i===t?"gana":""} ${i.mal[t]&&i.et==="juega"?"mal":""}" style="--c:${s}"><img src="${ln(n.p,i.gan?.i===t?"alegre":"neutral")}" alt=""><b>${Bt(n.n)}</b><div>${Array.from({length:i.meta},(r,a)=>`<i class="${a<i.pts[t]?"g":""}">${i.pre?.[t][a]?`<img src="p/${i.pre[t][a]}-m.webp" alt="">`:""}</i>`).join("")}</div></div>`}).join("")}</div>`,Tb={garra:["Desliza el dedo para mover tu garra y toca Bajar.","Agarra solo peluches con el borde de tu color. Si no quedas bien al centro, se caen.","Gana el primero con 3."],pista:["Aqu\xED sale una pista. En tu celular salen 12 animales.","Toca uno que cumpla la pista antes que los dem\xE1s. Si fallas, esperas 2 segundos.","Gana el primero con 5."],campana:["En tu turno tiras una carta. Tapa la que ten\xEDas antes.","Si en la mesa se ven exactamente 5 de una fruta, toca la campana. El primero se lleva todo.","Si tocas y no hab\xEDa 5, das una carta a cada quien. Sin cartas quedas fuera."],galleta:["Todos duermen y el ladr\xF3n le roba las galletas a uno. Ese ya no juega.","La abuelita puede salvar a alguien. Nadie sabe qui\xE9n es qui\xE9n.","En la ma\xF1ana platican y el detective decide qui\xE9n es el ladr\xF3n."],dibuja:["A uno le sale una palabra secreta y tiene 15 segundos para dibujarla.","Los dem\xE1s escriben qu\xE9 es en su celular. El primero que le atina gana 1 punto.","El que dibuj\xF3 tambi\xE9n gana 1. Gana quien llegue a 6."],esquiva:["Pasa una persona a la vez frente a la c\xE1mara de la laptop.","Salen cosas en la pantalla. Tienes 3 segundos para que no toquen tu cuerpo.","Cada vez es m\xE1s dif\xEDcil. Tienes 3 vidas."],globo:["Tienen 1 minuto. El equipo que haga m\xE1s globos gana.","Uno infla tocando muy r\xE1pido y el otro amarra. Luego cambian.","Am\xE1rrenlo cuando pase la rayita. Si se pasan, \xA1truena!"],escon:["Uno busca y los dem\xE1s escogen d\xF3nde esconderse en su celular.","El que busca tiene pocas oportunidades y gana 1 punto por cada encontrado.","Si no te encuentran ganas 2 puntos. Gana quien llegue a 10."],casa:["Cuiden al h\xE1mster con un juego distinto en cada ronda. Van uno por uno.","Cada quien puede fallar una vez. Si falla dos, se pierde un coraz\xF3n.","El impostor falla a prop\xF3sito. \xA1Desc\xFAbranlo!"]};function Ab(){let i=m.F;if(m.f==="intro")return`<h2 class="ganador intro">${BM[i.modo]}</h2><ol class="pasos">${Tb[i.modo].map(t=>`<li>${t}</li>`).join("")}</ol><div class="listos">${i.js.map((t,e)=>`<div class="${m.listos[t]?"si":""}" style="--c:${i.modo==="garra"?Rc[e][1]:fe(q(t).c).c[0]}"><img src="${ln(q(t).p,m.listos[t]?"alegre":"neutral")}" alt=""><b>${Bt(q(t).n)}</b><span>${m.listos[t]?"Listo":"Toca Listo"}</span></div>`).join("")}</div>`;if(i.modo==="galleta"&&(m.f==="galleta"||m.f==="final"))return jM();if(m.f==="casa"||m.f==="final")return bb();if(m.f==="dibuja")return KM();if(m.f==="esquiva")return sb();if(m.f==="globo")return cb();if(m.f==="escon")return pb();if(m.f==="campana")return WM(i);if(m.f==="garra")return Tm(i)+(m.lim?"":'<p class="reglas des">Empate. El siguiente peluche gana</p>');if(m.f==="pista"){let t=i.gan;return`${Tm(i)}${i.et==="lista"?`<div class="ronda1">Ronda ${i.n}</div>`:i.et==="juega"?`<div id="reloj"></div><div class="pista"><span>${Bt(i.txt)}</span></div><p class="reglas">Toca el animal en tu celular</p>`:`<div class="pista arriba"><span>${Bt(i.txt)}</span></div><div class="retrato"><img src="p/${t?t.a:i.si[0]}.webp" alt=""></div><div class="hallado"><b>${Cc[t?t.a:i.si[0]]}</b><span>${t?`Punto para ${Bt(q(t.i).n)}`:"Se acab\xF3 el tiempo"}</span></div>`}`}return`<h2 class="ganador" style="--c:${fe(q(m.g).c).c[0]}">${i.eqg?.length>1?`\xA1Ganan ${i.eqg.map(t=>Bt(He(t).n)).join(" y ")}!`:`\xA1Gana ${Bt(q(m.g).n)}!`}</h2><ol class="lugares">${i.orden.filter(t=>q(t)).map(t=>`<li><b>${Bt(q(t).n)}</b><span>${i.pts[t]}</span></li>`).join("")}</ol>${m.R?"":`<div class="bts">${fn("fin","Revancha","oro","rev")}${fn("fin","Men\xFA","","menu")}</div>`}`}function Fi(i,t=""){let e=St("#gran");e.className=t,e.innerHTML=i?`<span>${i}</span>`:""}var Cb=(i,t="")=>`<div class="ficha ${Ge(i)?"":"off"} ${t}" style="--c:${fe(i.c).c[0]};--d:${fe(i.c).c[1]}"><img src="${Wi(i)}" alt=""><b>${Bt(i.n)}</b>${Mr(i.c)}${Ge(i)?"":"<small>Sin conexi\xF3n</small>"}</div>`,Ru=i=>`<div class="qr ${i?"chica":""}"><div class="qrc">${m.qr||""}</div><div>${i?"Escanea para entrar":`<strong>Escanea para entrar</strong><span>o abre ${Bt(Lu.replace(/^https?:\/\//,"").replace(/\/$/,""))}<br>con el c\xF3digo <em>${m.cod}</em></span>`}</div></div>`;function Rb(i){let t=e=>{let n=q(i[e]),s=Math.max(i.tiros,i.r[e].length+(Lr(i)?1:0)),r=Math.max(0,Math.max(i.r.a.length,i.r.b.length)-i.tiros+(Lr(i)?1:0)),a=[];for(let o=r;o<r+i.tiros;o++){let l=i.r[e][o];a.push(`<i class="${l===!0?"g":l===!1?"x":o===i.r[e].length&&i.turno===e&&m.f==="turno"?"ya":""}">${l===!0?Sr.gol:l===!1?Sr.no:""}</i>`)}return`<div class="eq ${e}" style="--c:${fe(n.c).c[0]}">${Mr(n.c)}<div><b>${Bt(n.n)}</b><div class="tiros">${a.join("")}</div></div><strong>${bi(i,e)}</strong></div>`};return`<div class="marca">${t("a")}${t("b")}</div>`}function Ib(i){let t=i.rondas[0].length,e=Qa(i),n=(s,r,a,o)=>{let l=s&&q(s);return`<div class="lj ${r.g&&r.g!==s?"pierde":""} ${r.g&&r.g===s?"gana":""}" ${l?`style="--c:${fe(l.c).c[0]}"`:""}>${l?`<img src="${Wi(l)}" alt=""><b>${Bt(l.n)}</b>${Mr(l.c)}`:a===0&&!s?'<b class="vac">Pase directo</b>':'<b class="vac">Por definir</b>'}</div>`};return`<div class="llave n${t}">${i.rondas.map((s,r)=>`<div class="ronda"><h3>${ih(i,r)}</h3><div class="duelos">${s.map((a,o)=>`<div class="duelo ${e&&e.r===r&&e.k===o?"ya":""}">${n(a.a,a,r,o)}${n(a.b,a,r,o)}</div>`).join("")}</div></div>`).join("")}</div>`}var fn=(i,t,e="",n="")=>`<button data-a="${i}" data-v="${n}" class="bt ${e}">${t}</button>`;function La(){if(!Da)return;document.body.dataset.f=m.f;let i=Ye(),t=m.m,e="";if(m.f==="sala"){let n=q(ys()),s=i.filter(r=>Ge(q(r))).length>=3;e=`<h1 class="logo">Jueguitos</h1><button data-a="jugar" data-v="torneo" class="lado iz ${s?"":"no"}">${Sr.copa}<span>Torneo de penales</span><small>${s?`${i.length} jugadores`:"Desde 3 jugadores"}</small></button><button data-a="abre" data-v="1" class="carta penales gran ${i.length?"":"no"}"><img class="g1" src="g/aqua.webp" alt=""><img class="g2" src="p/buho-m.webp" alt=""><img class="g3" src="p/panda-m.webp" alt=""><img class="g4" src="p/campana.webp" alt=""><img src="i/portada.webp" alt=""><span>Juegos</span></button><button data-a="jugar" data-v="rey" class="lado de ${i.length>1?"":"no"}"><img src="h/1f451.webp" alt=""><span>Rey de los Jueguitos</span><small>${i.length>1?"Torneo de juegos":"Desde 2 jugadores"}</small></button><p class="aviso">${n?`<b>${Bt(n.n)}</b> elige el juego en su celular`:"Esperando al primer jugador"}</p><div class="base">${Ru()}<div class="fichas">${Array.from({length:Ba},(r,a)=>i[a]?Cb(q(i[a]),i[a]===ys()?"jefe":""):'<div class="ficha vacia"></div>').join("")}</div></div>`,m.mj&&(e+=`<div class="mju"><h2>Juegos</h2><button data-a="abre" data-v="0" class="bt mre">Regresar</button><div class="cua">${ka.map((r,a)=>`<button data-a="jugar" data-v="${r.id}" class="${i.length>=r.min?"":"no"}" style="background:${r.c};animation-delay:${a*.03}s"><img src="${r.im}" alt=""><span>${r.n}</span></button>`).join("")}</div></div>`)}else if(m.F&&["intro","garra","pista","campana","casa","escon","globo","esquiva","dibuja","galleta","final","podio"].includes(m.f))e=Ab();else if(m.R&&["cuantos","sorteo","tabla","rey"].includes(m.f))e=eb();else if(m.f==="llave"){let n=m.prox;e=`<h2 class="tit">${m.nr}</h2><p class="sub">Siguen <b>${Bt(q(n.a).n)}</b> y <b>${Bt(q(n.b).n)}</b></p>${Ib(m.T)}${Ru(1)}`}else if(m.f==="versus"){let n=(s,r)=>`<div class="vs ${r}" style="--c:${fe(q(s).c).c[0]}"><b>${Bt(q(s).n)}</b><span>${Mr(q(s).c)}${fe(q(s).c).n}</span><em class="${m.listos[r]?"si":""}">${m.listos[r]?"Listo":"Toca Listo en tu celular"}</em></div>`;e=`${m.T?`<h2 class="tit chico">${m.nr}</h2>`:""}${n(t.a,"a")}<div class="contra">VS</div>${n(t.b,"b")}<p class="reglas">Uno elige d\xF3nde tira y el otro d\xF3nde se lanza. Si eligen el mismo lugar, es atajada.</p>`}else if(["turno","tiro","res"].includes(m.f)){let n=t.turno,s=m.f==="res"?m.u.t:t[n],r=m.f==="res"?m.u.d:t[bc(n)],a=Sc(s),o=bc(a),l=Object.values(m.pron),c=l.filter(Boolean).length;e=Rb(t),m.f==="turno"&&(e+=`<div id="reloj"></div><div class="papeles"><div class="tira ${m.sel[a]?"si":""}"><small>Tira</small><b>${Bt(q(s).n)}</b><span>${m.sel[a]?"Listo":"Eligiendo"}</span></div><div class="ataja ${m.sel[o]?"si":""}"><small>Ataja</small><b>${Bt(q(r).n)}</b><span>${m.sel[o]?"Listo":"Eligiendo"}</span></div></div>${l.length?`<p class="pron">El p\xFAblico: <b>${c}</b> ${c===1?"dice":"dicen"} gol, <b>${l.length-c}</b> ${l.length-c===1?"dice":"dicen"} atajada</p>`:""}`)}else if(m.f==="fin"){let n=q(m.g),s=q(t.a===m.g?t.b:t.a),r=Sc(m.g);e=`<h2 class="ganador" style="--c:${fe(n.c).c[0]}">\xA1Gana ${Bt(n.n)}!</h2><div class="res">${m.wo?`${Bt(s.n)} se fue`:`${bi(t,r)} a ${bi(t,bc(r))}`}</div>${m.T?'<p class="reglas">Pasa a la siguiente ronda</p>':`<div class="bts">${fn("fin","Revancha","oro","rev")}${m.haySig?fn("fin",`Sigue ${Bt(q(m.cola.find(a=>a!==s.id))?.n||"la reta")}`,"rosa","sig"):""}${fn("fin","Men\xFA","","menu")}</div>${Ru(1)}`}`}else if(m.f==="campeon"){let n=q(m.g);e=`<h2 class="ganador camp" style="--c:${fe(n.c).c[0]}">${Bt(n.n)}<small>Campe\xF3n del torneo</small></h2><div class="bts">${fn("fin","Otro torneo","oro","rev")}${fn("fin","Men\xFA","","menu")}</div>`}ne(St("#ui"),e),m.f==="campana"&&qM(),m.f==="casa"&&wb(),m.f==="escon"&&mb(),m.f==="globo"&&hb(),m.f==="esquiva"&&rb(),m.f==="dibuja"&&QM(),m.F?.modo==="galleta"&&m.f!=="intro"&&YM(),ne(St("#panel"),gi?ff(m.cfg,{terminar:m.f!=="sala"}):""),St("#panel").hidden=!gi,St("#red").hidden=Rm}var Iu=-1;function Pb(){let i=St(".crono");if(i&&m.F?.fin){let s=Math.max(0,Math.ceil((m.F.fin-Lt())/1e3));ne(i,`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`)}let t=St("#reloj");if(!t||m.f!=="turno"&&m.f!=="pista"&&m.f!=="casa"&&m.f!=="escon"&&m.f!=="globo"&&m.f!=="dibuja"&&m.f!=="galleta"){Iu=-1;return}let e=Math.max(0,m.lim-Lt())/1e3/ue,n=Math.ceil(e);n!==Iu&&(Iu=n,t.innerHTML=`<b>${n}</b>`,t.className=n<=3?"urge":"",n<=3&&n>0&&F.tic(n===1)),t.style.setProperty("--q",e/(m.f==="pista"?12:m.f==="casa"||m.f==="escon"||m.f==="globo"||m.f==="dibuja"||m.f==="galleta"?m.F.lt:m.cfg.seg))}async function TT(){document.body.className="tele",document.body.innerHTML=`<canvas id="c"></canvas><canvas id="c2"></canvas><div id="velo"></div><main id="ui"></main><div id="burbujas"></div><div id="gran"></div><button id="eng" data-a="ajustes" aria-label="Ajustes">${Sr.engrane}</button><div id="red" hidden>Conectando con los celulares\u2026</div><div id="panel" hidden></div><div id="ini"><h1 class="logo">Jueguitos</h1><button class="bt oro" data-a="empezar" disabled>Cargando <span id="pc">0</span> %</button><p>Con sonido y en pantalla completa</p></div>`;let i=()=>document.documentElement.style.fontSize=Math.min(innerWidth/160,innerHeight/90)+"px";addEventListener("resize",i),i();let t=wM("jgt");if(t?.cod){Object.assign(m,{cod:t.cod,jug:t.jug,orden:t.orden,cfg:{...Pc,...t.cfg},instr:t.instr}),delete m.jug[be];for(let c of m.orden)q(c)?.fuera&&delete m.jug[c];m.orden=m.orden.filter(c=>q(c))}else m.cod=cf();Lu=location.origin+location.pathname.replace(/index\.html$/,"");let e=location.search;m.qr=await Cm.default.toString(Lu+(/local/.test(e)?e:"")+"#"+m.cod,{type:"svg",margin:1,errorCorrectionLevel:"M",color:{dark:"#12063aff",light:"#ffffffff"}}),document.addEventListener("click",c=>{let h=c.target.closest("[data-a]");if(!h||h.disabled)return;let f=h.dataset.a,d=h.dataset.v;if(f==="empezar")return Am();if(f==="ajustes"&&(gi=!gi),f==="cerrar"&&(gi=!1),f==="cfg")return Pm(h.dataset.k,df(h.dataset.k,d));if(f==="jugar")return Dm(d);if((f==="fin"||f==="seguir")&&(pe=d||f),f==="cuantos"&&km(+d),f==="abre"&&m.f==="sala")return m.mj=+d,F.boton(),ft();if(f==="quien"&&m.f==="esquiva"&&m.F.et==="quien"&&(m.F.quien=d),f==="menu")return De();F.boton(),La()}),addEventListener("keydown",c=>{c.key==="Escape"&&gi&&(gi=!1,La()),c.key==="Enter"&&!Da&&Am()});let n;addEventListener("mousemove",()=>{document.body.classList.remove("quieto"),clearTimeout(n),n=setTimeout(()=>document.body.classList.add("quieto"),3e3)}),Pu=await hf(m.cod,"tele",AM,c=>{Rm=c,Sn(),La()}),window.JGT={S:m,get E(){return tt},red:Pu,son:F},setInterval(()=>{Lt()-Im>1400&&Sn()},300),setInterval(Pb,60);let s="";setInterval(()=>{let c=Ye().map(h=>Ge(q(h))).join();if(c!==s&&(s=c,ft()),m.f==="sala")for(let h of Ye())Lt()-q(h).visto>9e4&&Du(h)},1e3);try{await Promise.all([document.fonts.load("40px Anton"),document.fonts.load('italic 700 20px "Barlow Condensed"')]),await dm("elenco.pak",c=>{let h=St("#pc");h&&(h.textContent=Math.round(c*95))}),tt=new uc(St("#c"),m.cfg.cal==="auto"?"alta":m.cfg.cal)}catch(c){console.error(c),St("#ini").innerHTML='<h1 class="logo">Jueguitos</h1><p>No se pudo abrir el estadio. Actualiza Chrome o prueba en otra computadora.</p>';return}tt.camara([0,4.2,15],[0,4.4,0],0,46),tt.b.visible=!1,tt.correr();let r=St("#ini button");r.disabled=!1,r.textContent="Empezar",r.focus();let a=0,o=null,l=!1;setInterval(()=>{let c=tt.mediaFps();if(!(m.cfg.cal!=="auto"||document.hidden||!Da||l)){if(o){if(o.salta-- >0)return;c<o.f*1.15&&o.f>24&&(tt.calidad(o.q),l=!0),o=null,a=0;return}c<36?++a>=2&&tt.q!=="baja"&&(o={f:c,q:tt.q,salta:1},tt.calidad(tt.q==="alta"?"media":"baja")):a=0}},2500)}function Am(){Da||!tt||(Da=!0,F.vol(m.cfg.mus/10,m.cfg.efe/10),F.abrir(),F.boton(),/local|ventana/.test(location.search)||document.documentElement.requestFullscreen?.().catch(()=>{}),mf(),St("#ini").remove(),Lm(),wc(0).then(()=>wc(1)))}export{TT as tele};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
