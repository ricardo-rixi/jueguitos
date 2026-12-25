import{A as Zu,B as Ku,C as Qu,D as tf,E as ef,G as Ac,H as nf,I as sf,J as rf,L as af,M as Cc,N as of,O as lf,P as cf,Q as Bt,R as Rt,S as ae,T as Wi,U as dn,V as hf,W as uf,X as br,a as pe,b as Jm,c as Ec,d as Ba,e as ue,f as yr,g as Vu,h as Hu,j as wc,k as Gu,l as Wu,m as Tc,n as qu,q as $u,s as Xu,t as ju,u as Fa,v as Yu,w as Mr,x as Oa,y as Ju,z as Gi}from"./chunk-VS4IN2VH.js";var df=pe((Mb,ff)=>{ff.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var _i=pe(qi=>{var Rc,Zm=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];qi.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};qi.getSymbolTotalCodewords=function(t){return Zm[t]};qi.getBCHDigit=function(i){let t=0;for(;i!==0;)t++,i>>>=1;return t};qi.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');Rc=t};qi.isKanjiModeEnabled=function(){return typeof Rc<"u"};qi.toSJIS=function(t){return Rc(t)}});var za=pe(wn=>{wn.L={bit:1};wn.M={bit:0};wn.Q={bit:3};wn.H={bit:2};function Km(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return wn.L;case"m":case"medium":return wn.M;case"q":case"quartile":return wn.Q;case"h":case"high":return wn.H;default:throw new Error("Unknown EC Level: "+i)}}wn.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};wn.from=function(t,e){if(wn.isValid(t))return t;try{return Km(t)}catch{return e}}});var gf=pe((Eb,mf)=>{function pf(){this.buffer=[],this.length=0}pf.prototype={get:function(i){let t=Math.floor(i/8);return(this.buffer[t]>>>7-i%8&1)===1},put:function(i,t){for(let e=0;e<t;e++)this.putBit((i>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(i){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),i&&(this.buffer[t]|=128>>>this.length%8),this.length++}};mf.exports=pf});var vf=pe((wb,_f)=>{function Sr(i){if(!i||i<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=i,this.data=new Uint8Array(i*i),this.reservedBit=new Uint8Array(i*i)}Sr.prototype.set=function(i,t,e,n){let s=i*this.size+t;this.data[s]=e,n&&(this.reservedBit[s]=!0)};Sr.prototype.get=function(i,t){return this.data[i*this.size+t]};Sr.prototype.xor=function(i,t,e){this.data[i*this.size+t]^=e};Sr.prototype.isReserved=function(i,t){return this.reservedBit[i*this.size+t]};_f.exports=Sr});var xf=pe(ka=>{var Qm=_i().getSymbolSize;ka.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,n=Qm(t),s=n===145?26:Math.ceil((n-13)/(2*e-2))*2,r=[n-7];for(let a=1;a<e-1;a++)r[a]=r[a-1]-s;return r.push(6),r.reverse()};ka.getPositions=function(t){let e=[],n=ka.getRowColCoords(t),s=n.length;for(let r=0;r<s;r++)for(let a=0;a<s;a++)r===0&&a===0||r===0&&a===s-1||r===s-1&&a===0||e.push([n[r],n[a]]);return e}});var bf=pe(Mf=>{var tg=_i().getSymbolSize,yf=7;Mf.getPositions=function(t){let e=tg(t);return[[0,0],[e-yf,0],[0,e-yf]]}});var Sf=pe(xe=>{xe.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var $i={N1:3,N2:3,N3:40,N4:10};xe.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};xe.from=function(t){return xe.isValid(t)?parseInt(t,10):void 0};xe.getPenaltyN1=function(t){let e=t.size,n=0,s=0,r=0,a=null,o=null;for(let l=0;l<e;l++){s=r=0,a=o=null;for(let c=0;c<e;c++){let h=t.get(l,c);h===a?s++:(s>=5&&(n+=$i.N1+(s-5)),a=h,s=1),h=t.get(c,l),h===o?r++:(r>=5&&(n+=$i.N1+(r-5)),o=h,r=1)}s>=5&&(n+=$i.N1+(s-5)),r>=5&&(n+=$i.N1+(r-5))}return n};xe.getPenaltyN2=function(t){let e=t.size,n=0;for(let s=0;s<e-1;s++)for(let r=0;r<e-1;r++){let a=t.get(s,r)+t.get(s,r+1)+t.get(s+1,r)+t.get(s+1,r+1);(a===4||a===0)&&n++}return n*$i.N2};xe.getPenaltyN3=function(t){let e=t.size,n=0,s=0,r=0;for(let a=0;a<e;a++){s=r=0;for(let o=0;o<e;o++)s=s<<1&2047|t.get(a,o),o>=10&&(s===1488||s===93)&&n++,r=r<<1&2047|t.get(o,a),o>=10&&(r===1488||r===93)&&n++}return n*$i.N3};xe.getPenaltyN4=function(t){let e=0,n=t.data.length;for(let r=0;r<n;r++)e+=t.data[r];return Math.abs(Math.ceil(e*100/n/5)-10)*$i.N4};function eg(i,t,e){switch(i){case xe.Patterns.PATTERN000:return(t+e)%2===0;case xe.Patterns.PATTERN001:return t%2===0;case xe.Patterns.PATTERN010:return e%3===0;case xe.Patterns.PATTERN011:return(t+e)%3===0;case xe.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case xe.Patterns.PATTERN101:return t*e%2+t*e%3===0;case xe.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case xe.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}xe.applyMask=function(t,e){let n=e.size;for(let s=0;s<n;s++)for(let r=0;r<n;r++)e.isReserved(r,s)||e.xor(r,s,eg(t,r,s))};xe.getBestMask=function(t,e){let n=Object.keys(xe.Patterns).length,s=0,r=1/0;for(let a=0;a<n;a++){e(a),xe.applyMask(a,t);let o=xe.getPenaltyN1(t)+xe.getPenaltyN2(t)+xe.getPenaltyN3(t)+xe.getPenaltyN4(t);xe.applyMask(a,t),o<r&&(r=o,s=a)}return s}});var Pc=pe(Ic=>{var vi=za(),Va=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Ha=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Ic.getBlocksCount=function(t,e){switch(e){case vi.L:return Va[(t-1)*4+0];case vi.M:return Va[(t-1)*4+1];case vi.Q:return Va[(t-1)*4+2];case vi.H:return Va[(t-1)*4+3];default:return}};Ic.getTotalCodewordsCount=function(t,e){switch(e){case vi.L:return Ha[(t-1)*4+0];case vi.M:return Ha[(t-1)*4+1];case vi.Q:return Ha[(t-1)*4+2];case vi.H:return Ha[(t-1)*4+3];default:return}}});var Ef=pe(Wa=>{var Er=new Uint8Array(512),Ga=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)Er[e]=t,Ga[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)Er[e]=Er[e-255]})();Wa.log=function(t){if(t<1)throw new Error("log("+t+")");return Ga[t]};Wa.exp=function(t){return Er[t]};Wa.mul=function(t,e){return t===0||e===0?0:Er[Ga[t]+Ga[e]]}});var wf=pe(wr=>{var Lc=Ef();wr.mul=function(t,e){let n=new Uint8Array(t.length+e.length-1);for(let s=0;s<t.length;s++)for(let r=0;r<e.length;r++)n[s+r]^=Lc.mul(t[s],e[r]);return n};wr.mod=function(t,e){let n=new Uint8Array(t);for(;n.length-e.length>=0;){let s=n[0];for(let a=0;a<e.length;a++)n[a]^=Lc.mul(e[a],s);let r=0;for(;r<n.length&&n[r]===0;)r++;n=n.slice(r)}return n};wr.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let n=0;n<t;n++)e=wr.mul(e,new Uint8Array([1,Lc.exp(n)]));return e}});var Cf=pe((Lb,Af)=>{var Tf=wf();function Dc(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}Dc.prototype.initialize=function(t){this.degree=t,this.genPoly=Tf.generateECPolynomial(this.degree)};Dc.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let n=Tf.mod(e,this.genPoly),s=this.degree-n.length;if(s>0){let r=new Uint8Array(this.degree);return r.set(n,s),r}return n};Af.exports=Dc});var Uc=pe(Rf=>{Rf.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var Nc=pe(Zn=>{var If="[0-9]+",ng="[A-Z $%*+\\-./:]+",Tr="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Tr=Tr.replace(/u/g,"\\u");var ig="(?:(?![A-Z0-9 $%*+\\-./:]|"+Tr+`)(?:.|[\r
]))+`;Zn.KANJI=new RegExp(Tr,"g");Zn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Zn.BYTE=new RegExp(ig,"g");Zn.NUMERIC=new RegExp(If,"g");Zn.ALPHANUMERIC=new RegExp(ng,"g");var sg=new RegExp("^"+Tr+"$"),rg=new RegExp("^"+If+"$"),ag=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Zn.testKanji=function(t){return sg.test(t)};Zn.testNumeric=function(t){return rg.test(t)};Zn.testAlphanumeric=function(t){return ag.test(t)}});var xi=pe(Ne=>{var og=Uc(),Bc=Nc();Ne.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};Ne.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};Ne.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};Ne.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};Ne.MIXED={bit:-1};Ne.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!og.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};Ne.getBestModeForData=function(t){return Bc.testNumeric(t)?Ne.NUMERIC:Bc.testAlphanumeric(t)?Ne.ALPHANUMERIC:Bc.testKanji(t)?Ne.KANJI:Ne.BYTE};Ne.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};Ne.isValid=function(t){return t&&t.bit&&t.ccBits};function lg(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"numeric":return Ne.NUMERIC;case"alphanumeric":return Ne.ALPHANUMERIC;case"kanji":return Ne.KANJI;case"byte":return Ne.BYTE;default:throw new Error("Unknown mode: "+i)}}Ne.from=function(t,e){if(Ne.isValid(t))return t;try{return lg(t)}catch{return e}}});var Nf=pe(Xi=>{var qa=_i(),cg=Pc(),Pf=za(),yi=xi(),Fc=Uc(),Df=7973,Lf=qa.getBCHDigit(Df);function hg(i,t,e){for(let n=1;n<=40;n++)if(t<=Xi.getCapacity(n,e,i))return n}function Uf(i,t){return yi.getCharCountIndicator(i,t)+4}function ug(i,t){let e=0;return i.forEach(function(n){let s=Uf(n.mode,t);e+=s+n.getBitsLength()}),e}function fg(i,t){for(let e=1;e<=40;e++)if(ug(i,e)<=Xi.getCapacity(e,t,yi.MIXED))return e}Xi.from=function(t,e){return Fc.isValid(t)?parseInt(t,10):e};Xi.getCapacity=function(t,e,n){if(!Fc.isValid(t))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=yi.BYTE);let s=qa.getSymbolTotalCodewords(t),r=cg.getTotalCodewordsCount(t,e),a=(s-r)*8;if(n===yi.MIXED)return a;let o=a-Uf(n,t);switch(n){case yi.NUMERIC:return Math.floor(o/10*3);case yi.ALPHANUMERIC:return Math.floor(o/11*2);case yi.KANJI:return Math.floor(o/13);case yi.BYTE:default:return Math.floor(o/8)}};Xi.getBestVersionForData=function(t,e){let n,s=Pf.from(e,Pf.M);if(Array.isArray(t)){if(t.length>1)return fg(t,s);if(t.length===0)return 1;n=t[0]}else n=t;return hg(n.mode,n.getLength(),s)};Xi.getEncodedBits=function(t){if(!Fc.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;qa.getBCHDigit(e)-Lf>=0;)e^=Df<<qa.getBCHDigit(e)-Lf;return t<<12|e}});var zf=pe(Of=>{var Oc=_i(),Ff=1335,dg=21522,Bf=Oc.getBCHDigit(Ff);Of.getEncodedBits=function(t,e){let n=t.bit<<3|e,s=n<<10;for(;Oc.getBCHDigit(s)-Bf>=0;)s^=Ff<<Oc.getBCHDigit(s)-Bf;return(n<<10|s)^dg}});var Vf=pe((Ob,kf)=>{var pg=xi();function Ms(i){this.mode=pg.NUMERIC,this.data=i.toString()}Ms.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};Ms.prototype.getLength=function(){return this.data.length};Ms.prototype.getBitsLength=function(){return Ms.getBitsLength(this.data.length)};Ms.prototype.write=function(t){let e,n,s;for(e=0;e+3<=this.data.length;e+=3)n=this.data.substr(e,3),s=parseInt(n,10),t.put(s,10);let r=this.data.length-e;r>0&&(n=this.data.substr(e),s=parseInt(n,10),t.put(s,r*3+1))};kf.exports=Ms});var Gf=pe((zb,Hf)=>{var mg=xi(),zc=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function bs(i){this.mode=mg.ALPHANUMERIC,this.data=i}bs.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};bs.prototype.getLength=function(){return this.data.length};bs.prototype.getBitsLength=function(){return bs.getBitsLength(this.data.length)};bs.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let n=zc.indexOf(this.data[e])*45;n+=zc.indexOf(this.data[e+1]),t.put(n,11)}this.data.length%2&&t.put(zc.indexOf(this.data[e]),6)};Hf.exports=bs});var qf=pe((kb,Wf)=>{var gg=xi();function Ss(i){this.mode=gg.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}Ss.getBitsLength=function(t){return t*8};Ss.prototype.getLength=function(){return this.data.length};Ss.prototype.getBitsLength=function(){return Ss.getBitsLength(this.data.length)};Ss.prototype.write=function(i){for(let t=0,e=this.data.length;t<e;t++)i.put(this.data[t],8)};Wf.exports=Ss});var Xf=pe((Vb,$f)=>{var _g=xi(),vg=_i();function Es(i){this.mode=_g.KANJI,this.data=i}Es.getBitsLength=function(t){return t*13};Es.prototype.getLength=function(){return this.data.length};Es.prototype.getBitsLength=function(){return Es.getBitsLength(this.data.length)};Es.prototype.write=function(i){let t;for(t=0;t<this.data.length;t++){let e=vg.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),i.put(e,13)}};$f.exports=Es});var jf=pe((Hb,kc)=>{"use strict";var Ar={single_source_shortest_paths:function(i,t,e){var n={},s={};s[t]=0;var r=Ar.PriorityQueue.make();r.push(t,0);for(var a,o,l,c,h,f,d,u,m;!r.empty();){a=r.pop(),o=a.value,c=a.cost,h=i[o]||{};for(l in h)h.hasOwnProperty(l)&&(f=h[l],d=c+f,u=s[l],m=typeof s[l]>"u",(m||u>d)&&(s[l]=d,r.push(l,d),n[l]=o))}if(typeof e<"u"&&typeof s[e]>"u"){var v=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(v)}return n},extract_shortest_path_from_predecessor_list:function(i,t){for(var e=[],n=t,s;n;)e.push(n),s=i[n],n=i[n];return e.reverse(),e},find_path:function(i,t,e){var n=Ar.single_source_shortest_paths(i,t,e);return Ar.extract_shortest_path_from_predecessor_list(n,e)},PriorityQueue:{make:function(i){var t=Ar.PriorityQueue,e={},n;i=i||{};for(n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e.queue=[],e.sorter=i.sorter||t.default_sorter,e},default_sorter:function(i,t){return i.cost-t.cost},push:function(i,t){var e={value:i,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof kc<"u"&&(kc.exports=Ar)});var nd=pe(ws=>{var he=xi(),Zf=Vf(),Kf=Gf(),Qf=qf(),td=Xf(),Cr=Nc(),$a=_i(),xg=jf();function Yf(i){return unescape(encodeURIComponent(i)).length}function Rr(i,t,e){let n=[],s;for(;(s=i.exec(e))!==null;)n.push({data:s[0],index:s.index,mode:t,length:s[0].length});return n}function ed(i){let t=Rr(Cr.NUMERIC,he.NUMERIC,i),e=Rr(Cr.ALPHANUMERIC,he.ALPHANUMERIC,i),n,s;return $a.isKanjiModeEnabled()?(n=Rr(Cr.BYTE,he.BYTE,i),s=Rr(Cr.KANJI,he.KANJI,i)):(n=Rr(Cr.BYTE_KANJI,he.BYTE,i),s=[]),t.concat(e,n,s).sort(function(a,o){return a.index-o.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Vc(i,t){switch(t){case he.NUMERIC:return Zf.getBitsLength(i);case he.ALPHANUMERIC:return Kf.getBitsLength(i);case he.KANJI:return td.getBitsLength(i);case he.BYTE:return Qf.getBitsLength(i)}}function yg(i){return i.reduce(function(t,e){let n=t.length-1>=0?t[t.length-1]:null;return n&&n.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function Mg(i){let t=[];for(let e=0;e<i.length;e++){let n=i[e];switch(n.mode){case he.NUMERIC:t.push([n,{data:n.data,mode:he.ALPHANUMERIC,length:n.length},{data:n.data,mode:he.BYTE,length:n.length}]);break;case he.ALPHANUMERIC:t.push([n,{data:n.data,mode:he.BYTE,length:n.length}]);break;case he.KANJI:t.push([n,{data:n.data,mode:he.BYTE,length:Yf(n.data)}]);break;case he.BYTE:t.push([{data:n.data,mode:he.BYTE,length:Yf(n.data)}])}}return t}function bg(i,t){let e={},n={start:{}},s=["start"];for(let r=0;r<i.length;r++){let a=i[r],o=[];for(let l=0;l<a.length;l++){let c=a[l],h=""+r+l;o.push(h),e[h]={node:c,lastCount:0},n[h]={};for(let f=0;f<s.length;f++){let d=s[f];e[d]&&e[d].node.mode===c.mode?(n[d][h]=Vc(e[d].lastCount+c.length,c.mode)-Vc(e[d].lastCount,c.mode),e[d].lastCount+=c.length):(e[d]&&(e[d].lastCount=c.length),n[d][h]=Vc(c.length,c.mode)+4+he.getCharCountIndicator(c.mode,t))}}s=o}for(let r=0;r<s.length;r++)n[s[r]].end=0;return{map:n,table:e}}function Jf(i,t){let e,n=he.getBestModeForData(i);if(e=he.from(t,n),e!==he.BYTE&&e.bit<n.bit)throw new Error('"'+i+'" cannot be encoded with mode '+he.toString(e)+`.
 Suggested mode is: `+he.toString(n));switch(e===he.KANJI&&!$a.isKanjiModeEnabled()&&(e=he.BYTE),e){case he.NUMERIC:return new Zf(i);case he.ALPHANUMERIC:return new Kf(i);case he.KANJI:return new td(i);case he.BYTE:return new Qf(i)}}ws.fromArray=function(t){return t.reduce(function(e,n){return typeof n=="string"?e.push(Jf(n,null)):n.data&&e.push(Jf(n.data,n.mode)),e},[])};ws.fromString=function(t,e){let n=ed(t,$a.isKanjiModeEnabled()),s=Mg(n),r=bg(s,e),a=xg.find_path(r.map,"start","end"),o=[];for(let l=1;l<a.length-1;l++)o.push(r.table[a[l]].node);return ws.fromArray(yg(o))};ws.rawSplit=function(t){return ws.fromArray(ed(t,$a.isKanjiModeEnabled()))}});var sd=pe(id=>{var ja=_i(),Hc=za(),Sg=gf(),Eg=vf(),wg=xf(),Tg=bf(),qc=Sf(),$c=Pc(),Ag=Cf(),Xa=Nf(),Cg=zf(),Rg=xi(),Gc=nd();function Ig(i,t){let e=i.size,n=Tg.getPositions(t);for(let s=0;s<n.length;s++){let r=n[s][0],a=n[s][1];for(let o=-1;o<=7;o++)if(!(r+o<=-1||e<=r+o))for(let l=-1;l<=7;l++)a+l<=-1||e<=a+l||(o>=0&&o<=6&&(l===0||l===6)||l>=0&&l<=6&&(o===0||o===6)||o>=2&&o<=4&&l>=2&&l<=4?i.set(r+o,a+l,!0,!0):i.set(r+o,a+l,!1,!0))}}function Pg(i){let t=i.size;for(let e=8;e<t-8;e++){let n=e%2===0;i.set(e,6,n,!0),i.set(6,e,n,!0)}}function Lg(i,t){let e=wg.getPositions(t);for(let n=0;n<e.length;n++){let s=e[n][0],r=e[n][1];for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)a===-2||a===2||o===-2||o===2||a===0&&o===0?i.set(s+a,r+o,!0,!0):i.set(s+a,r+o,!1,!0)}}function Dg(i,t){let e=i.size,n=Xa.getEncodedBits(t),s,r,a;for(let o=0;o<18;o++)s=Math.floor(o/3),r=o%3+e-8-3,a=(n>>o&1)===1,i.set(s,r,a,!0),i.set(r,s,a,!0)}function Wc(i,t,e){let n=i.size,s=Cg.getEncodedBits(t,e),r,a;for(r=0;r<15;r++)a=(s>>r&1)===1,r<6?i.set(r,8,a,!0):r<8?i.set(r+1,8,a,!0):i.set(n-15+r,8,a,!0),r<8?i.set(8,n-r-1,a,!0):r<9?i.set(8,15-r-1+1,a,!0):i.set(8,15-r-1,a,!0);i.set(n-8,8,1,!0)}function Ug(i,t){let e=i.size,n=-1,s=e-1,r=7,a=0;for(let o=e-1;o>0;o-=2)for(o===6&&o--;;){for(let l=0;l<2;l++)if(!i.isReserved(s,o-l)){let c=!1;a<t.length&&(c=(t[a]>>>r&1)===1),i.set(s,o-l,c),r--,r===-1&&(a++,r=7)}if(s+=n,s<0||e<=s){s-=n,n=-n;break}}}function Ng(i,t,e){let n=new Sg;e.forEach(function(l){n.put(l.mode.bit,4),n.put(l.getLength(),Rg.getCharCountIndicator(l.mode,i)),l.write(n)});let s=ja.getSymbolTotalCodewords(i),r=$c.getTotalCodewordsCount(i,t),a=(s-r)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let o=(a-n.getLengthInBits())/8;for(let l=0;l<o;l++)n.put(l%2?17:236,8);return Bg(n,i,t)}function Bg(i,t,e){let n=ja.getSymbolTotalCodewords(t),s=$c.getTotalCodewordsCount(t,e),r=n-s,a=$c.getBlocksCount(t,e),o=n%a,l=a-o,c=Math.floor(n/a),h=Math.floor(r/a),f=h+1,d=c-h,u=new Ag(d),m=0,v=new Array(a),g=new Array(a),p=0,E=new Uint8Array(i.buffer);for(let I=0;I<a;I++){let U=I<l?h:f;v[I]=E.slice(m,m+U),g[I]=u.encode(v[I]),m+=U,p=Math.max(p,U)}let w=new Uint8Array(n),x=0,A,C;for(A=0;A<p;A++)for(C=0;C<a;C++)A<v[C].length&&(w[x++]=v[C][A]);for(A=0;A<d;A++)for(C=0;C<a;C++)w[x++]=g[C][A];return w}function Fg(i,t,e,n){let s;if(Array.isArray(i))s=Gc.fromArray(i);else if(typeof i=="string"){let c=t;if(!c){let h=Gc.rawSplit(i);c=Xa.getBestVersionForData(h,e)}s=Gc.fromString(i,c||40)}else throw new Error("Invalid data");let r=Xa.getBestVersionForData(s,e);if(!r)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=r;else if(t<r)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+r+`.
`);let a=Ng(t,e,s),o=ja.getSymbolSize(t),l=new Eg(o);return Ig(l,t),Pg(l),Lg(l,t),Wc(l,e,0),t>=7&&Dg(l,t),Ug(l,a),isNaN(n)&&(n=qc.getBestMask(l,Wc.bind(null,l,e))),qc.applyMask(n,l),Wc(l,e,n),{modules:l,version:t,errorCorrectionLevel:e,maskPattern:n,segments:s}}id.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let n=Hc.M,s,r;return typeof e<"u"&&(n=Hc.from(e.errorCorrectionLevel,Hc.M),s=Xa.from(e.version),r=qc.from(e.maskPattern),e.toSJISFunc&&ja.setToSJISFunction(e.toSJISFunc)),Fg(t,s,n,r)}});var Xc=pe(ji=>{function rd(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let t=i.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+i);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(n){return[n,n]}))),t.length===6&&t.push("F","F");let e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}ji.getOptions=function(t){t||(t={}),t.color||(t.color={});let e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,n=t.width&&t.width>=21?t.width:void 0,s=t.scale||4;return{width:n,scale:n?4:s,margin:e,color:{dark:rd(t.color.dark||"#000000ff"),light:rd(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}};ji.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale};ji.getImageWidth=function(t,e){let n=ji.getScale(t,e);return Math.floor((t+e.margin*2)*n)};ji.qrToImageData=function(t,e,n){let s=e.modules.size,r=e.modules.data,a=ji.getScale(s,n),o=Math.floor((s+n.margin*2)*a),l=n.margin*a,c=[n.color.light,n.color.dark];for(let h=0;h<o;h++)for(let f=0;f<o;f++){let d=(h*o+f)*4,u=n.color.light;if(h>=l&&f>=l&&h<o-l&&f<o-l){let m=Math.floor((h-l)/a),v=Math.floor((f-l)/a);u=c[r[m*s+v]?1:0]}t[d++]=u.r,t[d++]=u.g,t[d++]=u.b,t[d]=u.a}}});var ad=pe(Ya=>{var jc=Xc();function Og(i,t,e){i.clearRect(0,0,t.width,t.height),t.style||(t.style={}),t.height=e,t.width=e,t.style.height=e+"px",t.style.width=e+"px"}function zg(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Ya.render=function(t,e,n){let s=n,r=e;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),e||(r=zg()),s=jc.getOptions(s);let a=jc.getImageWidth(t.modules.size,s),o=r.getContext("2d"),l=o.createImageData(a,a);return jc.qrToImageData(l.data,t,s),Og(o,r,a),o.putImageData(l,0,0),r};Ya.renderToDataURL=function(t,e,n){let s=n;typeof s>"u"&&(!e||!e.getContext)&&(s=e,e=void 0),s||(s={});let r=Ya.render(t,e,s),a=s.type||"image/png",o=s.rendererOpts||{};return r.toDataURL(a,o.quality)}});var cd=pe(ld=>{var kg=Xc();function od(i,t){let e=i.a/255,n=t+'="'+i.hex+'"';return e<1?n+" "+t+'-opacity="'+e.toFixed(2).slice(1)+'"':n}function Yc(i,t,e){let n=i+t;return typeof e<"u"&&(n+=" "+e),n}function Vg(i,t,e){let n="",s=0,r=!1,a=0;for(let o=0;o<i.length;o++){let l=Math.floor(o%t),c=Math.floor(o/t);!l&&!r&&(r=!0),i[o]?(a++,o>0&&l>0&&i[o-1]||(n+=r?Yc("M",l+e,.5+c+e):Yc("m",s,0),s=0,r=!1),l+1<t&&i[o+1]||(n+=Yc("h",a),a=0)):s++}return n}ld.render=function(t,e,n){let s=kg.getOptions(e),r=t.modules.size,a=t.modules.data,o=r+s.margin*2,l=s.color.light.a?"<path "+od(s.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",c="<path "+od(s.color.dark,"stroke")+' d="'+Vg(a,r,s.margin)+'"/>',h='viewBox="0 0 '+o+" "+o+'"',d='<svg xmlns="http://www.w3.org/2000/svg" '+(s.width?'width="'+s.width+'" height="'+s.width+'" ':"")+h+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof n=="function"&&n(null,d),d}});var ud=pe(Ir=>{var Hg=df(),Jc=sd(),hd=ad(),Gg=cd();function Zc(i,t,e,n,s){let r=[].slice.call(arguments,1),a=r.length,o=typeof r[a-1]=="function";if(!o&&!Hg())throw new Error("Callback required as last argument");if(o){if(a<2)throw new Error("Too few arguments provided");a===2?(s=e,e=t,t=n=void 0):a===3&&(t.getContext&&typeof s>"u"?(s=n,n=void 0):(s=n,n=e,e=t,t=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(e=t,t=n=void 0):a===2&&!t.getContext&&(n=e,e=t,t=void 0),new Promise(function(l,c){try{let h=Jc.create(e,n);l(i(h,t,n))}catch(h){c(h)}})}try{let l=Jc.create(e,n);s(null,i(l,t,n))}catch(l){s(l)}}Ir.create=Jc.create;Ir.toCanvas=Zc.bind(null,hd.render);Ir.toDataURL=Zc.bind(null,hd.renderToDataURL);Ir.toString=Zc.bind(null,function(i,t,e){return Gg.render(i,e)})});var bm=Jm(ud(),1);function fd(i,t,e){return{a:i,b:t,tiros:e,r:{a:[],b:[]},turno:"a"}}var Mi=(i,t)=>i.r[t].filter(Boolean).length;function Kc(i,t){return i.r[i.turno].push(!!t),i.turno=i.turno==="a"?"b":"a",Wg(i)}function Wg(i){let t=Mi(i,"a"),e=Mi(i,"b"),n=i.r.a.length,s=i.r.b.length;return n<=i.tiros&&s<=i.tiros?t>e+(i.tiros-s)?"a":e>t+(i.tiros-n)?"b":null:n===s&&t!==e?t>e?"a":"b":null}var Pr=i=>i.r.a.length>=i.tiros&&i.r.b.length>=i.tiros;function bi(i,t=Math.random){let e=[...i];for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function dd(i,t){let e=bi(i,t),n=2;for(;n<e.length;)n*=2;let s=n-e.length,r=[],a=0;for(let d=0;d<n/2;d++)r.push(d<s?{a:e[a++],b:null,g:null}:{a:e[a++],b:e[a++],g:null});let o=r.filter(d=>d.b),l=r.filter(d=>!d.b),c=[];for(;o.length||l.length;)l.length&&c.push(l.pop()),o.length&&c.push(o.pop());let h=[c];for(;h.at(-1).length>1;)h.push(Array.from({length:h.at(-1).length/2},()=>({a:null,b:null,g:null})));let f={rondas:h};return c.forEach((d,u)=>{d.b||Qc(f,0,u,d.a)}),f}function Qc(i,t,e,n){i.rondas[t][e].g=n;let s=i.rondas[t+1];s&&(s[e>>1][e%2?"b":"a"]=n)}function Ja(i){for(let t=0;t<i.rondas.length;t++)for(let e=0;e<i.rondas[t].length;e++){let n=i.rondas[t][e];if(!n.g&&n.a&&n.b)return{r:t,k:e,a:n.a,b:n.b}}return null}var th=(i,t)=>["Final","Semifinal","Cuartos de final"][i.rondas.length-1-t]||"Ronda";var $d=0,Oh=1,Xd=2;var zh=1,Zo=2,$n=3,ai=0,$e=1,hn=2,kn=0,ts=1,ci=2,kh=3,Vh=4,jd=5,Ii=100,Yd=101,Jd=102,Zd=103,Kd=104,Qd=200,tp=201,ep=202,np=203,Eo=204,wo=205,ip=206,sp=207,rp=208,ap=209,op=210,lp=211,cp=212,hp=213,up=214,Ko=0,Qo=1,tl=2,es=3,el=4,nl=5,il=6,sl=7,rl=0,fp=1,dp=2,hi=0,al=1,ol=2,ll=3,cl=4,hl=5,ul=6,tr=7,Rh="attached",pp="detached",Hh=300,ls=301,cs=302,fl=303,dl=304,_a=306,To=1e3,Ri=1001,Ao=1002,ln=1003,mp=1004;var va=1005;var Nn=1006,pl=1007;var Ni=1008;var Vn=1009,Gh=1010,Wh=1011,er=1012,ml=1013,Bi=1014,Cn=1015,Rn=1016,gl=1017,_l=1018,nr=1020,qh=35902,$h=35899,Xh=1021,jh=1022,xn=1023,Ws=1026,ir=1027,vl=1028,xl=1029,Yh=1030,yl=1031;var Ml=1033,xa=33776,ya=33777,Ma=33778,ba=33779,bl=35840,Sl=35841,El=35842,wl=35843,Tl=36196,Al=37492,Cl=37496,Rl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,Bl=37815,Fl=37816,Ol=37817,zl=37818,kl=37819,Vl=37820,Hl=37821,Gl=36492,Wl=36494,ql=36495,$l=36283,Xl=36284,jl=36285,Yl=36286;var Hr=2300,Co=2301,So=2302,Ih=2400,Ph=2401,Lh=2402;var gp=3200,_p=3201;var Jl=0,vp=1,ui="",We="srgb",ns="srgb-linear",Gr="linear",le="srgb";var Qi=7680;var Dh=519,xp=512,yp=513,Mp=514,Jh=515,bp=516,Sp=517,Ep=518,wp=519,Ro=35044;var Zh="300 es",Un=2e3,Wr=2001;var oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,Io=180/Math.PI;function si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function qg(i,t){return(i%t+t)%t}function nh(i,t,e){return(1-e)*i+e*t}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==d||c!==u||h!==m){let g=1-o,p=l*d+c*u+h*m+f*v,E=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let A=Math.sqrt(w),C=Math.atan2(A,p*E);g=Math.sin(g*C)/A,o=Math.sin(o*C)/A}let x=o*E;if(l=l*g+d*x,c=c*g+u*x,h=h*g+m*x,f=f*g+v*x,g===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new L,pd=new sn,Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],v=s[0],g=s[3],p=s[6],E=s[1],w=s[4],x=s[7],A=s[2],C=s[5],I=s[8];return r[0]=a*v+o*E+l*A,r[3]=a*g+o*w+l*C,r[6]=a*p+o*x+l*I,r[1]=c*v+h*E+f*A,r[4]=c*g+h*w+f*C,r[7]=c*p+h*x+f*I,r[2]=d*v+u*E+m*A,r[5]=d*g+u*w+m*C,r[8]=d*p+u*x+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sh.makeScale(t,e)),this}rotate(t){return this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sh=new Xt;function Kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){let i=qr("canvas");return i.style.display="block",i}var md={};function qs(i){i in md||(md[i]=!0,console.warn(i))}function Ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:le,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ee=$g();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=qr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,$s=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rh(s[a].image)):r.push(rh(s[a]))}else r=rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jg=0,ah=new L,rn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Nn,a=Ni,o=xn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=si(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case To:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case To:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Hh;rn.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(u+1)/2,A=(p+1)/2,C=(h+d)/4,I=(f+v)/4,U=(m+g)/4;return w>x&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=I/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=U/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-v)/E,this.z=(d-h)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Ka.subVectors(this.max,Lr),As.subVectors(t.a,Lr),Cs.subVectors(t.b,Lr),Rs.subVectors(t.c,Lr),Si.subVectors(Cs,As),Ei.subVectors(Rs,Cs),Yi.subVectors(As,Rs);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Yi.z,Yi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Yi.z,0,-Yi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Yi.y,Yi.x,0];return!oh(e,As,Cs,Rs,Ka)||(e=[1,0,0,0,1,0,0,0,1],!oh(e,As,Cs,Rs,Ka))?!1:(Qa.crossVectors(Si,Ei),e=[Qa.x,Qa.y,Qa.z],oh(e,As,Cs,Rs,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new L,new L,new L,new L,new L,new L,new L,new L],Pn=new L,Za=new Bn,As=new L,Cs=new L,Rs=new L,Si=new L,Ei=new L,Yi=new L,Lr=new L,Ka=new L,Qa=new L,Ji=new L;function oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yg=new Bn,Dr=new L,lh=new L,Fn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(lh)),this.expandByPoint(Dr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qn=new L,ch=new L,to=new L,wi=new L,hh=new L,eo=new L,uh=new L,Xs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ch.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=wi.dot(this.direction),l=-wi.dot(to),c=wi.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(to,d),u}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){hh.subVectors(e,t),eo.subVectors(n,t),uh.crossVectors(hh,eo);let a=this.direction.dot(uh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,t);let l=o*this.direction.dot(eo.crossVectors(wi,eo));if(l<0)return null;let c=o*this.direction.dot(hh.cross(wi));if(c<0||l+c>a)return null;let h=-o*wi.dot(uh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d+v*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jg,t,Zg)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ti.crossVectors(n,pn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ti.crossVectors(n,pn)),Ti.normalize(),no.crossVectors(pn,Ti),s[0]=Ti.x,s[4]=no.x,s[8]=pn.x,s[1]=Ti.y,s[5]=no.y,s[9]=pn.y,s[2]=Ti.z,s[6]=no.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],E=n[3],w=n[7],x=n[11],A=n[15],C=s[0],I=s[4],U=s[8],S=s[12],M=s[1],P=s[5],N=s[9],O=s[13],W=s[2],K=s[6],q=s[10],j=s[14],z=s[3],st=s[7],ct=s[11],pt=s[15];return r[0]=a*C+o*M+l*W+c*z,r[4]=a*I+o*P+l*K+c*st,r[8]=a*U+o*N+l*q+c*ct,r[12]=a*S+o*O+l*j+c*pt,r[1]=h*C+f*M+d*W+u*z,r[5]=h*I+f*P+d*K+u*st,r[9]=h*U+f*N+d*q+u*ct,r[13]=h*S+f*O+d*j+u*pt,r[2]=m*C+v*M+g*W+p*z,r[6]=m*I+v*P+g*K+p*st,r[10]=m*U+v*N+g*q+p*ct,r[14]=m*S+v*O+g*j+p*pt,r[3]=E*C+w*M+x*W+A*z,r[7]=E*I+w*P+x*K+A*st,r[11]=E*U+w*N+x*q+A*ct,r[15]=E*S+w*O+x*j+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+v*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+g*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],E=f*g*c-v*d*c+v*l*u-o*g*u-f*l*p+o*d*p,w=m*d*c-h*g*c-m*l*u+a*g*u+h*l*p-a*d*p,x=h*v*c-m*f*c+m*o*u-a*v*u-h*o*p+a*f*p,A=m*f*l-h*v*l-m*o*d+a*v*d+h*o*g-a*f*g,C=e*E+n*w+s*x+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=E*I,t[1]=(v*d*r-f*g*r-v*s*u+n*g*u+f*s*p-n*d*p)*I,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*p+n*l*p)*I,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*I,t[4]=w*I,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*I,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*I,t[8]=x*I,t[9]=(m*f*r-h*v*r-m*n*u+e*v*u+h*n*p-e*f*p)*I,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*I,t[12]=A*I,t[13]=(h*v*s-m*f*s+m*n*d-e*v*d-h*n*g+e*f*g)*I,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*I,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,v=a*h,g=a*f,p=o*f,E=l*c,w=l*h,x=l*f,A=n.x,C=n.y,I=n.z;return s[0]=(1-(v+p))*A,s[1]=(u+x)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(u-x)*C,s[5]=(1-(d+p))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(m+w)*I,s[9]=(g-E)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/a,f=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Wr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Un)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Wr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new L,Ln=new Ht,Jg=new L(0,0,0),Zg=new L(1,1,1),Ti=new L,no=new L,pn=new L,vd=new Ht,xd=new sn,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kg=0,yd=new L,Ps=new sn,ti=new Ht,io=new L,Ur=new L,Qg=new L,t0=new sn,Md=new L(1,0,0),bd=new L(0,1,0),Sd=new L(0,0,1),Ed={type:"added"},e0={type:"removed"},Ls={type:"childadded",child:null},fh={type:"childremoved",child:null},Ue=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new cn,n=new sn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Xt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ur,io,this.up):ti.lookAt(io,Ur,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ti),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e0),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new L(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new L,ei=new L,dh=new L,ni=new L,Ds=new L,Us=new L,wd=new L,ph=new L,mh=new L,gh=new L,_h=new oe,vh=new oe,xh=new oe,ii=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ei.subVectors(n,e),dh.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ei),l=Dn.dot(dh),c=ei.dot(ei),h=ei.dot(dh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _h.setScalar(0),vh.setScalar(0),xh.setScalar(0),_h.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ei.subVectors(t,e),Dn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Us.subVectors(r,n),ph.subVectors(t,n);let l=Ds.dot(ph),c=Us.dot(ph);if(l<=0&&c<=0)return e.copy(n);mh.subVectors(t,s);let h=Ds.dot(mh),f=Us.dot(mh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ds,a);gh.subVectors(t,r);let u=Ds.dot(gh),m=Us.dot(gh);if(m>=0&&u<=m)return e.copy(r);let v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Us,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return wd.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(wd,o);let p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Ds,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},so={h:0,s:0,l:0};function yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=qg(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yh(a,r,t+1/3),this.g=yh(a,r,t),this.b=yh(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ee.workingToColorSpace(Ze.copy(this),t),Math.round(te(Ze.r*255,0,255))*65536+Math.round(te(Ze.g*255,0,255))*256+Math.round(te(Ze.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=We){ee.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(so);let n=nh(Ai.h,so.h,e),s=nh(Ai.s,so.s,e),r=nh(Ai.l,so.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Dt;Dt.NAMES=Cp;var n0=0,On=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ts,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=wo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_n=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new L,ro=new xt,i0=0,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ro&&(t.usage=this.usage),t}};var jr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=0,Tn=new Ht,Mh=new Ue,Ns=new L,mn=new Bn,Nr=new Bn,Ge=new L,Ce=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?Yr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Mh.lookAt(t),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(mn.min,Nr.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,Nr.max),mn.expandByPoint(Ge)):(mn.expandByPoint(Nr.min),mn.expandByPoint(Nr.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Ge.add(Ns)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let c=new L,h=new L,f=new L,d=new xt,u=new xt,m=new xt,v=new L,g=new L;function p(U,S,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),o[U].add(v),o[S].add(v),o[M].add(v),l[U].add(g),l[S].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,S=E.length;U<S;++U){let M=E[U],P=M.start,N=M.count;for(let O=P,W=P+N;O<W;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new L,x=new L,A=new L,C=new L;function I(U){A.fromBufferAttribute(s,U),C.copy(A);let S=o[U];w.copy(S),w.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(C,S);let P=x.dot(l[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,P)}for(let U=0,S=E.length;U<S;++U){let M=E[U],P=M.start,N=M.count;for(let O=P,W=P+N;O<W;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new ye(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new Ht,Zi=new Xs,ao=new Fn,Ad=new L,oo=new L,lo=new L,co=new L,bh=new L,ho=new L,Cd=new L,uo=new L,Gt=class extends Ue{constructor(t=new Ce,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(bh.fromBufferAttribute(f,t),a?ho.addScaledVector(bh,h):ho.addScaledVector(bh.sub(e),h))}e.add(ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(ao.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ao,Ad)===null||Zi.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Td),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],E=Math.max(g.start,u.start),w=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=E,A=w;x<A;x+=3){let C=o.getX(x),I=o.getX(x+1),U=o.getX(x+2);s=fo(this,p,t,n,c,h,f,C,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let E=o.getX(g),w=o.getX(g+1),x=o.getX(g+2);s=fo(this,a,t,n,c,h,f,E,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],E=Math.max(g.start,u.start),w=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=E,A=w;x<A;x+=3){let C=x,I=x+1,U=x+2;s=fo(this,p,t,n,c,h,f,C,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let E=g,w=g+1,x=g+2;s=fo(this,a,t,n,c,h,f,E,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function r0(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,oo),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);let h=r0(i,t,e,n,oo,lo,co,Cd);if(h){let f=new L;ii.getBarycoord(Cd,oo,lo,co,f),s&&(h.uv=ii.getInterpolatedAttribute(s,o,l,c,f,new xt)),r&&(h.uv1=ii.getInterpolatedAttribute(r,o,l,c,f,new xt)),a&&(h.normal=ii.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};ii.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=f}return h}var An=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function m(v,g,p,E,w,x,A,C,I,U,S){let M=x/I,P=A/U,N=x/2,O=A/2,W=C/2,K=I+1,q=U+1,j=0,z=0,st=new L;for(let ct=0;ct<q;ct++){let pt=ct*P-O;for(let Pt=0;Pt<K;Pt++){let qt=Pt*M-N;st[v]=qt*E,st[g]=pt*w,st[p]=W,c.push(st.x,st.y,st.z),st[v]=0,st[g]=0,st[p]=C>0?1:-1,h.push(st.x,st.y,st.z),f.push(Pt/I),f.push(1-ct/U),j+=1}}for(let ct=0;ct<U;ct++)for(let pt=0;pt<I;pt++){let Pt=d+pt+K*ct,qt=d+pt+K*(ct+1),Zt=d+(pt+1)+K*(ct+1),Kt=d+(pt+1)+K*ct;l.push(Pt,qt,Kt),l.push(qt,Zt,Kt),z+=6}o.addGroup(u,z,S),u+=z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function a0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var fi={clone:hs,merge:Qe},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new L,Rd=new xt,Id=new xt,qe=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Id),e.subVectors(Id,Rd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Fs=1,Uo=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Bs,Fs,t,e);s.layers=this.layers,this.add(s);let r=new qe(Bs,Fs,t,e);r.layers=this.layers,this.add(r);let a=new qe(Bs,Fs,t,e);a.layers=this.layers,this.add(a);let o=new qe(Bs,Fs,t,e);o.layers=this.layers,this.add(o);let l=new qe(Bs,Fs,t,e);l.layers=this.layers,this.add(l);let c=new qe(Bs,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zr=class extends rn{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},No=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:kn});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Nn),new Uo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gn=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new L,Qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ys=class extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Br=new L,zs=new L,ks=new L,Vs=new xt,Fr=new xt,Rp=new Ht,po=new L,Or=new L,mo=new L,Pd=new xt,Sh=new xt,Ld=new xt,ta=class extends Ue{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Qr(n,3,0,!1)),Os.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;go(po.set(-.5,-.5,0),ks,a,zs,s,r),go(Or.set(.5,-.5,0),ks,a,zs,s,r),go(mo.set(.5,.5,0),ks,a,zs,s,r),Pd.set(0,0),Sh.set(1,0),Ld.set(1,1);let o=t.ray.intersectTriangle(po,Or,mo,!1,Br);if(o===null&&(go(Or.set(-.5,.5,0),ks,a,zs,s,r),Sh.set(0,1),o=t.ray.intersectTriangle(po,mo,Or,!1,Br),o===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:ii.getInterpolation(Br,po,Or,mo,Pd,Sh,Ld,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function go(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*Vs.x-s*Vs.y,Fr.y=s*Vs.x+r*Vs.y):Fr.copy(Vs),i.copy(t),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Rp)}var Dd=new L,Ud=new oe,Nd=new oe,h0=new L,Bd=new Ht,_o=new L,Eh=new Fn,Fd=new Ht,wh=new Xs,ea=class extends Gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),t.ray.intersectsSphere(Eh)!==!1&&(Fd.copy(s).invert(),wh.copy(t.ray).applyMatrix4(Fd),!(this.boundingBox!==null&&wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,t),Nd.fromBufferAttribute(s.attributes.skinWeight,t),Dd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Nd.getComponent(r);if(a!==0){let o=Ud.getComponent(r);Bd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(h0.copy(Dd).applyMatrix4(Bd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Js=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},na=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ln,h=ln,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new Ht,u0=new Ht,ia=class i{constructor(t=[],e=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:u0;Od.multiplyMatrices(o,e[r]),Od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new na(e,t,t,xn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Js),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ss=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new Ht,zd=new Ht,vo=[],kd=new Bn,f0=new Ht,zr=new Gt,kr=new Fn,Pi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),kd.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),kr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),zd.multiplyMatrices(n,Hs),zr.matrixWorld=zd,zr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,vl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Th=new L,d0=new L,p0=new Xt,Wn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(d0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Th),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Fn,m0=new xt(.5,.5),xo=new L,Zs=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],v=r[9],g=r[10],p=r[11],E=r[12],w=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,p-m,A-E).normalize(),s[1].setComponents(c+a,u+h,p+m,A+E).normalize(),s[2].setComponents(c+o,u+f,p+v,A+w).normalize(),s[3].setComponents(c-o,u-f,p-v,A-w).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,u-d,p-g,A-x).normalize();else if(s[4].setComponents(c-l,u-d,p-g,A-x).normalize(),e===Un)s[5].setComponents(c+l,u+d,p+g,A+x).normalize();else if(e===Wr)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=m0.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fo=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new Ht,Uh=new Xs,yo=new Fn,Mo=new L,sa=class extends Ue{constructor(t=new Ce,e=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Vd.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(Vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,v=u;m<v;m++){let g=c.getX(m);Mo.fromBufferAttribute(f,g),Hd(Mo,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,v=u;m<v;m++)Mo.fromBufferAttribute(f,m),Hd(Mo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hd(i,t,e,n,s,r,a){let o=Uh.distanceSqToPoint(i);if(o<e){let l=new L;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Li=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends rn{constructor(t,e,n=Bi,s,r,a,o=ln,l=ln,c,h=Ws,f=1){if(h!==Ws&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},aa=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oa=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=n*2+r,v=s+1,g=new L,p=new L;for(let E=0;E<=m;E++){let w=0,x=0,A=0,C=0;if(E<=n){let S=E/n,M=S*Math.PI/2;x=-h-t*Math.cos(M),A=t*Math.sin(M),C=-t*Math.cos(M),w=S*f}else if(E<=n+r){let S=(E-n)/r;x=-h+S*e,A=t,C=0,w=f+S*d}else{let S=(E-n-r)/n,M=S*Math.PI/2;x=h+t*Math.sin(M),A=t*Math.cos(M),C=t*Math.sin(M),w=f+d+S*f}let I=Math.max(0,Math.min(1,w/u)),U=0;E===0?U=.5/s:E===m&&(U=-.5/s);for(let S=0;S<=s;S++){let M=S/s,P=M*Math.PI*2,N=Math.sin(P),O=Math.cos(P);p.x=-A*O,p.y=x,p.z=A*N,o.push(p.x,p.y,p.z),g.set(-A*O,C,A*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+U,I)}if(E>0){let S=(E-1)*v;for(let M=0;M<s;M++){let P=S+M,N=S+M+1,O=E*v+M,W=E*v+M+1;a.push(P,N,O),a.push(N,W,O)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},la=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rs=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,v=[],g=n/2,p=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function E(){let x=new L,A=new L,C=0,I=(e-t)/n;for(let U=0;U<=r;U++){let S=[],M=U/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,W=O*l+o,K=Math.sin(W),q=Math.cos(W);A.x=P*K,A.y=-M*n+g,A.z=P*q,f.push(A.x,A.y,A.z),x.set(K,I,q).normalize(),d.push(x.x,x.y,x.z),u.push(O,1-M),S.push(m++)}v.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let M=v[S][U],P=v[S+1][U],N=v[S+1][U+1],O=v[S][U+1];(t>0||S!==0)&&(h.push(M,P,O),C+=3),(e>0||S!==r-1)&&(h.push(P,N,O),C+=3)}c.addGroup(p,C,0),p+=C}function w(x){let A=m,C=new xt,I=new L,U=0,S=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let W=N/s*l+o,K=Math.cos(W),q=Math.sin(W);I.x=S*q,I.y=g*M,I.z=S*K,f.push(I.x,I.y,I.z),d.push(0,M,0),C.x=K*.5+.5,C.y=q*.5*M+.5,u.push(C.x,C.y),m++}for(let N=0;N<s;N++){let O=A+N,W=P+N;x===!0?h.push(W,W+1,O):h.push(W+1,W,O),U+=3}c.addGroup(p,U,x===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ca=class i extends Ce{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,d=new xt,u=new L,m=new L,v=new L,g=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let E=0;E<=e;E++){let w=n+E*h*s,x=Math.sin(w),A=Math.cos(w);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*x,f.y=t[C].y,f.z=t[C].x*A,a.push(f.x,f.y,f.z),d.x=E/e,d.y=C/(t.length-1),o.push(d.x,d.y);let I=l[3*C+0]*x,U=l[3*C+1],S=l[3*C+0]*A;c.push(I,U,S)}}for(let E=0;E<e;E++)for(let w=0;w<t.length-1;w++){let x=w+E*t.length,A=x,C=x+t.length,I=x+t.length+1,U=x+1;r.push(A,C,U),r.push(I,U,C)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var zn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let E=p*d-a;for(let w=0;w<c;w++){let x=w*f-r;m.push(x,-E,0),v.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let w=E+c*p,x=E+c*(p+1),A=E+1+c*(p+1),C=E+1+c*p;u.push(w,x,C),u.push(x,A,C)}this.setIndex(u),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var li=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,d=new L,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let E=[],w=p/n,x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let C=A/e;f.x=-t*Math.cos(s+C*r)*Math.sin(a+w*o),f.y=t*Math.cos(a+w*o),f.z=t*Math.sin(s+C*r)*Math.sin(a+w*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(C+x,1-w),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let w=h[p][E+1],x=h[p][E],A=h[p+1][E],C=h[p+1][E+1];(p!==0||a>0)&&u.push(w,x,C),(p!==n-1||l<Math.PI)&&u.push(x,A,C)}this.setIndex(u),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,f=new L,d=new L;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let v=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,E=(s+1)*u+m;a.push(v,g,E),a.push(g,p,E)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ua=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*e-n;break;case Lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,l=2*n-e;break;case Lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,E=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,w=(-1-u)*g+(1.5+u)*v+.5*m,x=u*g-u*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+E*a[c+A]+w*a[l+A]+x*a[f+A];return r}},Vo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Ho=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&g0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[d+m]||v!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Co;var Di=class extends vn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Hr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Wo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var qo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},da=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends vn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Hr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ip=new Xo,jo=class{constructor(t){this.manager=t!==void 0?t:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pa=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ah=new Ht,Gd=new L,Wd=new L,Yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qd=new Ht,Vr=new L,Ch=new L,Nh=class extends Yo{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vr),Ch.copy(n.position),Ch.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ch),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,n.coordinateSystem,n.reversedDepth)}},ma=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},os=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Yo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jo=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ga=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var tu="\\[\\]\\.:\\/",_0=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",v0="[^"+tu.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",eu),y0=/(WCOD+)?/.source.replace("WCOD",v0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),S0=new RegExp("^"+x0+y0+M0+b0+"$"),E0=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Fh;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);function nu(i,t,e,n){let s=w0(n);switch(e){case Xh:return i*t;case vl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case El:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Wl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(i){switch(i){case Vn:case Gh:return{byteLength:1,components:1};case er:case Wh:case Rn:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case Bi:case ml:case Cn:return{byteLength:4,components:1};case qh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tm(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function A0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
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
#endif`,T_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,jv=`#define NORMAL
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
}`,Yv=`#define PHONG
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
}`,Jv=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,Kv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:C0,alphahash_pars_fragment:R0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:U0,aomap_pars_fragment:N0,batching_pars_vertex:B0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:z0,bsdfs:k0,iridescence_fragment:V0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:$0,color_fragment:X0,color_pars_fragment:j0,color_pars_vertex:Y0,color_vertex:J0,common:Z0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:t_,displacementmap_vertex:e_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:a_,envmap_common_pars_fragment:o_,envmap_pars_fragment:l_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:y_,envmap_vertex:h_,fog_vertex:u_,fog_pars_vertex:f_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:__,lights_lambert_pars_fragment:v_,lights_pars_begin:x_,lights_toon_fragment:M_,lights_toon_pars_fragment:b_,lights_phong_fragment:S_,lights_phong_pars_fragment:E_,lights_physical_fragment:w_,lights_physical_pars_fragment:T_,lights_fragment_begin:A_,lights_fragment_maps:C_,lights_fragment_end:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:U_,map_pars_fragment:N_,map_particle_fragment:B_,map_particle_pars_fragment:F_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:z_,morphinstance_vertex:k_,morphcolor_vertex:V_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:W_,normal_fragment_begin:q_,normal_fragment_maps:$_,normal_pars_fragment:X_,normal_pars_vertex:j_,normal_vertex:Y_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:tv,opaque_fragment:ev,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:av,roughnessmap_fragment:ov,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:fv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:_v,specularmap_pars_fragment:vv,tonemapping_fragment:xv,tonemapping_pars_fragment:yv,transmission_fragment:Mv,transmission_pars_fragment:bv,uv_pars_fragment:Sv,uv_pars_vertex:Ev,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Cv,backgroundCube_vert:Rv,backgroundCube_frag:Iv,cube_vert:Pv,cube_frag:Lv,depth_vert:Dv,depth_frag:Uv,distanceRGBA_vert:Nv,distanceRGBA_frag:Bv,equirect_vert:Fv,equirect_frag:Ov,linedashed_vert:zv,linedashed_frag:kv,meshbasic_vert:Vv,meshbasic_frag:Hv,meshlambert_vert:Gv,meshlambert_frag:Wv,meshmatcap_vert:qv,meshmatcap_frag:$v,meshnormal_vert:Xv,meshnormal_frag:jv,meshphong_vert:Yv,meshphong_frag:Jv,meshphysical_vert:Zv,meshphysical_frag:Kv,meshtoon_vert:Qv,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},ht={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Xn={basic:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Qe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Qe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Qe([ht.points,ht.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Qe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Qe([ht.common,ht.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Qe([ht.sprite,ht.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Qe([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Qe([ht.lights,ht.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Xn.physical={uniforms:Qe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Zl={r:0,b:0,g:0},us=new cn,ox=new Ht;function lx(i,t,e,n,s,r,a){let o=new Dt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function v(w){let x=!1,A=m(w);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,x){let A=m(x);A&&(A.isCubeTexture||A.mapping===_a)?(h===void 0&&(h=new Gt(new An(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:hs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(x.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(us)),h.material.toneMapped=ee.getTransfer(A.colorSpace)!==le,(f!==A||d!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Gt(new zn(2,2),new Le({name:"BackgroundMaterial",uniforms:hs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ee.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Zl,Qh(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,x,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:v,addToRenderList:g,dispose:E}}function cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,P,N,O,W){let K=!1,q=f(O,N,P);r!==q&&(r=q,c(r.object)),K=u(M,O,N,W),K&&m(M,O,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(M,P,N,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,N){let O=N.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let K=W[P.id];K===void 0&&(K={},W[P.id]=K);let q=K[O];return q===void 0&&(q=d(l()),K[O]=q),q}function d(M){let P=[],N=[],O=[];for(let W=0;W<e;W++)P[W]=0,N[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:M,attributes:{},index:null}}function u(M,P,N,O){let W=r.attributes,K=P.attributes,q=0,j=N.getAttributes();for(let z in j)if(j[z].location>=0){let ct=W[z],pt=K[z];if(pt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),ct===void 0||ct.attribute!==pt||pt&&ct.data!==pt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function m(M,P,N,O){let W={},K=P.attributes,q=0,j=N.getAttributes();for(let z in j)if(j[z].location>=0){let ct=K[z];ct===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));let pt={};pt.attribute=ct,ct&&ct.data&&(pt.data=ct.data),W[z]=pt,q++}r.attributes=W,r.attributesNum=q,r.index=O}function v(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){let N=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;N[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function E(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function w(M,P,N,O,W,K,q){q===!0?i.vertexAttribIPointer(M,P,N,W,K):i.vertexAttribPointer(M,P,N,O,W,K)}function x(M,P,N,O){v();let W=O.attributes,K=N.getAttributes(),q=P.defaultAttributeValues;for(let j in K){let z=K[j];if(z.location>=0){let st=W[j];if(st===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ct=st.normalized,pt=st.itemSize,Pt=t.get(st);if(Pt===void 0)continue;let qt=Pt.buffer,Zt=Pt.type,Kt=Pt.bytesPerElement,$=Zt===i.INT||Zt===i.UNSIGNED_INT||st.gpuType===ml;if(st.isInterleavedBufferAttribute){let Z=st.data,mt=Z.stride,Ft=st.offset;if(Z.isInstancedInterleavedBuffer){for(let It=0;It<z.locationSize;It++)p(z.location+It,Z.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let It=0;It<z.locationSize;It++)g(z.location+It);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let It=0;It<z.locationSize;It++)w(z.location+It,pt/z.locationSize,Zt,ct,mt*Kt,(Ft+pt/z.locationSize*It)*Kt,$)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,st.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<z.locationSize;Z++)g(z.location+Z);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Z=0;Z<z.locationSize;Z++)w(z.location+Z,pt/z.locationSize,Zt,ct,pt*Kt,pt/z.locationSize*Z*Kt,$)}}else if(q!==void 0){let ct=q[j];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(z.location,ct);break;case 3:i.vertexAttrib3fv(z.location,ct);break;case 4:i.vertexAttrib4fv(z.location,ct);break;default:i.vertexAttrib1fv(z.location,ct)}}}}E()}function A(){U();for(let M in n){let P=n[M];for(let N in P){let O=P[N];for(let W in O)h(O[W].object),delete O[W];delete P[N]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let O=P[N];for(let W in O)h(O[W].object),delete O[W];delete P[N]}delete n[M.id]}function I(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let O=N[M.id];for(let W in O)h(O[W].object),delete O[W];delete N[M.id]}}function U(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function hx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==xn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Vn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Cn&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,w=E*4,x=p.clippingState||null;l.value=x,x=h(m,d,w,u);for(let A=0;A!==w;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=u+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,x=u;w!==v;++w,x+=4)a.copy(f[w]).applyMatrix4(E,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function dx(i){let t=new WeakMap;function e(a,o){return o===fl?a.mapping=ls:o===dl&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===fl||o===dl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new No(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rr=4,Pp=[.125,.215,.35,.446,.526,.582],ps=20,iu=new os,Lp=new Dt,su=null,ru=0,au=0,ou=!1,ds=(1+Math.sqrt(5))/2,sr=1/ds,Dp=[new L(-ds,sr,0),new L(ds,sr,0),new L(-sr,0,ds),new L(sr,0,ds),new L(0,ds,-sr),new L(0,ds,sr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],px=new L,or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=px}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(su,ru,au),this._renderer.xr.enabled=ou,t.scissorTest=!1,Kl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Rn,format:xn,colorSpace:ns,depthBuffer:!1},s=Up(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Up(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,t,e)}return s}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,iu)}_sceneToCubeUV(t,e,n,s,r){let l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Lp),f.toneMapping=hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new _n({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Gt(new An,v),p=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,p=!0):(v.color.copy(Lp),p=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;Kl(s,x*A,w>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Np());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Kl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,iu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dp[(s-r-1)%Dp.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Gt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ps-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ps;g>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let p=[],E=0;for(let I=0;I<ps;++I){let U=I/v,S=Math.exp(-U*U/2);p.push(S),I===0?E+=S:I<g&&(E+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let x=this._sizeLods[s],A=3*x*(s>w-rr?s-w+rr:0),C=4*(this._cubeSize-x);Kl(e,A,C,3*x,2*x),l.setRenderTarget(e),l.render(f,iu)}};function mx(i){let t=[],e=[],n=[],s=i,r=i-rr+1+Pp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rr?l=Pp[a-i+rr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,p=1,E=new Float32Array(v*m*u),w=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let C=0;C<u;C++){let I=C%3*2/3-1,U=C>2?0:-1,S=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];E.set(S,v*m*C),w.set(d,g*m*C);let M=[C,C,C,C,C,C];x.set(M,p*m*C)}let A=new Ce;A.setAttribute("position",new ye(E,v)),A.setAttribute("uv",new ye(w,g)),A.setAttribute("faceIndex",new ye(x,p)),t.push(A),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Up(i,t,e){let n=new Ke(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gx(i,t,e){let n=new Float32Array(ps),s=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_u(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Np(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Bp(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function _x(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===fl||l===dl,h=l===ls||l===cs;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new or(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new or(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,m=f.attributes.position,v=0;if(u!==null){let E=u.array;v=u.version;for(let w=0,x=E.length;w<x;w+=3){let A=E[w+0],C=E[w+1],I=E[w+2];d.push(A,C,C,I,I,A)}}else if(m!==void 0){let E=m.array;v=m.version;for(let w=0,x=E.length/3-1;w<x;w+=3){let A=w+0,C=w+1,I=w+2;d.push(A,C,C,I,I,A)}}else return;let g=new(Kh(d)?Yr:jr)(d,1);g.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function yx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,m);let p=0;for(let E=0;E<m;E++)p+=u[E]*v[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bx(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let x=o.attributes.position.count*w,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*A*4*f),I=new $r(C,x,A,f);I.type=Cn,I.needsUpdate=!0;let U=w*4;for(let M=0;M<f;M++){let P=g[M],N=p[M],O=E[M],W=x*A*4*M;for(let K=0;K<P.count;K++){let q=K*U;u===!0&&(s.fromBufferAttribute(P,K),C[W+q+0]=s.x,C[W+q+1]=s.y,C[W+q+2]=s.z,C[W+q+3]=0),m===!0&&(s.fromBufferAttribute(N,K),C[W+q+4]=s.x,C[W+q+5]=s.y,C[W+q+6]=s.z,C[W+q+7]=0),v===!0&&(s.fromBufferAttribute(O,K),C[W+q+8]=s.x,C[W+q+9]=s.y,C[W+q+10]=s.z,C[W+q+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new xt(x,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var em=new rn,Fp=new ra(1,1),nm=new $r,im=new Do,sm=new Zr,Op=[],zp=[],kp=new Float32Array(16),Vp=new Float32Array(9),Hp=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=zp[t];e===void 0&&(e=new Int32Array(t),zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),ze(e,n)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Vp.set(n),i.uniformMatrix3fv(this.addr,!1,Vp),ze(e,n)}}function Ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),ze(e,n)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fp.compareFunction=Jh,r=Fp):r=em,e.setTexture2D(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sm,s)}function Hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function Gx(i){switch(i){case 5126:return Ex;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Bx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(i,t){i.uniform1fv(this.addr,t)}function qx(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function $x(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xx(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function jx(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yx(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jx(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zx(i,t){i.uniform1iv(this.addr,t)}function Kx(i,t){i.uniform2iv(this.addr,t)}function Qx(i,t){i.uniform3iv(this.addr,t)}function ty(i,t){i.uniform4iv(this.addr,t)}function ey(i,t){i.uniform1uiv(this.addr,t)}function ny(i,t){i.uniform2uiv(this.addr,t)}function iy(i,t){i.uniform3uiv(this.addr,t)}function sy(i,t){i.uniform4uiv(this.addr,t)}function ry(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||em,r[a])}function ay(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||im,r[a])}function oy(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sm,r[a])}function ly(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nm,r[a])}function cy(i){switch(i){case 5126:return Wx;case 35664:return qx;case 35665:return $x;case 35666:return Xx;case 35674:return jx;case 35675:return Yx;case 35676:return Jx;case 5124:case 35670:return Zx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Gp(i,t){i.seq.push(t),i.map[t.id]=t}function hy(i,t,e){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(e,c===void 0?new cu(o,i,t):new hu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new uu(o),Gp(e,f)),e=f}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uy=37297,fy=0;function dy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qp=new Xt;function py(i){ee._getMatrix(qp,ee.workingColorSpace,i);let t=`mat3( ${qp.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $p(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(t),o)}else return r}function my(i,t){let e=py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gy(i,t){let e;switch(t){case al:e="Linear";break;case ol:e="Reinhard";break;case ll:e="Cineon";break;case cl:e="ACESFilmic";break;case ul:e="AgX";break;case tr:e="Neutral";break;case hl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new L;function _y(){ee.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sa(i){return i!==""}function Xp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(My,Sy)}var by=new Map;function Sy(i,t){let e=Jt[t];if(e===void 0){let n=by.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(Ey,wy)}function wy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ty(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ry(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function Iy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Py(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ty(e),c=Ay(e),h=Cy(e),f=Ry(e),d=Iy(e),u=vy(e),m=xy(r),v=s.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(g=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=fu(a),a=Xp(a,e),a=jp(a,e),o=fu(o),o=Xp(o,e),o=jp(o,e),a=Yp(a),o=Yp(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=E+g+a,x=E+p+o,A=Wp(s,s.VERTEX_SHADER,w),C=Wp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(C)||"",K=N.trim(),q=O.trim(),j=W.trim(),z=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,C);else{let ct=$p(s,A,"vertex"),pt=$p(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+ct+`
`+pt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||j==="")&&(st=!1);st&&(P.diagnostics={runnable:z,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(C),U=new ar(s,v),S=yy(s,v)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,uy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}var Ly=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}};function Dy(i,t,e,n,s,r,a){let o=new Xr,l=new du,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,P,N,O){let W=N.fog,K=O.geometry,q=S.isMeshStandardMaterial?N.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),z=j&&j.mapping===_a?j.image.height:null,st=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pt=ct!==void 0?ct.length:0,Pt=0;K.morphAttributes.position!==void 0&&(Pt=1),K.morphAttributes.normal!==void 0&&(Pt=2),K.morphAttributes.color!==void 0&&(Pt=3);let qt,Zt,Kt,$;if(st){let ce=Xn[st];qt=ce.vertexShader,Zt=ce.fragmentShader}else qt=S.vertexShader,Zt=S.fragmentShader,l.update(S),Kt=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,It=O.isBatchedMesh===!0,ie=!!S.map,Ye=!!S.matcap,R=!!j,Te=!!S.aoMap,$t=!!S.lightMap,kt=!!S.bumpMap,St=!!S.normalMap,Ae=!!S.displacementMap,Et=!!S.emissiveMap,Yt=!!S.metalnessMap,He=!!S.roughnessMap,De=S.anisotropy>0,T=S.clearcoat>0,y=S.dispersion>0,k=S.iridescence>0,J=S.sheen>0,et=S.transmission>0,X=De&&!!S.anisotropyMap,Ct=T&&!!S.clearcoatMap,ot=T&&!!S.clearcoatNormalMap,wt=T&&!!S.clearcoatRoughnessMap,Tt=k&&!!S.iridescenceMap,rt=k&&!!S.iridescenceThicknessMap,dt=J&&!!S.sheenColorMap,zt=J&&!!S.sheenRoughnessMap,At=!!S.specularMap,ut=!!S.specularColorMap,jt=!!S.specularIntensityMap,D=et&&!!S.transmissionMap,at=et&&!!S.thicknessMap,lt=!!S.gradientMap,vt=!!S.alphaMap,nt=S.alphaTest>0,Q=!!S.alphaHash,bt=!!S.extensions,Wt=hi;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let ve={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:qt,fragmentShader:Zt,defines:S.defines,customVertexShaderID:Kt,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:It,batchingColor:It&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:Ye,envMap:R,envMapMode:R&&j.mapping,envMapCubeUVHeight:z,aoMap:Te,lightMap:$t,bumpMap:kt,normalMap:St,displacementMap:d&&Ae,emissiveMap:Et,normalMapObjectSpace:St&&S.normalMapType===vp,normalMapTangentSpace:St&&S.normalMapType===Jl,metalnessMap:Yt,roughnessMap:He,anisotropy:De,anisotropyMap:X,clearcoat:T,clearcoatMap:Ct,clearcoatNormalMap:ot,clearcoatRoughnessMap:wt,dispersion:y,iridescence:k,iridescenceMap:Tt,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:dt,sheenRoughnessMap:zt,specularMap:At,specularColorMap:ut,specularIntensityMap:jt,transmission:et,transmissionMap:D,thicknessMap:at,gradientMap:lt,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:vt,alphaTest:nt,alphaHash:Q,combine:S.combine,mapUv:ie&&v(S.map.channel),aoMapUv:Te&&v(S.aoMap.channel),lightMapUv:$t&&v(S.lightMap.channel),bumpMapUv:kt&&v(S.bumpMap.channel),normalMapUv:St&&v(S.normalMap.channel),displacementMapUv:Ae&&v(S.displacementMap.channel),emissiveMapUv:Et&&v(S.emissiveMap.channel),metalnessMapUv:Yt&&v(S.metalnessMap.channel),roughnessMapUv:He&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:Ct&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(S.sheenRoughnessMap.channel),specularMapUv:At&&v(S.specularMap.channel),specularColorMapUv:ut&&v(S.specularColorMap.channel),specularIntensityMapUv:jt&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:vt&&v(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(St||De),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(ie||vt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hn,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let M=m[S.type],P;if(M){let N=Xn[M];P=fi.clone(N.uniforms)}else P=S.uniforms;return P}function A(S,M){let P;for(let N=0,O=h.length;N<O;N++){let W=h[N];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Py(i,M,S,r),h.push(P)),P}function C(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:U}}function Uy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,v,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,d,u,m,v,g){let p=a(f,d,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,v,g){let p=a(f,d,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Ny),n.length>1&&n.sort(d||Zp),s.length>1&&s.sort(d||Zp)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function By(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kp,i.set(n,[a])):s>=r.length?(a=new Kp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Dt};break;case"SpotLight":e={position:new L,direction:new L,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vy(i){let t=new Fy,e=Oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ht,a=new Ht;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,E=0,w=0,x=0,A=0,C=0,I=0;c.sort(ky);for(let S=0,M=c.length;S<M;S++){let P=c[S],N=P.color,O=P.intensity,W=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*O,f+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],O);I++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,z=e.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=P.shadow.matrix,E++}n.directional[u]=q,u++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(N).multiplyScalar(O),q.distance=W,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let j=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,j.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=K,x++}v++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(N).multiplyScalar(O),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=q,g++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let j=P.shadow,z=e.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(O),q.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==u||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==E||U.numPointShadows!==w||U.numSpotShadows!==x||U.numSpotMaps!==A||U.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,U.directionalLength=u,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=E,U.numPointShadows=w,U.numSpotShadows=x,U.numSpotMaps=A,U.numLightProbes=I,n.version=zy++)}function l(c,h){let f=0,d=0,u=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let w=c[p];if(w.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(w.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(w.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Qp(i){let t=new Vy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qp(i),t.set(s,[o])):r>=a.length?(o=new Qp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function qy(i,t,e){let n=new Zs,s=new xt,r=new xt,a=new oe,o=new Oo({depthPacking:_p}),l=new zo,c={},h=e.maxTextureSize,f={[ai]:$e,[$e]:ai,[hn]:hn},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Gt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let p=this.type;this.render=function(C,I,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(kn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==$n&&this.type===$n,W=p===$n&&this.type!==$n;for(let K=0,q=C.length;K<q;K++){let j=C[K],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let st=z.getFrameExtents();if(s.multiply(st),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,z.mapSize.y=r.y)),z.map===null||O===!0||W===!0){let pt=this.type!==$n?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new Ke(s.x,s.y,pt),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ct=z.getViewportCount();for(let pt=0;pt<ct;pt++){let Pt=z.getViewport(pt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),N.viewport(a),z.updateMatrices(j,pt),n=z.getFrustum(),x(I,U,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===$n&&E(z,U),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,P)};function E(C,I){let U=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ke(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,U,d,v,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,U,u,v,null)}function w(C,I,U,S){let M=null,P=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=M.uuid,O=I.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let K=W[O];K===void 0&&(K=M.clone(),W[O]=K,I.addEventListener("dispose",A)),M=K}if(M.visible=I.visible,M.wireframe=I.wireframe,S===$n?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:f[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=U}return M}function x(C,I,U,S,M){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===$n)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let O=t.update(C),W=C.material;if(Array.isArray(W)){let K=O.groups;for(let q=0,j=K.length;q<j;q++){let z=K[q],st=W[z.materialIndex];if(st&&st.visible){let ct=w(C,st,S,M);C.onBeforeShadow(i,C,I,U,O,ct,z),i.renderBufferDirect(U,null,O,ct,C,z),C.onAfterShadow(i,C,I,U,O,ct,z)}}}else if(W.visible){let K=w(C,W,S,M);C.onBeforeShadow(i,C,I,U,O,K,null),i.renderBufferDirect(U,null,O,K,C,null),C.onAfterShadow(i,C,I,U,O,K,null)}}let N=C.children;for(let O=0,W=N.length;O<W;O++)x(N[O],I,U,S,M)}function A(C){C.target.removeEventListener("dispose",A);for(let U in c){let S=c[U],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var $y={[Ko]:Qo,[tl]:il,[el]:sl,[es]:nl,[Qo]:Ko,[il]:tl,[sl]:el,[nl]:es};function Xy(i,t){function e(){let D=!1,at=new oe,lt=null,vt=new oe(0,0,0,0);return{setMask:function(nt){lt!==nt&&!D&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){D=nt},setClear:function(nt,Q,bt,Wt,ve){ve===!0&&(nt*=Wt,Q*=Wt,bt*=Wt),at.set(nt,Q,bt,Wt),vt.equals(at)===!1&&(i.clearColor(nt,Q,bt,Wt),vt.copy(at))},reset:function(){D=!1,lt=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,lt=null,vt=null,nt=null;return{setReversed:function(Q){if(at!==Q){let bt=t.get("EXT_clip_control");Q?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),at=Q;let Wt=nt;nt=null,this.setClear(Wt)}},getReversed:function(){return at},setTest:function(Q){Q?Z(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Q){lt!==Q&&!D&&(i.depthMask(Q),lt=Q)},setFunc:function(Q){if(at&&(Q=$y[Q]),vt!==Q){switch(Q){case Ko:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Q}},setLocked:function(Q){D=Q},setClear:function(Q){nt!==Q&&(at&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){D=!1,lt=null,vt=null,nt=null,at=!1}}}function s(){let D=!1,at=null,lt=null,vt=null,nt=null,Q=null,bt=null,Wt=null,ve=null;return{setTest:function(ce){D||(ce?Z(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ce){at!==ce&&!D&&(i.stencilMask(ce),at=ce)},setFunc:function(ce,Jn,Gn){(lt!==ce||vt!==Jn||nt!==Gn)&&(i.stencilFunc(ce,Jn,Gn),lt=ce,vt=Jn,nt=Gn)},setOp:function(ce,Jn,Gn){(Q!==ce||bt!==Jn||Wt!==Gn)&&(i.stencilOp(ce,Jn,Gn),Q=ce,bt=Jn,Wt=Gn)},setLocked:function(ce){D=ce},setClear:function(ce){ve!==ce&&(i.clearStencil(ce),ve=ce)},reset:function(){D=!1,at=null,lt=null,vt=null,nt=null,Q=null,bt=null,Wt=null,ve=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,E=null,w=null,x=null,A=null,C=null,I=new Dt(0,0,0),U=0,S=!1,M=null,P=null,N=null,O=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=j>=2);let st=null,ct={},pt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),qt=new oe().fromArray(pt),Zt=new oe().fromArray(Pt);function Kt(D,at,lt,vt){let nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(D,Q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<lt;bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(at+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}let $={};$[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(es),kt(!1),St(Oh),Z(i.CULL_FACE),Te(kn);function Z(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function mt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,at){return f[D]!==at?(i.bindFramebuffer(D,at),f[D]=at,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=at),!0):!1}function It(D,at){let lt=u,vt=!1;if(D){lt=d.get(at),lt===void 0&&(lt=[],d.set(at,lt));let nt=D.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,bt=nt.length;Q<bt;Q++)lt[Q]=i.COLOR_ATTACHMENT0+Q;lt.length=nt.length,vt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(lt)}function ie(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Ye={[Ii]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};Ye[Zd]=i.MIN,Ye[Kd]=i.MAX;let R={[Qd]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(D,at,lt,vt,nt,Q,bt,Wt,ve,ce){if(D===kn){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),D!==jd){if(D!==g||ce!==S){if((p!==Ii||x!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,x=Ii),ce)switch(D){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,w=null,A=null,C=null,I.set(0,0,0),U=0,g=D,S=ce}return}nt=nt||at,Q=Q||lt,bt=bt||vt,(at!==p||nt!==x)&&(i.blendEquationSeparate(Ye[at],Ye[nt]),p=at,x=nt),(lt!==E||vt!==w||Q!==A||bt!==C)&&(i.blendFuncSeparate(R[lt],R[vt],R[Q],R[bt]),E=lt,w=vt,A=Q,C=bt),(Wt.equals(I)===!1||ve!==U)&&(i.blendColor(Wt.r,Wt.g,Wt.b,ve),I.copy(Wt),U=ve),g=D,S=!1}function $t(D,at){D.side===hn?mt(i.CULL_FACE):Z(i.CULL_FACE);let lt=D.side===$e;at&&(lt=!lt),kt(lt),D.blending===ts&&D.transparent===!1?Te(kn):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function St(D){D!==$d?(Z(i.CULL_FACE),D!==P&&(D===Oh?i.cullFace(i.BACK):D===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),P=D}function Ae(D){D!==N&&(q&&i.lineWidth(D),N=D)}function Et(D,at,lt){D?(Z(i.POLYGON_OFFSET_FILL),(O!==at||W!==lt)&&(i.polygonOffset(at,lt),O=at,W=lt)):mt(i.POLYGON_OFFSET_FILL)}function Yt(D){D?Z(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function He(D){D===void 0&&(D=i.TEXTURE0+K-1),st!==D&&(i.activeTexture(D),st=D)}function De(D,at,lt){lt===void 0&&(st===null?lt=i.TEXTURE0+K-1:lt=st);let vt=ct[lt];vt===void 0&&(vt={type:void 0,texture:void 0},ct[lt]=vt),(vt.type!==D||vt.texture!==at)&&(st!==lt&&(i.activeTexture(lt),st=lt),i.bindTexture(D,at||$[D]),vt.type=D,vt.texture=at)}function T(){let D=ct[st];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(D){qt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qt.copy(D))}function zt(D){Zt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Zt.copy(D))}function At(D,at){let lt=c.get(at);lt===void 0&&(lt=new WeakMap,c.set(at,lt));let vt=lt.get(D);vt===void 0&&(vt=i.getUniformBlockIndex(at,D.name),lt.set(D,vt))}function ut(D,at){let vt=c.get(at).get(D);l.get(at)!==vt&&(i.uniformBlockBinding(at,vt,D.__bindingPointIndex),l.set(at,vt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ct={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,E=null,w=null,x=null,A=null,C=null,I=new Dt(0,0,0),U=0,S=!1,M=null,P=null,N=null,O=null,W=null,qt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:mt,bindFramebuffer:Ft,drawBuffers:It,useProgram:ie,setBlending:Te,setMaterial:$t,setFlipSided:kt,setCullFace:St,setLineWidth:Ae,setPolygonOffset:Et,setScissorTest:Yt,activeTexture:He,bindTexture:De,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:Tt,texImage3D:rt,updateUBOMapping:At,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:wt,texSubImage2D:J,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:Ct,scissor:dt,viewport:zt,reset:jt}}function jy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return u?new OffscreenCanvas(T,y):qr("canvas")}function v(T,y,k){let J=1,et=De(T);if((et.width>k||et.height>k)&&(J=k/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(J*et.width),Ct=Math.floor(J*et.height);f===void 0&&(f=m(X,Ct));let ot=y?m(X,Ct):f;return ot.width=X,ot.height=Ct,ot.getContext("2d").drawImage(T,0,0,X,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+Ct+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,y,k,J,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=y;if(y===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),y===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let Ct=et?Gr:ee.getTransfer(J);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=Ct===le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(T,y){let k;return T?y===null||y===Bi||y===nr?k=i.DEPTH24_STENCIL8:y===Cn?k=i.DEPTH32F_STENCIL8:y===er&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bi||y===nr?k=i.DEPTH_COMPONENT24:y===Cn?k=i.DEPTH_COMPONENT32F:y===er&&(k=i.DEPTH_COMPONENT16),k}function A(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==Nn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function C(T){let y=T.target;y.removeEventListener("dispose",C),U(y),y.isVideoTexture&&h.delete(y)}function I(T){let y=T.target;y.removeEventListener("dispose",I),M(y)}function U(T){let y=n.get(T);if(y.__webglInit===void 0)return;let k=T.source,J=d.get(k);if(J){let et=J[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(T),Object.keys(J).length===0&&d.delete(k)}n.remove(T)}function S(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let k=T.source,J=d.get(k);delete J[y.__cacheKey],a.memory.textures--}function M(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let et=0;et<y.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[J][et]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=T.textures;for(let J=0,et=k.length;J<et;J++){let X=n.get(k[J]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(T)}let P=0;function N(){P=0}function O(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function K(T,y){let k=n.get(T);if(T.isVideoTexture&&Yt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,T,y);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function q(T,y){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){$(k,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function j(T,y){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){$(k,T,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function z(T,y){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Z(k,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let st={[To]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},ct={[ln]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},pt={[xp]:i.NEVER,[wp]:i.ALWAYS,[yp]:i.LESS,[Jh]:i.LEQUAL,[Mp]:i.EQUAL,[Ep]:i.GEQUAL,[bp]:i.GREATER,[Sp]:i.NOTEQUAL};function Pt(T,y){if(y.type===Cn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Nn||y.magFilter===pl||y.magFilter===va||y.magFilter===Ni||y.minFilter===Nn||y.minFilter===pl||y.minFilter===va||y.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,st[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ct[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ct[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==va&&y.minFilter!==Ni||y.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qt(T,y){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",C));let J=y.source,et=d.get(J);et===void 0&&(et={},d.set(J,et));let X=W(y);if(X!==T.__cacheKey){et[X]===void 0&&(et[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),et[X].usedTimes++;let Ct=et[T.__cacheKey];Ct!==void 0&&(et[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(y)),T.__cacheKey=X,T.__webglTexture=et[X].texture}return k}function Zt(T,y,k){return Math.floor(Math.floor(T/k)/y)}function Kt(T,y,k,J){let X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,J,y.data);else{X.sort((rt,dt)=>rt.start-dt.start);let Ct=0;for(let rt=1;rt<X.length;rt++){let dt=X[Ct],zt=X[rt],At=dt.start+dt.count,ut=Zt(zt.start,y.width,4),jt=Zt(dt.start,y.width,4);zt.start<=At+1&&ut===jt&&Zt(zt.start+zt.count-1,y.width,4)===ut?dt.count=Math.max(dt.count,zt.start+zt.count-dt.start):(++Ct,X[Ct]=zt)}X.length=Ct+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let rt=0,dt=X.length;rt<dt;rt++){let zt=X[rt],At=Math.floor(zt.start/4),ut=Math.ceil(zt.count/4),jt=At%y.width,D=Math.floor(At/y.width),at=ut,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,jt,D,at,lt,k,J,y.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function $(T,y,k){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let et=qt(T,y),X=y.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+k);let Ct=n.get(X);if(X.version!==Ct.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ot=ee.getPrimaries(ee.workingColorSpace),wt=y.colorSpace===ui?null:ee.getPrimaries(y.colorSpace),Tt=y.colorSpace===ui||ot===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let rt=v(y.image,!1,s.maxTextureSize);rt=He(y,rt);let dt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),At=w(y.internalFormat,dt,zt,y.colorSpace,y.isVideoTexture);Pt(J,y);let ut,jt=y.mipmaps,D=y.isVideoTexture!==!0,at=Ct.__version===void 0||et===!0,lt=X.dataReady,vt=A(y,rt);if(y.isDepthTexture)At=x(y.format===ir,y.type),at&&(D?e.texStorage2D(i.TEXTURE_2D,1,At,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,dt,zt,null));else if(y.isDataTexture)if(jt.length>0){D&&at&&e.texStorage2D(i.TEXTURE_2D,vt,At,jt[0].width,jt[0].height);for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,zt,ut.data);y.generateMipmaps=!1}else D?(at&&e.texStorage2D(i.TEXTURE_2D,vt,At,rt.width,rt.height),lt&&Kt(y,rt,dt,zt)):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,dt,zt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,At,jt[0].width,jt[0].height,rt.depth);for(let nt=0,Q=jt.length;nt<Q;nt++)if(ut=jt[nt],y.format!==xn)if(dt!==null)if(D){if(lt)if(y.layerUpdates.size>0){let bt=nu(ut.width,ut.height,y.format,y.type);for(let Wt of y.layerUpdates){let ve=ut.data.subarray(Wt*bt/ut.data.BYTES_PER_ELEMENT,(Wt+1)*bt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Wt,ut.width,ut.height,1,dt,ve)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,dt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,dt,zt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,At,ut.width,ut.height,rt.depth,0,dt,zt,ut.data)}else{D&&at&&e.texStorage2D(i.TEXTURE_2D,vt,At,jt[0].width,jt[0].height);for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],y.format!==xn?dt!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,At,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ut.width,ut.height,dt,zt,ut.data):e.texImage2D(i.TEXTURE_2D,nt,At,ut.width,ut.height,0,dt,zt,ut.data)}else if(y.isDataArrayTexture)if(D){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,At,rt.width,rt.height,rt.depth),lt)if(y.layerUpdates.size>0){let nt=nu(rt.width,rt.height,y.format,y.type);for(let Q of y.layerUpdates){let bt=rt.data.subarray(Q*nt/rt.data.BYTES_PER_ELEMENT,(Q+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,dt,zt,bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,zt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,rt.width,rt.height,rt.depth,0,dt,zt,rt.data);else if(y.isData3DTexture)D?(at&&e.texStorage3D(i.TEXTURE_3D,vt,At,rt.width,rt.height,rt.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,zt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,At,rt.width,rt.height,rt.depth,0,dt,zt,rt.data);else if(y.isFramebufferTexture){if(at)if(D)e.texStorage2D(i.TEXTURE_2D,vt,At,rt.width,rt.height);else{let nt=rt.width,Q=rt.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,At,nt,Q,0,dt,zt,null),nt>>=1,Q>>=1}}else if(jt.length>0){if(D&&at){let nt=De(jt[0]);e.texStorage2D(i.TEXTURE_2D,vt,At,nt.width,nt.height)}for(let nt=0,Q=jt.length;nt<Q;nt++)ut=jt[nt],D?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,zt,ut):e.texImage2D(i.TEXTURE_2D,nt,At,dt,zt,ut);y.generateMipmaps=!1}else if(D){if(at){let nt=De(rt);e.texStorage2D(i.TEXTURE_2D,vt,At,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,zt,rt)}else e.texImage2D(i.TEXTURE_2D,0,At,dt,zt,rt);g(y)&&p(J),Ct.__version=X.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Z(T,y,k){if(y.image.length!==6)return;let J=qt(T,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let X=n.get(et);if(et.version!==X.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let Ct=ee.getPrimaries(ee.workingColorSpace),ot=y.colorSpace===ui?null:ee.getPrimaries(y.colorSpace),wt=y.colorSpace===ui||Ct===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!rt?dt[Q]=v(y.image[Q],!0,s.maxCubemapSize):dt[Q]=rt?y.image[Q].image:y.image[Q],dt[Q]=He(y,dt[Q]);let zt=dt[0],At=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),jt=w(y.internalFormat,At,ut,y.colorSpace),D=y.isVideoTexture!==!0,at=X.__version===void 0||J===!0,lt=et.dataReady,vt=A(y,zt);Pt(i.TEXTURE_CUBE_MAP,y);let nt;if(Tt){D&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,jt,zt.width,zt.height);for(let Q=0;Q<6;Q++){nt=dt[Q].mipmaps;for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];y.format!==xn?At!==null?D?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,At,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,jt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,0,0,Wt.width,Wt.height,At,ut,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt,jt,Wt.width,Wt.height,0,At,ut,Wt.data)}}}else{if(nt=y.mipmaps,D&&at){nt.length>0&&vt++;let Q=De(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,At,ut,dt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,dt[Q].width,dt[Q].height,0,At,ut,dt[Q].data);for(let bt=0;bt<nt.length;bt++){let ve=nt[bt].image[Q].image;D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,ve.width,ve.height,At,ut,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,jt,ve.width,ve.height,0,At,ut,ve.data)}}else{D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At,ut,dt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,At,ut,dt[Q]);for(let bt=0;bt<nt.length;bt++){let Wt=nt[bt];D?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,0,0,At,ut,Wt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,bt+1,jt,At,ut,Wt.image[Q])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),X.__version=et.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function mt(T,y,k,J,et,X){let Ct=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),wt=w(k.internalFormat,Ct,ot,k.colorSpace),Tt=n.get(y),rt=n.get(k);if(rt.__renderTarget=y,!Tt.__hasExternalTextures){let dt=Math.max(1,y.width>>X),zt=Math.max(1,y.height>>X);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,X,wt,dt,zt,y.depth,0,Ct,ot,null):e.texImage2D(et,X,wt,dt,zt,0,Ct,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,Ae(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(T,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let J=y.depthTexture,et=J&&J.isDepthTexture?J.type:null,X=x(y.stencilBuffer,et),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Ae(y);Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,T)}else{let J=y.textures;for(let et=0;et<J.length;et++){let X=J[et],Ct=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),wt=w(X.internalFormat,Ct,ot,X.colorSpace),Tt=Ae(y);k&&Et(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,wt,y.width,y.height):Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let et=J.__webglTexture,X=Ae(y);if(y.depthTexture.format===Ws)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===ir)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ie(T){let y=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=J}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=T.texture.mipmaps;J&&J.length>0?It(y.__webglFramebuffer[0],T):It(y.__webglFramebuffer,T)}else if(k){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),Ft(y.__webglDepthbuffer[J],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}else{let J=T.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ft(y.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(T,y,k){let J=n.get(T);y!==void 0&&mt(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ie(T)}function R(T){let y=T.texture,k=n.get(T),J=n.get(y);T.addEventListener("dispose",I);let et=T.textures,X=T.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let wt=0;wt<y.mipmaps.length;wt++)k.__webglFramebuffer[ot][wt]=i.createFramebuffer()}else k.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)k.__webglFramebuffer[ot]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ot=0,wt=et.length;ot<wt;ot++){let Tt=n.get(et[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Et(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){let wt=et[ot];k.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let Tt=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),dt=w(wt.internalFormat,Tt,rt,wt.colorSpace,T.isXRRenderTarget===!0),zt=Ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)mt(k.__webglFramebuffer[ot][wt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt);else mt(k.__webglFramebuffer[ot],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ot=0,wt=et.length;ot<wt;ot++){let Tt=et[ot],rt=n.get(Tt),dt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,rt.__webglTexture),Pt(dt,Tt),mt(k.__webglFramebuffer,T,Tt,i.COLOR_ATTACHMENT0+ot,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,J.__webglTexture),Pt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)mt(k.__webglFramebuffer[wt],T,y,i.COLOR_ATTACHMENT0,ot,wt);else mt(k.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ot,0);g(y)&&p(ot),e.unbindTexture()}T.depthBuffer&&ie(T)}function Te(T){let y=T.textures;for(let k=0,J=y.length;k<J;k++){let et=y[k];if(g(et)){let X=E(T),Ct=n.get(et).__webglTexture;e.bindTexture(X,Ct),p(X),e.unbindTexture()}}}let $t=[],kt=[];function St(T){if(T.samples>0){if(Et(T)===!1){let y=T.textures,k=T.width,J=T.height,et=i.COLOR_BUFFER_BIT,X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(T),ot=y.length>1;if(ot)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let wt=T.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let rt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,et,i.NEAREST),l===!0&&($t.length=0,kt.length=0,$t.push(i.COLOR_ATTACHMENT0+Tt),T.depthBuffer&&T.resolveDepthBuffer===!1&&($t.push(X),kt.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let rt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ae(T){return Math.min(s.maxSamples,T.samples)}function Et(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Yt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function He(T,y){let k=T.colorSpace,J=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==ns&&k!==ui&&(ee.getTransfer(k)===le?(J!==xn||et!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function De(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Ye,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Et}function Yy(i,t){function e(n,s=ui){let r,a=ee.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===jh)return i.RGB;if(n===xn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===xa||n===ya||n===Ma||n===ba)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Sl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Bl||n===Fl||n===Ol||n===zl||n===kl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Wl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Xl||n===jl||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Jy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,v=typeof XRWebGLBinding<"u",g=new mu,p={},E=e.getContextAttributes(),w=null,x=null,A=[],C=[],I=new xt,U=null,S=new qe;S.viewport=new oe;let M=new qe;M.viewport=new oe;let P=[S,M],N=new Jo,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=A[$];return Z===void 0&&(Z=new js,A[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=A[$];return Z===void 0&&(Z=new js,A[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=A[$];return Z===void 0&&(Z=new js,A[$]=Z),Z.getHandSpace()};function K($){let Z=C.indexOf($.inputSource);if(Z===-1)return;let mt=A[Z];mt!==void 0&&(mt.update($.inputSource,$.frame,c||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){let Z=C[$];Z!==null&&(C[$]=null,A[$].disconnect(Z))}O=null,W=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(w),u=null,d=null,f=null,s=null,x=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ft=null,It=null;E.depth&&(It=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=E.stencil?ir:Ws,Ft=E.stencil?nr:Bi);let ie={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ke(d.textureWidth,d.textureHeight,{format:xn,type:Vn,depthTexture:new ra(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ke(u.framebufferWidth,u.framebufferHeight,{format:xn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j($){for(let Z=0;Z<$.removed.length;Z++){let mt=$.removed[Z],Ft=C.indexOf(mt);Ft>=0&&(C[Ft]=null,A[Ft].disconnect(mt))}for(let Z=0;Z<$.added.length;Z++){let mt=$.added[Z],Ft=C.indexOf(mt);if(Ft===-1){for(let ie=0;ie<A.length;ie++)if(ie>=C.length){C.push(mt),Ft=ie;break}else if(C[ie]===null){C[ie]=mt,Ft=ie;break}if(Ft===-1)break}let It=A[Ft];It&&It.connect(mt)}}let z=new L,st=new L;function ct($,Z,mt){z.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(mt.matrixWorld);let Ft=z.distanceTo(st),It=Z.projectionMatrix.elements,ie=mt.projectionMatrix.elements,Ye=It[14]/(It[10]-1),R=It[14]/(It[10]+1),Te=(It[9]+1)/It[5],$t=(It[9]-1)/It[5],kt=(It[8]-1)/It[0],St=(ie[8]+1)/ie[0],Ae=Ye*kt,Et=Ye*St,Yt=Ft/(-kt+St),He=Yt*-kt;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(He),$.translateZ(Yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),It[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let De=Ye+Yt,T=R+Yt,y=Ae-He,k=Et+(Ft-He),J=Te*R/T*De,et=$t*R/T*De;$.projectionMatrix.makePerspective(y,k,J,et,De,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pt($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,mt=$.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),N.near=M.near=S.near=Z,N.far=M.far=S.far=mt,(O!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,W=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ft=$.parent,It=N.cameras;pt(N,Ft);for(let ie=0;ie<It.length;ie++)pt(It[ie],Ft);It.length===2?ct(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Pt($,N,Ft)};function Pt($,Z,mt){mt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Io*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return p[$]};let qt=null;function Zt($,Z){if(h=Z.getViewerPose(c||a),m=Z,h!==null){let mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Ft=!1;mt.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let R=0;R<mt.length;R++){let Te=mt[R],$t=null;if(u!==null)$t=u.getViewport(Te);else{let St=f.getViewSubImage(d,Te);$t=St.viewport,R===0&&(t.setRenderTargetTextures(x,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(x))}let kt=P[R];kt===void 0&&(kt=new qe,kt.layers.enable(R),kt.viewport=new oe,P[R]=kt),kt.matrix.fromArray(Te.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Te.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set($t.x,$t.y,$t.width,$t.height),R===0&&(N.matrix.copy(kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(kt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let R=f.getDepthInformation(mt[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let R=0;R<mt.length;R++){let Te=mt[R].camera;if(Te){let $t=p[Te];$t||($t=new aa,p[Te]=$t);let kt=f.getCameraImage(Te);$t.sourceTexture=kt}}}}for(let mt=0;mt<A.length;mt++){let Ft=C[mt],It=A[mt];Ft!==null&&It!==void 0&&It.update(Ft,Z,c||a)}qt&&qt($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let Kt=new tm;Kt.setAnimationLoop(Zt),this.setAnimationLoop=function($){qt=$},this.dispose=function(){}}},fs=new cn,Ky=new Ht;function Qy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$e&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$e&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),w=E.envMap,x=E.envMapRotation;w&&(g.envMap.value=w,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(fs)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tM(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let x=w.program;n.uniformBlockBinding(E,x)}function c(E,w){let x=s[E.id];x===void 0&&(m(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(E,A);let C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let w=f();E.__bindingPointIndex=w;let x=i.createBuffer(),A=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let w=s[E.id],x=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,I=x.length;C<I;C++){let U=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,M=U.length;S<M;S++){let P=U[S];if(u(P,C,S,A)===!0){let N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],W=0;for(let K=0;K<O.length;K++){let q=O[K],j=v(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,N+W,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,w,x,A){let C=E.value,I=w+"_"+x;if(A[I]===void 0)return typeof C=="number"||typeof C=="boolean"?A[I]=C:A[I]=C.clone(),!0;{let U=A[I];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return A[I]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function m(E){let w=E.uniforms,x=0,A=16;for(let I=0,U=w.length;I<U;I++){let S=Array.isArray(w[I])?w[I]:[w[I]];for(let M=0,P=S.length;M<P;M++){let N=S[M],O=Array.isArray(N.value)?N.value:[N.value];for(let W=0,K=O.length;W<K;W++){let q=O[W],j=v(q),z=x%A,st=z%j.boundary,ct=z+st;x+=st,ct!==0&&A-ct<j.storage&&(x+=A-ct),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=j.storage}}}let C=x%A;return C>0&&(x+=A-C),E.__size=x,E.__cache={},this}function v(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function g(E){let w=E.target;w.removeEventListener("dispose",g);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var tc=class{constructor(t={}){let{canvas:e=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=We;let C=0,I=0,U=null,S=-1,M=null,P=new oe,N=new oe,O=null,W=new Dt(0),K=0,q=e.width,j=e.height,z=1,st=null,ct=null,pt=new oe(0,0,q,j),Pt=new oe(0,0,q,j),qt=!1,Zt=new Zs,Kt=!1,$=!1,Z=new Ht,mt=new L,Ft=new oe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Ye(){return U===null?z:1}let R=n;function Te(b,B){return e.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),R===null){let B="webgl2";if(R=Te(B,b),R===null)throw Te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $t,kt,St,Ae,Et,Yt,He,De,T,y,k,J,et,X,Ct,ot,wt,Tt,rt,dt,zt,At,ut,jt;function D(){$t=new vx(R),$t.init(),At=new Yy(R,$t),kt=new ux(R,$t,t,At),St=new Xy(R,$t),kt.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),Ae=new Mx(R),Et=new Uy,Yt=new jy(R,$t,St,Et,kt,At,Ae),He=new dx(x),De=new _x(x),T=new A0(R),ut=new cx(R,T),y=new xx(R,T,Ae,ut),k=new Sx(R,y,T,Ae),rt=new bx(R,kt,Yt),ot=new fx(Et),J=new Dy(x,He,De,$t,kt,ut,ot),et=new Qy(x,Et),X=new By,Ct=new Hy($t),Tt=new lx(x,He,De,St,k,u,l),wt=new qy(x,k,kt),jt=new tM(R,Ae,kt,St),dt=new hx(R,$t,Ae),zt=new yx(R,$t,Ae),Ae.programs=J.programs,x.capabilities=kt,x.extensions=$t,x.properties=Et,x.renderLists=X,x.shadowMap=wt,x.state=St,x.info=Ae}D();let at=new gu(x,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=$t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=$t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(q,j,!1))},this.getSize=function(b){return b.set(q,j)},this.setSize=function(b,B,H=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,j=B,e.width=Math.floor(b*z),e.height=Math.floor(B*z),H===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(q*z,j*z).floor()},this.setDrawingBufferSize=function(b,B,H){q=b,j=B,z=H,e.width=Math.floor(b*H),e.height=Math.floor(B*H),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(pt)},this.setViewport=function(b,B,H,G){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,B,H,G),St.viewport(P.copy(pt).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(Pt)},this.setScissor=function(b,B,H,G){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,B,H,G),St.scissor(N.copy(Pt).multiplyScalar(z).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){St.setScissorTest(qt=b)},this.setOpaqueSort=function(b){st=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,H=!0){let G=0;if(b){let F=!1;if(U!==null){let it=U.texture.format;F=it===Ml||it===yl||it===xl}if(F){let it=U.texture.type,ft=it===Vn||it===Bi||it===er||it===nr||it===gl||it===_l,yt=Tt.getClearColor(),gt=Tt.getClearAlpha(),Ot=yt.r,Vt=yt.g,Lt=yt.b;ft?(m[0]=Ot,m[1]=Vt,m[2]=Lt,m[3]=gt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=Ot,v[1]=Vt,v[2]=Lt,v[3]=gt,R.clearBufferiv(R.COLOR,0,v))}else G|=R.COLOR_BUFFER_BIT}B&&(G|=R.DEPTH_BUFFER_BIT),H&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Tt.dispose(),X.dispose(),Ct.dispose(),Et.dispose(),He.dispose(),De.dispose(),k.dispose(),ut.dispose(),jt.dispose(),J.dispose(),at.dispose(),at.removeEventListener("sessionstart",Gn),at.removeEventListener("sessionend",Nu),Vi.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=Ae.autoReset,B=wt.enabled,H=wt.autoUpdate,G=wt.needsUpdate,F=wt.type;D(),Ae.autoReset=b,wt.enabled=B,wt.autoUpdate=H,wt.needsUpdate=G,wt.type=F}function nt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let B=b.target;B.removeEventListener("dispose",Q),bt(B)}function bt(b){Wt(b),Et.remove(b)}function Wt(b){let B=Et.get(b).programs;B!==void 0&&(B.forEach(function(H){J.releaseProgram(H)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,H,G,F,it){B===null&&(B=It);let ft=F.isMesh&&F.matrixWorld.determinant()<0,yt=Wm(b,B,H,G,F);St.setMaterial(G,ft);let gt=H.index,Ot=1;if(G.wireframe===!0){if(gt=y.getWireframeAttribute(H),gt===void 0)return;Ot=2}let Vt=H.drawRange,Lt=H.attributes.position,Qt=Vt.start*Ot,de=(Vt.start+Vt.count)*Ot;it!==null&&(Qt=Math.max(Qt,it.start*Ot),de=Math.min(de,(it.start+it.count)*Ot)),gt!==null?(Qt=Math.max(Qt,0),de=Math.min(de,gt.count)):Lt!=null&&(Qt=Math.max(Qt,0),de=Math.min(de,Lt.count));let Pe=de-Qt;if(Pe<0||Pe===1/0)return;ut.setup(F,G,yt,H,gt);let be,_e=dt;if(gt!==null&&(be=T.get(gt),_e=zt,_e.setIndex(be)),F.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*Ye()),_e.setMode(R.LINES)):_e.setMode(R.TRIANGLES);else if(F.isLine){let Nt=G.linewidth;Nt===void 0&&(Nt=1),St.setLineWidth(Nt*Ye()),F.isLineSegments?_e.setMode(R.LINES):F.isLineLoop?_e.setMode(R.LINE_LOOP):_e.setMode(R.LINE_STRIP)}else F.isPoints?_e.setMode(R.POINTS):F.isSprite&&_e.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))_e.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Nt=F._multiDrawStarts,Re=F._multiDrawCounts,re=F._multiDrawCount,un=gt?T.get(gt).bytesPerElement:1,ys=Et.get(G).currentProgram.getUniforms();for(let fn=0;fn<re;fn++)ys.setValue(R,"_gl_DrawID",fn),_e.render(Nt[fn]/un,Re[fn])}else if(F.isInstancedMesh)_e.renderInstances(Qt,Pe,F.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,Nt);_e.renderInstances(Qt,Pe,Re)}else _e.render(Qt,Pe)};function ve(b,B,H){b.transparent===!0&&b.side===hn&&b.forceSinglePass===!1?(b.side=$e,b.needsUpdate=!0,Na(b,B,H),b.side=ai,b.needsUpdate=!0,Na(b,B,H),b.side=hn):Na(b,B,H)}this.compile=function(b,B,H=null){H===null&&(H=b),p=Ct.get(H),p.init(B),w.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let it=F.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let yt=it[ft];ve(yt,H,F),G.add(yt)}else ve(it,H,F),G.add(it)}),p=w.pop(),G},this.compileAsync=function(b,B,H=null){let G=this.compile(b,B,H);return new Promise(F=>{function it(){if(G.forEach(function(ft){Et.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){F(b);return}setTimeout(it,10)}$t.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ce=null;function Jn(b){ce&&ce(b)}function Gn(){Vi.stop()}function Nu(){Vi.start()}let Vi=new tm;Vi.setAnimationLoop(Jn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(b){ce=b,at.setAnimationLoop(b),b===null?Vi.stop():Vi.start()},at.addEventListener("sessionstart",Gn),at.addEventListener("sessionend",Nu),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,B,U),p=Ct.get(b,w.length),p.init(B),w.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Zt.setFromProjectionMatrix(Z,Un,B.reversedDepth),$=this.localClippingEnabled,Kt=ot.init(this.clippingPlanes,$),g=X.get(b,E.length),g.init(),E.push(g),at.enabled===!0&&at.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&bc(it,B,-1/0,x.sortObjects)}bc(b,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,ct),ie=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ie&&Tt.addToRenderList(g,b),this.info.render.frame++,Kt===!0&&ot.beginShadows();let H=p.state.shadowsArray;wt.render(H,b,B),Kt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(F.length>0)for(let ft=0,yt=it.length;ft<yt;ft++){let gt=it[ft];Fu(G,F,b,gt)}ie&&Tt.render(b);for(let ft=0,yt=it.length;ft<yt;ft++){let gt=it[ft];Bu(g,b,gt,gt.viewport)}}else F.length>0&&Fu(G,F,b,B),ie&&Tt.render(b),Bu(g,b,B);U!==null&&I===0&&(Yt.updateMultisampleRenderTarget(U),Yt.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(x,b,B),ut.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],Kt===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function bc(b,B,H,G){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Zt.intersectsSprite(b)){G&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let ft=k.update(b),yt=b.material;yt.visible&&g.push(b,ft,yt,H,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Zt.intersectsObject(b))){let ft=k.update(b),yt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(yt)){let gt=ft.groups;for(let Ot=0,Vt=gt.length;Ot<Vt;Ot++){let Lt=gt[Ot],Qt=yt[Lt.materialIndex];Qt&&Qt.visible&&g.push(b,ft,Qt,H,Ft.z,Lt)}}else yt.visible&&g.push(b,ft,yt,H,Ft.z,null)}}let it=b.children;for(let ft=0,yt=it.length;ft<yt;ft++)bc(it[ft],B,H,G)}function Bu(b,B,H,G){let F=b.opaque,it=b.transmissive,ft=b.transparent;p.setupLightsView(H),Kt===!0&&ot.setGlobalState(x.clippingPlanes,H),G&&St.viewport(P.copy(G)),F.length>0&&Ua(F,B,H),it.length>0&&Ua(it,B,H),ft.length>0&&Ua(ft,B,H),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Fu(b,B,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ke(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?Rn:Vn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],ft=G.viewport||P;it.setSize(ft.z*x.transmissionResolutionScale,ft.w*x.transmissionResolutionScale);let yt=x.getRenderTarget(),gt=x.getActiveCubeFace(),Ot=x.getActiveMipmapLevel();x.setRenderTarget(it),x.getClearColor(W),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),ie&&Tt.render(H);let Vt=x.toneMapping;x.toneMapping=hi;let Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Kt===!0&&ot.setGlobalState(x.clippingPlanes,G),Ua(b,H,G),Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let de=0,Pe=B.length;de<Pe;de++){let be=B[de],_e=be.object,Nt=be.geometry,Re=be.material,re=be.group;if(Re.side===hn&&_e.layers.test(G.layers)){let un=Re.side;Re.side=$e,Re.needsUpdate=!0,Ou(_e,H,G,Nt,Re,re),Re.side=un,Re.needsUpdate=!0,Qt=!0}}Qt===!0&&(Yt.updateMultisampleRenderTarget(it),Yt.updateRenderTargetMipmap(it))}x.setRenderTarget(yt,gt,Ot),x.setClearColor(W,K),Lt!==void 0&&(G.viewport=Lt),x.toneMapping=Vt}function Ua(b,B,H){let G=B.isScene===!0?B.overrideMaterial:null;for(let F=0,it=b.length;F<it;F++){let ft=b[F],yt=ft.object,gt=ft.geometry,Ot=ft.group,Vt=ft.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),yt.layers.test(H.layers)&&Ou(yt,B,H,gt,Vt,Ot)}}function Ou(b,B,H,G,F,it){b.onBeforeRender(x,B,H,G,F,it),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(x,B,H,G,b,it),F.transparent===!0&&F.side===hn&&F.forceSinglePass===!1?(F.side=$e,F.needsUpdate=!0,x.renderBufferDirect(H,B,G,F,b,it),F.side=ai,F.needsUpdate=!0,x.renderBufferDirect(H,B,G,F,b,it),F.side=hn):x.renderBufferDirect(H,B,G,F,b,it),b.onAfterRender(x,B,H,G,F,it)}function Na(b,B,H){B.isScene!==!0&&(B=It);let G=Et.get(b),F=p.state.lights,it=p.state.shadowsArray,ft=F.state.version,yt=J.getParameters(b,F.state,it,B,H),gt=J.getProgramCacheKey(yt),Ot=G.programs;G.environment=b.isMeshStandardMaterial?B.environment:null,G.fog=B.fog,G.envMap=(b.isMeshStandardMaterial?De:He).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",Q),Ot=new Map,G.programs=Ot);let Vt=Ot.get(gt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===ft)return ku(b,yt),Vt}else yt.uniforms=J.getUniforms(b),b.onBeforeCompile(yt,x),Vt=J.acquireProgram(yt,gt),Ot.set(gt,Vt),G.uniforms=yt.uniforms;let Lt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),ku(b,yt),G.needsLights=$m(b),G.lightsStateVersion=ft,G.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function zu(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=ar.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function ku(b,B){let H=Et.get(b);H.outputColorSpace=B.outputColorSpace,H.batching=B.batching,H.batchingColor=B.batchingColor,H.instancing=B.instancing,H.instancingColor=B.instancingColor,H.instancingMorph=B.instancingMorph,H.skinning=B.skinning,H.morphTargets=B.morphTargets,H.morphNormals=B.morphNormals,H.morphColors=B.morphColors,H.morphTargetsCount=B.morphTargetsCount,H.numClippingPlanes=B.numClippingPlanes,H.numIntersection=B.numClipIntersection,H.vertexAlphas=B.vertexAlphas,H.vertexTangents=B.vertexTangents,H.toneMapping=B.toneMapping}function Wm(b,B,H,G,F){B.isScene!==!0&&(B=It),Yt.resetTextureUnits();let it=B.fog,ft=G.isMeshStandardMaterial?B.environment:null,yt=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ns,gt=(G.isMeshStandardMaterial?De:He).get(G.envMap||ft),Ot=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,de=!!H.morphAttributes.color,Pe=hi;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pe=x.toneMapping);let be=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_e=be!==void 0?be.length:0,Nt=Et.get(G),Re=p.state.lights;if(Kt===!0&&($===!0||b!==M)){let en=b===M&&G.id===S;ot.setState(G,b,en)}let re=!1;G.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Re.state.version||Nt.outputColorSpace!==yt||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==gt||G.fog===!0&&Nt.fog!==it||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Vt||Nt.morphTargets!==Lt||Nt.morphNormals!==Qt||Nt.morphColors!==de||Nt.toneMapping!==Pe||Nt.morphTargetsCount!==_e)&&(re=!0):(re=!0,Nt.__version=G.version);let un=Nt.currentProgram;re===!0&&(un=Na(G,B,F));let ys=!1,fn=!1,xr=!1,Ie=un.getUniforms(),Sn=Nt.uniforms;if(St.useProgram(un.program)&&(ys=!0,fn=!0,xr=!0),G.id!==S&&(S=G.id,fn=!0),ys||M!==b){St.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ie.setValue(R,"projectionMatrix",b.projectionMatrix),Ie.setValue(R,"viewMatrix",b.matrixWorldInverse);let on=Ie.map.cameraPosition;on!==void 0&&on.setValue(R,mt.setFromMatrixPosition(b.matrixWorld)),kt.logarithmicDepthBuffer&&Ie.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ie.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,fn=!0,xr=!0)}if(F.isSkinnedMesh){Ie.setOptional(R,F,"bindMatrix"),Ie.setOptional(R,F,"bindMatrixInverse");let en=F.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ie.setValue(R,"boneTexture",en.boneTexture,Yt))}F.isBatchedMesh&&(Ie.setOptional(R,F,"batchingTexture"),Ie.setValue(R,"batchingTexture",F._matricesTexture,Yt),Ie.setOptional(R,F,"batchingIdTexture"),Ie.setValue(R,"batchingIdTexture",F._indirectTexture,Yt),Ie.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Ie.setValue(R,"batchingColorTexture",F._colorsTexture,Yt));let En=H.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&rt.update(F,H,un),(fn||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,Ie.setValue(R,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Sn.envMap.value=gt,Sn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),fn&&(Ie.setValue(R,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&qm(Sn,xr),it&&G.fog===!0&&et.refreshFogUniforms(Sn,it),et.refreshMaterialUniforms(Sn,G,z,j,p.state.transmissionRenderTarget[b.id]),ar.upload(R,zu(Nt),Sn,Yt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ar.upload(R,zu(Nt),Sn,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ie.setValue(R,"center",F.center),Ie.setValue(R,"modelViewMatrix",F.modelViewMatrix),Ie.setValue(R,"normalMatrix",F.normalMatrix),Ie.setValue(R,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let en=G.uniformsGroups;for(let on=0,Sc=en.length;on<Sc;on++){let Hi=en[on];jt.update(Hi,un),jt.bind(Hi,un)}}return un}function qm(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function $m(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,B,H){let G=Et.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Et.get(b.texture).__webglTexture=B,Et.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let H=Et.get(b);H.__webglFramebuffer=B,H.__useDefaultFramebuffer=B===void 0};let Xm=R.createFramebuffer();this.setRenderTarget=function(b,B=0,H=0){U=b,C=B,I=H;let G=!0,F=null,it=!1,ft=!1;if(b){let gt=Et.get(b);if(gt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(gt.__webglFramebuffer===void 0)Yt.setupRenderTarget(b);else if(gt.__hasExternalTextures)Yt.rebindTextures(b,Et.get(b.texture).__webglTexture,Et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Lt=b.depthTexture;if(gt.__boundDepthTexture!==Lt){if(Lt!==null&&Et.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(b)}}let Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ft=!0);let Vt=Et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?F=Vt[B][H]:F=Vt[B],it=!0):b.samples>0&&Yt.useMultisampledRTT(b)===!1?F=Et.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?F=Vt[H]:F=Vt,P.copy(b.viewport),N.copy(b.scissor),O=b.scissorTest}else P.copy(pt).multiplyScalar(z).floor(),N.copy(Pt).multiplyScalar(z).floor(),O=qt;if(H!==0&&(F=Xm),St.bindFramebuffer(R.FRAMEBUFFER,F)&&G&&St.drawBuffers(b,F),St.viewport(P),St.scissor(N),St.setScissorTest(O),it){let gt=Et.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,H)}else if(ft){let gt=B;for(let Ot=0;Ot<b.textures.length;Ot++){let Vt=Et.get(b.textures[Ot]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,H,gt)}}else if(b!==null&&H!==0){let gt=Et.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,gt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(b,B,H,G,F,it,ft,yt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){St.bindFramebuffer(R.FRAMEBUFFER,gt);try{let Ot=b.textures[yt],Vt=Ot.format,Lt=Ot.type;if(!kt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-G&&H>=0&&H<=b.height-F&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+yt),R.readPixels(B,H,G,F,At.convert(Vt),At.convert(Lt),it))}finally{let Ot=U!==null?Et.get(U).__webglFramebuffer:null;St.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,B,H,G,F,it,ft,yt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt)if(B>=0&&B<=b.width-G&&H>=0&&H<=b.height-F){St.bindFramebuffer(R.FRAMEBUFFER,gt);let Ot=b.textures[yt],Vt=Ot.format,Lt=Ot.type;if(!kt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.bufferData(R.PIXEL_PACK_BUFFER,it.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+yt),R.readPixels(B,H,G,F,At.convert(Vt),At.convert(Lt),0);let de=U!==null?Et.get(U).__webglFramebuffer:null;St.bindFramebuffer(R.FRAMEBUFFER,de);let Pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ap(R,Pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,it),R.deleteBuffer(Qt),R.deleteSync(Pe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,H=0){let G=Math.pow(2,-H),F=Math.floor(b.image.width*G),it=Math.floor(b.image.height*G),ft=B!==null?B.x:0,yt=B!==null?B.y:0;Yt.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,ft,yt,F,it),St.unbindTexture()};let jm=R.createFramebuffer(),Ym=R.createFramebuffer();this.copyTextureToTexture=function(b,B,H=null,G=null,F=0,it=null){it===null&&(F!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=F,F=0):it=0);let ft,yt,gt,Ot,Vt,Lt,Qt,de,Pe,be=b.isCompressedTexture?b.mipmaps[it]:b.image;if(H!==null)ft=H.max.x-H.min.x,yt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,Ot=H.min.x,Vt=H.min.y,Lt=H.isBox3?H.min.z:0;else{let En=Math.pow(2,-F);ft=Math.floor(be.width*En),yt=Math.floor(be.height*En),b.isDataArrayTexture?gt=be.depth:b.isData3DTexture?gt=Math.floor(be.depth*En):gt=1,Ot=0,Vt=0,Lt=0}G!==null?(Qt=G.x,de=G.y,Pe=G.z):(Qt=0,de=0,Pe=0);let _e=At.convert(B.format),Nt=At.convert(B.type),Re;B.isData3DTexture?(Yt.setTexture3D(B,0),Re=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Re=R.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Re=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let re=R.getParameter(R.UNPACK_ROW_LENGTH),un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ys=R.getParameter(R.UNPACK_SKIP_PIXELS),fn=R.getParameter(R.UNPACK_SKIP_ROWS),xr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Lt);let Ie=b.isDataArrayTexture||b.isData3DTexture,Sn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let En=Et.get(b),en=Et.get(B),on=Et.get(En.__renderTarget),Sc=Et.get(en.__renderTarget);St.bindFramebuffer(R.READ_FRAMEBUFFER,on.__webglFramebuffer),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let Hi=0;Hi<gt;Hi++)Ie&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(b).__webglTexture,F,Lt+Hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,it,Pe+Hi)),R.blitFramebuffer(Ot,Vt,ft,yt,Qt,de,ft,yt,R.DEPTH_BUFFER_BIT,R.NEAREST);St.bindFramebuffer(R.READ_FRAMEBUFFER,null),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||Et.has(b)){let En=Et.get(b),en=Et.get(B);St.bindFramebuffer(R.READ_FRAMEBUFFER,jm),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ym);for(let on=0;on<gt;on++)Ie?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,En.__webglTexture,F,Lt+on):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,En.__webglTexture,F),Sn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,it,Pe+on):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,it),F!==0?R.blitFramebuffer(Ot,Vt,ft,yt,Qt,de,ft,yt,R.COLOR_BUFFER_BIT,R.NEAREST):Sn?R.copyTexSubImage3D(Re,it,Qt,de,Pe+on,Ot,Vt,ft,yt):R.copyTexSubImage2D(Re,it,Qt,de,Ot,Vt,ft,yt);St.bindFramebuffer(R.READ_FRAMEBUFFER,null),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Sn?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Re,it,Qt,de,Pe,ft,yt,gt,_e,Nt,be.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Re,it,Qt,de,Pe,ft,yt,gt,_e,be.data):R.texSubImage3D(Re,it,Qt,de,Pe,ft,yt,gt,_e,Nt,be):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,it,Qt,de,ft,yt,_e,Nt,be.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,it,Qt,de,be.width,be.height,_e,be.data):R.texSubImage2D(R.TEXTURE_2D,it,Qt,de,ft,yt,_e,Nt,be);R.pixelStorei(R.UNPACK_ROW_LENGTH,re),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ys),R.pixelStorei(R.UNPACK_SKIP_ROWS,fn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,xr),it===0&&B.generateMipmaps&&R.generateMipmap(Re),St.unbindTexture()},this.initRenderTarget=function(b){Et.get(b).__webglFramebuffer===void 0&&Yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Yt.setTextureCube(b,0):b.isData3DTexture?Yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Yt.setTexture2DArray(b,0):Yt.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){C=0,I=0,U=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var cr=8e3,yn=null,eM={i16:Int16Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array,f32:Float32Array,u32:Uint32Array};async function cm(i,t){let e=await fetch(i),n=+e.headers.get("content-length")||142e4,s=e.body.getReader(),r=[],a=0;for(;;){let{done:x,value:A}=await s.read();if(x)break;r.push(A),a+=A.length,t?.(Math.min(1,a/n))}let o=new Uint8Array(a),l=0;for(let x of r)o.set(x,l),l+=x.length;let c=new TextEncoder().encode("jueguitos");for(let x=0;x<4096;x++)o[x]^=c[x%9];let h=await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=new DataView(h).getUint32(4,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(h,8,f))),u=8+f,m=([x,A,C])=>new eM[C](h,u+x,A),v=x=>{let A=m(x.p),C=m(x.n),I=A.length/3,U=new Float32Array(I*3),S=new Float32Array(I*3);for(let P=0;P<I;P++){let N=P*3;U[N]=A[N]/cr,U[N+1]=A[N+2]/cr,U[N+2]=-A[N+1]/cr,S[N]=C[N]/127,S[N+1]=C[N+2]/127,S[N+2]=-C[N+1]/127}let M=new Ce;if(M.setAttribute("position",new ye(U,3)),M.setAttribute("normal",new ye(S,3)),M.setAttribute("skinIndex",new ye(new Uint8Array(m(x.j)),4)),M.setAttribute("skinWeight",new ye(new Uint8Array(m(x.w)),4,!0)),x.c){let P=m(x.c),N=new Float32Array(P.length);for(let O=0;O<P.length;O++)N[O]=(P[O]/255)**2.2;M.setAttribute("color",new ye(N,3))}return x.u&&M.setAttribute("uv",new ye(new Float32Array(m(x.u)),2)),M.setIndex(new ye(new Uint16Array(m(x.i)),1)),M},g={};for(let x in d.chars){g[x]={};for(let A in d.chars[x])g[x][A]=v(d.chars[x][A])}let p={};for(let x in d.shared)p[x]=v(d.shared[x]);let E={};for(let x in d.clips)E[x]={f:d.clips[x].f,loop:d.clips[x].loop,d:m(d.clips[x].d)};let w=d.bones.map(x=>new Ht().compose(new L(x.p[0],x.p[2],-x.p[1]),new sn(x.q[1],x.q[3],-x.q[2],x.q[0]),new L(x.s,x.s,x.s)).invert());return yn={chars:g,sh:p,clips:E,inv:w,nb:d.bones.length,idx:Object.fromEntries(d.bones.map((x,A)=>[x.n,A]))},yn}var nM=new Ee({vertexColors:!0,roughness:.62}),iM=new Ee({vertexColors:!0,roughness:.35}),sM=new Ee({color:"#f4fffc",roughness:.5}),rM=["neutral","alegre","enojado","triste","guino"],am={enojado:1,triste:1},vu=new sn,om=new sn,lm=new L,hr=class{constructor(t,e,n="10",{guantes:s=!1,puno:r="#ff2f92",sombra:a=!0}={}){this.g=new gn,this.id=t;let o=yn.nb,l=Array.from({length:o},()=>new Js);l.forEach(f=>this.g.add(f)),this.h=l,this.sk=new ia(l,yn.inv),this.m={};let c=(f,d,u)=>{let m=new ea(d,u);return m.bind(this.sk,new Ht),m.frustumCulled=!1,m.castShadow=a,m.receiveShadow=a&&f!=="kit",this.g.add(m),this.m[f]=m,m},h=yn.chars[t];for(let f in h)c(f,h[f],f==="base"?nM:iM);this.tex=new Li(Hu(e,n)),this.tex.colorSpace=We,this.tex.anisotropy=8,this.km=new Ee({map:this.tex,roughness:.8}),c("kit",yn.sh.jersey,this.km),s&&(c("gu",yn.sh.glove,sM),this.pm=new Ee({color:r,roughness:.6}),c("pu",yn.sh.cuff,this.pm)),this.cara("neutral"),this.act=null,this.ant=null,this.mez=1,this.clip("idle",{fade:0}),this.t0=Math.random()*5,this.paso(0)}cara(t){this.exp=t;for(let n of rM)this.m[n]&&(this.m[n].visible=n===t);let e=!!this.m.shut;this.m.open&&(this.m.open.visible=!(e&&am[t])),e&&(this.m.shut.visible=!!am[t])}clip(t,{fade:e=.18,vel:n=1,desde:s=0}={}){this.ant=this.act,this.act={c:yn.clips[t],n:t,t:s,vel:n},this.mez=e?0:1,this.fade=e||1}muestra(t,e,n,s){let{c:r}=t,a=t.t*24;r.loop?a%=r.f:a=Math.min(a,r.f-1);let o=Math.floor(a),l=r.loop?(o+1)%r.f:Math.min(o+1,r.f-1),c=a-o,h=yn.nb*8,f=o*h+e*8,d=l*h+e*8,u=r.d,m=v=>u[f+v]+(u[d+v]-u[f+v])*c;return n.set(m(0)/cr,m(2)/cr,-m(1)/cr),s.set(u[f+4],u[f+6],-u[f+5],u[f+3]).normalize(),om.set(u[d+4],u[d+6],-u[d+5],u[d+3]).normalize(),s.slerp(om,c),m(7)/8e3}paso(t){this.act.t+=t*this.act.vel,this.ant&&(this.ant.t+=t*this.ant.vel),this.mez<1?this.mez=Math.min(1,this.mez+t/this.fade):this.ant=null;let e=this.mez*this.mez*(3-2*this.mez);for(let n=0;n<yn.nb;n++){let s=this.h[n],r=this.muestra(this.act,n,s.position,s.quaternion);if(this.ant){let a=this.muestra(this.ant,n,lm,vu);s.position.lerpVectors(lm,s.position.clone(),e),s.quaternion.copy(vu.slerp(s.quaternion,e)),r=a+(r-a)*e}s.scale.setScalar(r)}this.sk.boneTexture&&(this.sk.boneTexture.needsUpdate=!0)}manos(t,e){let n={c:yn.clips[t],t:e/24},s=new L,r=new L;for(let a of["hand.l","hand.r"])this.muestra(n,yn.idx[a],s,vu),r.add(s);return r.multiplyScalar(.5)}fin(){this.tex.dispose(),this.km.dispose(),this.pm?.dispose(),this.sk.dispose(),this.g.removeFromParent()}};var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aM=new os(-1,1,1,-1,0,1),xu=class extends Ce{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},oM=new xu,Fi=class{constructor(t){this._mesh=new Gt(oM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,aM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nc=class extends Mn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ea=class extends Mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ic=class extends Mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nc(ur),this.copyPass.material.blending=kn,this.clock=new ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ea!==void 0&&(a instanceof Ea?n=!0:a instanceof ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rc=class extends Mn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var hm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fr=class i extends Mn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:Rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ke(r,a,{type:Rn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ke(r,a,{type:Rn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=hm;this.highPassUniforms=fi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fi.clone(ur.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,blending:ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Dt,this._oldClearAlpha=1,this._basic=new _n,this._fsQuad=new Fi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};fr.BlurDirectionX=new xt(1,0);fr.BlurDirectionY=new xt(0,1);var wa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ac=class extends Mn{constructor(){super(),this.uniforms=fi.clone(wa.uniforms),this.material=new ua({name:wa.name,uniforms:this.uniforms,vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader}),this._fsQuad=new Fi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oc=class extends is{constructor(){super();let t=new An;t.deleteAttribute("uv");let e=new Ee({side:$e}),n=new Ee,s=new ma(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pi(t,n,6),o=new Ue;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Gt(t,dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Gt(t,dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Gt(t,dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Gt(t,dr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Gt(t,dr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Gt(t,dr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function dr(i){return new fa({color:0,emissive:16777215,emissiveIntensity:i})}var fe=(i,t,e)=>new L(i,t,e),Fe=(i,t)=>i+Math.random()*(t-i),gs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),yu=i=>(i=gs(i),i*i*(3-2*i)),Mu=i=>1-(1-gs(i))**3,Ta=3.5,bu=3.7,ms=1.9,jn=.24,pr=fe(0,jn,7.2),Aa=.86,um=[[-2.55,2.85],[0,3.05],[2.55,2.85],[-2.6,.5],[0,.42],[2.6,.5]].map(([i,t])=>fe(i,t,0)),mr=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},gr=(i,t={})=>{let e=new Li(i);return e.colorSpace=We,Object.assign(e,t),e},lc=class{constructor(t,e="alta"){this.r=new tc({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Zo,this.r.toneMapping=tr,this.r.toneMappingExposure=1;let n=this.s=new is;this.cam=new qe(40,16/9,.1,200),this.cam.position.set(1.4,2.1,14),this.mira=fe(0,1.8,0),this.t=0,this.anim=0,this.actores=[],this.tareas=new Set,this.fps=[],this.humor=.15,this.camObj=null,this.sac=0;let s=new or(this.r);n.environment=s.fromScene(new oc,.04).texture,n.environmentIntensity=.26,n.background=gr(mr(8,256,(r,a,o)=>{let l=r.createLinearGradient(0,0,0,o);l.addColorStop(0,"#050114"),l.addColorStop(.55,"#170a45"),l.addColorStop(1,"#3a1478"),r.fillStyle=l,r.fillRect(0,0,a,o)})),n.fog=new Kr("#1b0b4e",26,62),this.luces(),this.cancha(),this.gradas(),this.porteria(),this.balon(),this.confeti(),this.armarPost(),this.calidad(e),addEventListener("resize",()=>this.tam()),this.tam()}luces(){let t=this.s;t.add(new pa("#93a2ff","#1a4a44",.55));let e=this.key=new Qs("#fff4e2",2.5);e.position.set(-7,13,12),e.target.position.set(0,0,3),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-4e-4,e.shadow.normalBias=.03,e.shadow.radius=5,Object.assign(e.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}),t.add(e,e.target);for(let[n,s,r,a]of[["#4ad8ff",-9,-7,1.5],["#ff4fae",9,-6,1.5]]){let o=new Qs(n,a);o.position.set(s,7,r),t.add(o)}}cancha(){let t=mr(1024,1024,(o,l,c)=>{for(let h=0;h<16;h++)o.fillStyle=h%2?"#0c4a3d":"#0f5c49",o.fillRect(0,h*c/16,l,c/16+1);for(let h=0;h<26e3;h++)o.fillStyle=`rgba(${Math.random()<.5?"0,40,30":"160,255,200"},.05)`,o.fillRect(Math.random()*l,Math.random()*c,2,5)}),e=gr(t,{wrapS:1e3,wrapT:1e3,anisotropy:8});e.repeat.set(3,3);let n=new Gt(new zn(90,90),new Ee({map:e,roughness:.95}));n.rotation.x=-Math.PI/2,n.position.z=10,n.receiveShadow=!0,this.s.add(n);let s=new Ee({color:"#b9c9d6",roughness:.9}),r=(o,l,c,h)=>{let f=new Gt(new zn(c,h),s);f.rotation.x=-Math.PI/2,f.position.set(o,.012,l),f.receiveShadow=!0,this.s.add(f)};r(0,0,44,.12),r(0,4.2,14.12,.12),r(-7,2.1,.12,4.2),r(7,2.1,.12,4.2),r(0,12.5,30,.12),r(-15,6.25,.12,12.5),r(15,6.25,.12,12.5);let a=new Gt(new la(.17,24),s);a.rotation.x=-Math.PI/2,a.position.set(0,.014,pr.z),this.s.add(a)}gradas(){let t=this.s,e=9,n=23,s=1.12,r=1.7,a=.98,o=2.25,l=12,c=["#170a3d","#211052"].map(j=>new Ee({color:j,roughness:.9})),h=(j,z)=>[(n+j*s)*Math.sin(z),r+j*a,l-(n+j*s)*Math.cos(z)];for(let j=0;j<e;j++){let z=[],st=[],pt=n+j*s-.55,Pt=pt+s+.03,qt=r+j*a;for(let $=0;$<=64;$++){let Z=($/64-.5)*o,mt=Math.sin(Z),Ft=Math.cos(Z);z.push(pt*mt,j?qt-a:0,l-pt*Ft,pt*mt,qt,l-pt*Ft,Pt*mt,qt,l-Pt*Ft)}for(let $=0;$<64;$++){let Z=$*3;st.push(Z,Z+3,Z+4,Z,Z+4,Z+1,Z+1,Z+4,Z+5,Z+1,Z+5,Z+2)}let Zt=new Ce;Zt.setAttribute("position",new ne(z,3)),Zt.setIndex(st),Zt.computeVertexNormals();let Kt=new Gt(Zt,c[j%2]);Kt.material.side=hn,t.add(Kt)}let f=[];for(let j=0;j<e;j++){let z=Math.floor((n+j*s)*o/.82);for(let st=0;st<z;st++)Math.random()<.93&&f.push(h(j,((st+.5*(j%2)+Fe(-.12,.12))/z-.5)*o))}let d=f.sort(()=>Math.random()-.5),u=this.nPub=d.length,m=new li(.38,10,7),v=new li(.3,10,7),g=new oa(.09,.34,2,6);m.scale(1,1.2,1);let p=new Float32Array(u),E=new Ht,w=new Dt,x=["#ff3d9a","#7a3df0","#2ad8d0","#ffd640","#e9e4ff","#ff7a3c","#4e6bf0"],A=["#f6c453","#8a5a3c","#f2a48c","#b9b4c9","#ffe3c2","#e07a3a"];this.uP={t:{value:0},e:{value:.15}};let C=j=>(j.onBeforeCompile=z=>{z.uniforms.uT=this.uP.t,z.uniforms.uE=this.uP.e,z.vertexShader=`attribute float fase;uniform float uT;uniform float uE;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float q=abs(sin(uT*(3.2+uE*3.)+fase*6.283));transformed.y+=q*(.05+uE*.62)*(.5+.5*fract(fase*7.3));`)},j),I=(j,z,st,ct=0)=>{let pt=j.clone();pt.setAttribute("fase",new ss(p,1));let Pt=new Pi(pt,C(new Ee({roughness:.85})),u);return d.forEach((qt,Zt)=>{p[Zt]=p[Zt]||Math.random(),E.makeTranslation(qt[0]+ct,qt[1]+st,qt[2]),Pt.setMatrixAt(Zt,E),Pt.setColorAt(Zt,w.set(z[Math.floor(p[Zt]*997)%z.length]))}),Pt.material.color.setScalar(.36),Pt.material.envMapIntensity=.5,Pt.frustumCulled=!1,t.add(Pt),Pt};this.pub=[I(m,x,.36),I(v,A,.98),I(g,A,1.2,-.36),I(g,A,1.2,.36)];let U=260,S=new Float32Array(U*3),M=new Float32Array(U);for(let j=0;j<U;j++){let z=f[Math.floor(Math.random()*f.length)];S.set([z[0]*.985,z[1]+Fe(.9,1.5),z[2]+.3],j*3),M[j]=Math.random()}let P=new Ce;P.setAttribute("position",new ye(S,3)),P.setAttribute("fase",new ye(M,1)),t.add(new sa(P,new Le({transparent:!0,depthWrite:!1,blending:ci,uniforms:{t:this.uP.t,e:this.uP.e},vertexShader:"attribute float fase;uniform float t;uniform float e;varying float a;void main(){float k=fract(t*(.16+fase*.2)+fase*13.);a=smoothstep(.0,.02,k)*(1.-smoothstep(.02,.10+e*.1,k));vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a*260./-m.z;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.97,.9)*a*smoothstep(.5,.0,d)*1.6,1.);}"})));let N=new _n({color:new Dt(2.6,2.5,2.3),fog:!1}),O=new Ee({color:"#1a0d44"}),W=gr(mr(128,128,j=>{let z=j.createRadialGradient(64,64,2,64,64,64);z.addColorStop(0,"rgba(225,225,255,.75)"),z.addColorStop(.3,"rgba(150,150,255,.22)"),z.addColorStop(1,"rgba(90,80,255,0)"),j.fillStyle=z,j.fillRect(0,0,128,128)}));for(let[j,z,st]of[[-19,13.8,-10],[-7,14.4,-19],[7,14.4,-19],[19,13.8,-10]]){let ct=new gn;ct.position.set(j,z,st),ct.lookAt(0,2,8);let pt=new Gt(new An(4.6,2.5,.4),O);ct.add(pt);let Pt=new li(.4,14,10);for(let Kt=0;Kt<4;Kt++)for(let $=0;$<2;$++){let Z=new Gt(Pt,N);Z.position.set(-1.6+Kt*1.07,-.55+$*1.1,.25),Z.scale.z=.4,ct.add(Z)}let qt=new ta(new Ys({map:W,blending:ci,depthWrite:!1,fog:!1}));qt.scale.set(15,11,1),qt.position.z=1.2,ct.add(qt),t.add(ct);let Zt=new Gt(new rs(.22,.3,z,10),O);Zt.position.set(j,z/2-1,st-.4),t.add(Zt)}this.led=mr(2048,64,()=>{}),this.ledT=gr(this.led,{wrapS:1e3}),this.ledT.repeat.set(1.6,1),this.letrero("Jueguitos"),new _n({map:this.ledT,toneMapped:!1}).color.setScalar(.92);let q=(j,z,st,ct,pt)=>{let Pt=this.ledT.clone();Pt.repeat.set(pt,1);let qt=new Gt(new An(j,1,.16),[O,O,O,O,new _n({map:Pt,color:"#b5b0c8"}),O]);qt.position.set(z,.5,st),qt.rotation.y=ct,t.add(qt),(this.ledM||=[]).push(Pt)};q(30,0,-5.6,0,1),q(16,-20.7,-.6,.72,.53),q(16,20.7,-.6,-.72,.53)}letrero(t,e="#ff2f92",n="#25e6d6"){let s=this.led.getContext("2d"),r=[["#12063a","#ffffff"],[e,"#ffffff"],["#12063a",n],[n,"#12063a"]];s.font="400 46px Anton, Impact, sans-serif",s.textAlign="center",s.textBaseline="middle",t=[].concat(t);for(let a=0;a<8;a++){let o=t[a%t.length];s.fillStyle=r[a%4][0],s.fillRect(a*256,0,257,64),s.fillStyle=r[a%4][1],s.fillText(o,a*256+128,35,236)}this.ledT.needsUpdate=!0,this.ledM?.forEach(a=>a.needsUpdate=!0)}porteria(){let t=this.s,e=new Ee({color:"#ffffff",roughness:.3}),n=(u,m,v)=>{let g=m.clone().sub(u),p=new Gt(new rs(v,v,g.length(),16),e);p.position.copy(u).addScaledVector(g,.5),p.quaternion.setFromUnitVectors(fe(0,1,0),g.normalize()),p.castShadow=!0,t.add(p)},s=Ta+.1,r=bu+.1;n(fe(-s,0,0),fe(-s,r,0),.1),n(fe(s,0,0),fe(s,r,0),.1),n(fe(-s-.1,r,0),fe(s+.1,r,0),.1);for(let u of[-s,s])n(fe(u,r,0),fe(u,r,-.9),.045),n(fe(u,r,-.9),fe(u,0,-ms),.045);let a=mr(64,64,u=>{u.clearRect(0,0,64,64),u.strokeStyle="#fff",u.lineWidth=7,u.strokeRect(0,0,64,64)}),o=gr(a,{wrapS:1e3,wrapT:1e3,anisotropy:8}),l=(u,m)=>{let v=o.clone();return v.repeat.set(u,m),new _n({map:v,transparent:!0,side:hn,depthWrite:!1,color:"#c9cdf5",opacity:.85})},c=new zn(2*s,1,28,14),h=c.attributes.position;for(let u=0;u<h.count;u++){let m=h.getY(u)+.5;h.setXYZ(u,h.getX(u),m*r,-ms+(ms-.9)*m)}this.red=new Gt(c,l(26,14)),this.red0=h.array.slice(),t.add(this.red);let f=new zn(2*s,.9),d=new Gt(f,l(26,3.4));d.rotation.x=-Math.PI/2,d.position.set(0,r,-.45),t.add(d);for(let u of[-s,s]){let m=new Ce;m.setAttribute("position",new ne([u,0,0,u,0,-ms,u,r,-.9,u,r,0],3)),m.setAttribute("uv",new ne([0,0,1,0,.47,1,0,1],2)),m.setIndex([0,1,2,0,2,3]),t.add(new Gt(m,l(7,14)))}this.golpe=null}balon(){let t=1.618033988749895,e=[];for(let u of[1,-1])for(let m of[t,-t])e.push([0,u,m],[u,m,0],[m,0,u]);let n=Math.hypot(1,t);e.forEach(u=>u.forEach((m,v)=>u[v]=m/n));let s=(u,m)=>u[0]*m[0]+u[1]*m[1]+u[2]*m[2],r=e.map((u,m)=>e.map((v,g)=>[s(u,v),g]).filter(([v,g])=>g!==m&&v>.4).map(v=>v[1])),a=e.map((u,m)=>{let v=e[r[m][0]],g=s(u,v),p=v.map((w,x)=>w-u[x]*g),E=Math.hypot(...p);return p=p.map(w=>w/E),[p,[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]]]}),o=512,l=256,c=mr(o,l,u=>{let m=u.createImageData(o,l),v=Math.PI/5;for(let g=0;g<l;g++)for(let p=0;p<o;p++){let E=(g+.5)/l*Math.PI,w=(p+.5)/o*2*Math.PI,x=[-Math.cos(w)*Math.sin(E),Math.cos(E),Math.sin(w)*Math.sin(E)],A=0,C=-2;e.forEach((P,N)=>{let O=s(P,x);O>C&&(C=O,A=N)});let I=Math.acos(Math.min(1,C)),U=Math.atan2(s(a[A][1],x),s(a[A][0],x)),S=.36*Math.cos(v)/Math.cos((U%(2*v)+2*v)%(2*v)-v),M=[246,246,250];if(I<S)M=[24,20,48];else for(let P of r[A]){let N=e[P],O=e[A],W=[O[1]*N[2]-O[2]*N[1],O[2]*N[0]-O[0]*N[2],O[0]*N[1]-O[1]*N[0]],K=Math.hypot(...W);if(Math.abs(s(W,x))/K<.016&&s(N,x)>.35){M=[90,90,120];break}}m.data.set([...M,255],(g*o+p)*4)}u.putImageData(m,0,0)}),h=this.b=new Gt(new li(jn,32,20),new Ee({map:gr(c),roughness:.35}));h.castShadow=!0,h.position.copy(pr),this.s.add(h),this.bv=fe(0,0,0),this.fis=!1;let f=14;this.est=[];let d=new _n({color:"#8ff6ec",transparent:!0,blending:ci,depthWrite:!1});for(let u=0;u<f;u++){let m=new Gt(new li(jn*.9*(1-u/f),10,8),d.clone());m.material.opacity=0,this.s.add(m),this.est.push(m)}this.hist=[]}confeti(){let e=new zn(.13,.2),n=this.cf=new Pi(e,new Ee({side:hn,roughness:.5,emissive:"#444444"}),420),s=new Dt;this.cp=Array.from({length:420},(a,o)=>(n.setColorAt(o,s.set(["#ff3d9a","#25e6d6","#ffd640","#ffffff","#7a3df0"][o%5])),{p:fe(0,-5,0),v:fe(0,0,0),r:Fe(0,6),w:Fe(-7,7),viva:!1})),n.frustumCulled=!1,this.s.add(n);let r=new Ht().makeTranslation(0,-9,0);for(let a=0;a<420;a++)n.setMatrixAt(a,r)}lanzarConfeti(t=fe(0,0,3),e=1,n){let s=new Dt,r=420*e;this.cp.forEach((a,o)=>{if(r--<=0)return;let l=o%2?-1:1;a.p.set(t.x+l*Fe(4,5.5),Fe(0,.5),t.z+Fe(-1,1)),a.v.set(-l*Fe(1.5,6),Fe(8,14),Fe(-2.5,2.5)),a.viva=!0,n&&this.cf.setColorAt(o,s.set(n[o%n.length]))}),n&&(this.cf.instanceColor.needsUpdate=!0)}armarPost(){this.comp=new sc(this.r),this.comp.addPass(new rc(this.s,this.cam)),this.bloom=new fr(new xt(256,256),.38,.5,.95),this.comp.addPass(this.bloom),this.comp.addPass(new ac)}calidad(t){this.q=t;let e={alta:1,media:.65,baja:.35}[t];this.pub?.forEach((n,s)=>{n.count=Math.floor(this.nPub*e),n.visible=s<2||t!=="baja"}),this.r.shadowMap.enabled=t!=="baja",this.key.castShadow=t!=="baja",this.s.traverse(n=>{n.material&&[].concat(n.material).forEach(s=>s.needsUpdate=!0)}),this.tam()}tam(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight,s=Math.min(devicePixelRatio||1,{alta:1.5,media:1,baja:.7}[this.q]||1);this.r.setPixelRatio(s),this.r.setSize(e,n,!1),this.comp?.setPixelRatio(s),this.comp?.setSize(e,n),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}poner(t,e){this.quitar(),this.idK=t.c;let n=ue(t.c),s=ue(e.c);this.k=new hr(t.p,n,"10"),this.p=new hr(e.p,Vu(s,n),"1",{guantes:!0,puno:s.c[0]==="#f5f7fa"||s.c[0]==="#f7f8fb"?s.c[1]:s.c[0]});for(let r of[this.k,this.p])r.g.scale.setScalar(Aa),this.s.add(r.g),this.actores.push(r);this.reinicio()}vitrina(t,e){this.quitar(),t.forEach((n,s)=>{let r=new hr(n.p,ue(n.c),"10");r.g.scale.setScalar(Aa);let a=t.length,o=(s-(a-1)/2)*Math.min(3.1,11/a);r.g.position.set(o,0,e===void 0?4.5+Math.abs(o)*.1:5),r.g.rotation.y=-o*.07,e===void 0?(r.clip(s%2?"idle":"menu",{desde:s*.4}),r.cara(["alegre","guino","neutral"][s%3])):(r.clip(s===e?"fest":"triste"),r.cara(s===e?"alegre":"triste")),this.s.add(r.g),this.actores.push(r)}),this.b.visible=!1}podio(t=3){let e=[[0,1.75,"#ffc928","#12063a",1],[-2.95,1.15,"#e4e6f5","#35187a",2],[2.95,.7,"#ff8a3c","#12063a",3]],n=4.2;if(!this.pod){this.pod=new gn;for(let[s,r,a,o,l]of e){let c=document.createElement("canvas");c.width=512,c.height=Math.round(512*r/2.85);let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,512,c.height),h.fillStyle="#ffffff55",h.fillRect(0,0,512,14),h.fillStyle=o,h.textAlign="center",h.textBaseline="middle",h.font=`${Math.round(c.height*.82)}px Anton`,h.fillText(l,256,c.height*.55);let f=new Li(c);f.colorSpace=We,f.anisotropy=8;let d=new Ee({color:a,roughness:.45}),u=new Ee({map:f,roughness:.45}),m=new Gt(new An(2.9,r,2.3),[d,d,d,d,u,d]);m.position.set(s,r/2,n),m.castShadow=m.receiveShadow=!0,m.userData.k=l,this.pod.add(m)}this.s.add(this.pod)}return this.pod.visible=!0,this.pod.children.forEach(s=>{s.visible=s.userData.k<=t}),e.map(([s,r])=>[s,r,n+.1])}quitar(){this.pod&&(this.pod.visible=!1),this.tareas.clear(),this.fis=!1,this.vel=1,this.est.forEach(t=>t.material.opacity=0),this.tro&&(this.tro.visible=!1),this.actores.forEach(t=>t.fin()),this.actores=[],this.k=this.p=null}reinicio(){this.tareas.clear(),this.fis=!1,this.b.visible=!0,this.b.position.copy(pr),this.b.scale.setScalar(1),this.golpe=null,this.hist=[],this.est.forEach(t=>t.material.opacity=0),this.k&&(this.k.g.position.set(-1,0,pr.z+2.1),this.k.g.rotation.set(0,Math.PI-.42,0),this.k.clip("idle"),this.k.cara("neutral"),this.p.g.position.set(0,0,.35),this.p.g.rotation.set(0,0,0),this.p.clip("gk"),this.p.cara("enojado"))}camara(t,e,n=0,s){let r={p0:this.cam.position.clone(),m0:this.mira.clone(),f0:this.cam.fov,p:fe(...t),m:fe(...e),f:s||this.cam.fov,t:0,d:n};n?this.camObj=r:(this.cam.position.copy(r.p),this.mira.copy(r.m),this.cam.fov=r.f,this.cam.updateProjectionMatrix(),this.camObj=null)}tarea(t,e){return new Promise(n=>{let s={t:0,d:t,f:e,ok:n};this.tareas.add(s),e(0)})}espera(t){return this.tarea(t,()=>{})}async tirar(t,e,n={},s=!1){let r=t!==e,a=this.k,o=this.p,l=this.b,c=.3;this.camara([3.5,2.7,15.4],[.15,1.55,0],1,32),a.clip("run",{vel:1.25}),a.cara("enojado");let h=a.g.position.clone(),f=fe(c,0,pr.z+.62);await this.tarea(.72,E=>{a.g.position.lerpVectors(h,f,E),a.g.rotation.y=Math.PI-.42*(1-E)-.12}),a.clip("kick",{fade:.06,vel:1.15});let d=7/24/1.15;await this.espera(d),n.patada?.(),this.sac=.12;let u=um[t].clone().add(fe(Fe(-.12,.12),Fe(-.08,.08),0));r||(u.x*=.84,u.z=e===4?.95:1.12);let m=pr.clone(),v=.62,g=m.clone().lerp(u,.5).add(fe((u.x?Math.sign(u.x):Fe(-1,1))*.8,u.y>1.5?.9:.25,0));this.lance(e,r?null:u,v),u.x<0?this.camara([2.9,2.2,6],[u.x*.3,1.75,0],.5,52):this.camara([2.7+u.x*.1,2.2,7],[u.x*.42,1.75,0],.6,46);let p=fe(-1,Fe(-.6,.6),0).normalize();if(await this.tarea(v,E=>{s&&(this.vel=E>.3&&E<1?.3:1);let w=E*(1.18-.18*E),x=1-w;l.position.set(0,0,0).addScaledVector(m,x*x).addScaledVector(g,2*x*w).addScaledVector(u,w*w),l.rotateOnWorldAxis(p,.32),this.rastro()}),this.vel=1,n.contacto?.(r),this.fis=!0,r)this.bv.set(u.x*.5,u.y>1.5?1:.8,-15),this.enRed=!1,this.sac=.22;else{let E=e%3===1;this.bv.set(E?Fe(-1.4,1.4):Math.sign(u.x)*Fe(2.5,4),Fe(2.4,4),Fe(4.5,6.5)),this.sac=.2}return this.humor=1,await this.espera(.55),r}lance(t,e,n){let s=this.p,r=t%3-1,a=t<3,o=n*.12,l=s.g.position.clone(),c=(e||um[t]).clone();if(c.z=0,e||(c.x*=.84),!r){let E=a?"salto":"bajo",w=a?11:9;s.clip(E,{fade:.08,vel:w/24/(n*.95)});let x=s.manos(E,w).multiplyScalar(Aa);this.tarea(1.5,A=>{let C=A*1.5,I=Mu((C-o)/(n-o)),U=gs((C-n)/.45);s.g.position.x=l.x+(c.x-x.x)*I,s.g.position.y=Math.max(0,(c.y-.1-x.y)*I*(a?1:0))*(1-U*U)});return}s.clip("vuelo",{fade:.08,vel:10/24/(n*.8)});let h=-r*(a?.95:1.42),f=s.manos("vuelo",12).multiplyScalar(Aa),d=Math.cos(h),u=Math.sin(h),m=f.x*d-f.y*u,v=f.x*u+f.y*d,g=c.x-m,p=Math.max(-.05,c.y-v);this.tarea(1.9,E=>{let w=E*1.9,x=Mu((w-o)/(n-o)),A=gs((w-n)/.42),C=A*A;s.g.position.x=l.x+g*x+r*.35*Mu(A),s.g.position.y=p*x*(1-C)+.42*C*Aa+(a?0:.22*Math.sin(Math.PI*gs((w-o)/(n-o)))),s.g.rotation.z=h*yu((w-o*.5)/(n*.75))+(-r*1.5-h)*C})}rastro(){this.hist.unshift(this.b.position.clone()),this.hist.length=Math.min(this.hist.length,28),this.est.forEach((t,e)=>{let n=this.hist[Math.min(e*1+1,this.hist.length-1)];n&&t.position.copy(n),t.material.opacity=.3*(1-e/this.est.length)})}async reaccion(t){let[e,n]=t?[this.k,this.p]:[this.p,this.k];if(e.cara("alegre"),n.cara("triste"),t){e.g.rotation.y=.35,e.clip("fest",{fade:.15,vel:1.1});let s=e.g.position;this.lanzarConfeti(fe(s.x,0,s.z),.8,[...ue(this.idK).c.slice(0,3),"#ffffff","#ffd640"]),this.camara([s.x+1.5,1.5,s.z+5],[s.x+.1,1.55,s.z],.55,42),await this.espera(.35),this.p.clip("triste",{fade:.5}),this.levanta(this.p)}else n.clip("triste",{fade:.35}),n.g.rotation.y=Math.PI*.72,await this.levanta(e,.45),e.clip("fest",{fade:.2,vel:1.1}),this.lanzarConfeti(fe(e.g.position.x*.5,0,1.2),.45,["#25e6d6","#ffffff","#ffd640"]),this.camara([e.g.position.x*.8+1.3,1.6,6.4],[e.g.position.x,1.6,.4],.55,40)}levanta(t,e=.6){let n=t.g.position.y,s=t.g.rotation.z;for(let r of[...this.tareas])r.d>1.4&&this.tareas.delete(r);return this.tarea(e,r=>{let a=yu(r);t.g.position.y=n*(1-a),t.g.rotation.z=s*(1-a)})}paso(t){this.t+=t,this.uP.t.value=this.t,this.humor+=(.15-this.humor)*t*.35,this.uP.e.value+=(this.humor-this.uP.e.value)*Math.min(1,t*6),this.ledM.forEach(n=>n.offset.x=this.t*.03);for(let n of[...this.tareas]){n.t+=t;let s=gs(n.t/n.d);n.f(s),s>=1&&(this.tareas.delete(n),n.ok())}this.actores.forEach(n=>n.paso(t)),this.tro?.visible&&(this.tro.rotation.y+=t*.9),this.fis&&this.fisica(t),this.golpe&&this.ondaRed(t);let e=this.camObj;if(e){e.t+=t;let n=yu(e.t/e.d);this.cam.position.lerpVectors(e.p0,e.p,n),this.mira.lerpVectors(e.m0,e.m,n),this.cam.fov=e.f0+(e.f-e.f0)*n,this.cam.updateProjectionMatrix(),n>=1&&(this.camObj=null)}this.sac*=Math.exp(-t*7),this.cam.lookAt(this.mira.x+Math.sin(this.t*.6)*.03+Fe(-1,1)*this.sac*.3,this.mira.y+Math.cos(this.t*.5)*.03+Fe(-1,1)*this.sac*.3,this.mira.z),this.pasoConfeti(t),this.est.forEach(n=>{this.fis&&(n.material.opacity*=Math.exp(-t*6))})}fisica(t){let e=this.b,n=this.bv,s=3;for(let r=0;r<s;r++){let a=t/s;n.y-=11*a,e.position.addScaledVector(n,a),e.position.y<jn&&(e.position.y=jn,n.y<0&&(n.y*=-.52),Math.abs(n.y)<.5&&(n.y=0),n.x*=.93,n.z*=.93);let o=-ms+(ms-.9)*gs(e.position.y/bu)+jn*.6;e.position.z<o&&e.position.z>-ms-1&&Math.abs(e.position.x)<Ta+.1&&n.z<0&&(this.golpe||(this.golpe={x:e.position.x,y:e.position.y,t:0,f:Math.min(1,-n.z/12)}),e.position.z=Math.max(e.position.z,o-.38*this.golpe.f),n.z*=-.07,n.x*=.3,n.y*=.3),e.position.z<0&&Math.abs(e.position.x)>Ta-jn&&(e.position.x=Math.sign(e.position.x)*(Ta-jn),n.x*=-.3)}e.rotateOnWorldAxis(fe(1,0,0),n.z*t/jn*.7),e.rotateOnWorldAxis(fe(0,0,1),-n.x*t/jn*.7)}ondaRed(t){let e=this.golpe;e.t+=t;let n=this.red.geometry.attributes.position,s=this.red0,r=e.f*.75*Math.exp(-e.t*2.6)*Math.cos(e.t*9);for(let a=0;a<n.count;a++){let o=s[a*3],l=s[a*3+1],c=Math.hypot(o-e.x,l-e.y),h=Math.min(1,(Ta+.1-Math.abs(o))*1.6)*Math.min(1,(bu+.1-l)*1.6);n.setZ(a,s[a*3+2]-r*Math.exp(-c*c*.55)*h)}n.needsUpdate=!0,e.t>2.6&&(this.golpe=null)}pasoConfeti(t){let e=new Ht,n=new sn,s=new cn,r=fe(1,1,1),a=!1;this.cp.forEach((o,l)=>{o.viva&&(a=!0,o.v.y-=9*t,o.v.multiplyScalar(Math.exp(-t*1.3)),o.v.y<-2.1&&(o.v.y=-2.1),o.r+=o.w*t,o.p.addScaledVector(o.v,t),o.p.x+=Math.sin(o.r)*t*.6,o.p.y<.02&&(o.p.y=.02,o.v.set(0,0,0),o.w=0),e.compose(o.p,n.setFromEuler(s.set(o.w?o.r:Math.PI/2,o.r*.7,0)),r),this.cf.setMatrixAt(l,e))}),a&&(this.cf.instanceMatrix.needsUpdate=!0)}limpiarConfeti(){this.cp.forEach(e=>{e.viva=!1});let t=new Ht().makeTranslation(0,-9,0);this.cp.forEach((e,n)=>this.cf.setMatrixAt(n,t)),this.cf.instanceMatrix.needsUpdate=!0}planoTurno(t=.9){this.camara([3.9,3,17.6],[-.1,1.75,0],t,32)}dibujar(){this.oculto||(this.q==="alta"?this.comp.render():this.r.render(this.s,this.cam))}correr(){let t=performance.now(),e=n=>{requestAnimationFrame(e);let s=(n-t)/1e3;t=n,s<1&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+s),this.avanza(Math.min(.12,s)),this.dibujar()};requestAnimationFrame(e),setInterval(()=>{let n=performance.now();n-t>200&&(this.avanza(Math.min(1.2,(n-t)/1e3)),t=n)},100)}avanza(t){let e=Math.ceil(t/.05);for(let n=0;n<e;n++)this.paso(t/e*(this.vel||1))}mediaFps(){let t=this.fpsT&&!this.oculto?this.fpsN/this.fpsT:60;return this.fpsN=this.fpsT=0,t}trofeo(t,e){if(!this.tro){let n=this.tro=new gn,s=new Ee({color:"#ffbf2b",metalness:.9,roughness:.22,emissive:"#5a3300",emissiveIntensity:.5}),r=[[0,.5],[.34,.5],[.36,.58],[.16,.66],[.09,.78],[.09,.98],[.2,1.08],[.42,1.3],[.53,1.62],[.56,1.95],[.5,1.96],[.46,1.64],[.3,1.36],[0,1.25]].map(([o,l])=>new xt(o,l));n.add(new Gt(new ca(r,40),s));for(let o of[-1,1]){let l=new Gt(new ha(.27,.055,12,28),s);l.position.set(o*.56,1.6,0),l.scale.y=1.15,n.add(l)}let a=new Gt(new rs(.42,.5,.5,32),new Ee({color:"#2a1270",roughness:.4}));a.position.y=.25,n.add(a),n.traverse(o=>o.castShadow=!0),this.s.add(n)}this.tro.visible=!0,this.tro.position.set(t,0,e)}};var cc=class{constructor(){this.b={},this.vm=.6,this.ve=.8,this.pide=null,this.act=null}async abrir(){if(this.c){this.c.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.c=new t,this.c.resume?.();let e=()=>{let s=this.c.createGain();return s.connect(this.c.destination),s};this.gm=e(),this.ge=e(),this.vol(this.vm,this.ve),this.pub=this.c.createGain(),this.pub.gain.value=0,this.pub.connect(this.ge);let n=async s=>{try{this.b[s]=await this.c.decodeAudioData(await(await fetch(`s/${s}.mp3`)).arrayBuffer())}catch{}};if(await Promise.all(["silbato","patada","gol","uy"].map(n)),await n("menu"),this.musica(this.pide,!0),await n("publico"),this.b.publico){let s=this.c.createBufferSource();s.buffer=this.b.publico,s.loop=!0,s.connect(this.pub),s.start()}await n("partido"),this.musica(this.pide,!0),await n("garra"),await n("pista"),this.musica(this.pide,!0),await n("campana"),this.musica(this.pide,!0),await n("casa"),this.musica(this.pide,!0),await n("escon"),this.musica(this.pide,!0),await n("globo"),this.musica(this.pide,!0),await n("esquiva"),this.musica(this.pide,!0),await n("dibuja"),this.musica(this.pide,!0)}vol(t,e){if(this.vm=t,this.ve=e,this.c){let n=this.c.currentTime;this.gm.gain.setTargetAtTime(t*1.05,n,.05),this.ge.gain.setTargetAtTime(e*e*1.2,n,.05)}}musica(t){if(this.pide=t,!this.c||!this.b[t]||this.act?.k===t)return;let e=this.c.currentTime;if(this.act){let r=this.act;r.g.gain.setTargetAtTime(0,e,.35),r.s.stop(e+2)}let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],n.loop=!0,s.gain.value=0,s.gain.setTargetAtTime(t==="partido"?.7:.8,e,.5),n.connect(s).connect(this.gm),n.start(),this.act={k:t,s:n,g:s}}gente(t){this.c&&this.pub.gain.setTargetAtTime(t,this.c.currentTime,.4)}toca(t,e=1){if(!this.c||!this.b[t])return;let n=this.c.createBufferSource(),s=this.c.createGain();n.buffer=this.b[t],s.gain.value=e,n.connect(s).connect(this.ge),n.start()}tono(t,e="square",n=.12){if(!this.c)return;let s=this.c.currentTime;for(let[r,a,o,l]of t){let c=this.c.createOscillator(),h=this.c.createGain();c.type=e,c.frequency.setValueAtTime(r,s+o),l&&c.frequency.exponentialRampToValueAtTime(l,s+o+a),h.gain.setValueAtTime(0,s+o),h.gain.linearRampToValueAtTime(n,s+o+.008),h.gain.exponentialRampToValueAtTime(5e-4,s+o+a),c.connect(h).connect(this.ge),c.start(s+o),c.stop(s+o+a+.02)}}entra(){this.tono([[523,.1,0],[784,.16,.09]],"triangle",.3)}boton(){this.tono([[420,.09,0,760]],"triangle",.28)}tic(t){this.tono([[t?1180:880,.06,0]],"square",.07)}listo(){this.tono([[660,.07,0],[990,.12,.06]],"triangle",.26)}zas(){if(!this.c)return;let t=this.c.sampleRate*.35,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let l=0;l<t;l++)n[l]=Math.random()*2-1;let s=this.c.createBufferSource(),r=this.c.createBiquadFilter(),a=this.c.createGain(),o=this.c.currentTime;s.buffer=e,r.type="bandpass",r.Q.value=1.4,r.frequency.setValueAtTime(400,o),r.frequency.exponentialRampToValueAtTime(3200,o+.22),a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.3,o+.1),a.gain.exponentialRampToValueAtTime(.001,o+.34),s.connect(r).connect(a).connect(this.ge),s.start()}bien(){this.tono([[784,.1,0],[988,.1,.09],[1319,.26,.18]],"triangle",.28)}mal(){this.tono([[330,.16,0,250],[262,.16,.16,200],[196,.5,.32,110]],"sawtooth",.14)}apesta(){this.tono([[95,.18,0,70],[88,.2,.16,60],[80,.55,.34,45]],"sawtooth",.3)}sopla(t){this.tono([[260+420*t,.06,0,330+520*t]],"triangle",.16)}pum(){if(!this.c)return;let t=this.c.sampleRate*.3,e=this.c.createBuffer(1,t,this.c.sampleRate),n=e.getChannelData(0);for(let a=0;a<t;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/t*9);let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=e,r.gain.value=.8,s.connect(r).connect(this.ge),s.start(),this.tono([[180,.18,0,50]],"sine",.5)}chico(){this.tono([[620,.4,0,210],[500,.3,.3,120]],"sawtooth",.1)}redoble(t){if(!this.c)return;let e=this.c.sampleRate,n=Math.floor(e*(t+1.6)),s=this.c.createBuffer(1,n,e),r=s.getChannelData(0),a=0;for(;a<t;){let c=a/t,h=.22+.6*c*c,f=Math.floor(a*e),d=Math.floor(e*.07);for(let u=0;u<d&&f+u<n;u++)r[f+u]+=((Math.random()*2-1)*.75+Math.sin(u/e*6.283*185)*.5)*Math.exp(-u/d*6)*h*(.8+Math.random()*.4);a+=.062-.02*c}for(let c=Math.floor(t*e);c<n;c++){let h=(c-t*e)/e;r[c]+=(Math.random()*2-1)*Math.exp(-h*3.2)*.55+Math.sin(h*6.283*62)*Math.exp(-h*9)*.9}let o=this.c.createBufferSource(),l=this.c.createGain();o.buffer=s,l.gain.value=.75,o.connect(l).connect(this.ge),o.start()}foto(){this.tono([[2400,.03,0],[1500,.05,.05],[900,.05,.1]],"square",.16)}latido(){this.tono([[90,.12,0,60],[80,.16,.2,50]],"sine",.5)}campana(){this.tono([[1568,1.5,0],[2350,1.1,0],[3951,.5,0],[1568,1.2,.16]],"sine",.34)}carta(){this.tono([[900,.05,0,260]],"triangle",.22)}fanfarria(){this.tono([[523,.16,0],[523,.1,.17],[523,.1,.28],[659,.2,.4],[784,.2,.6],[1047,.7,.82],[784,.7,.82],[659,.7,.82]],"sawtooth",.13)}};var uc={uva:"uvas",manzana:"manzanas",naranja:"naranjas",platano:"pl\xE1tanos"},lM=[5,3,3,2,1],fm=i=>{for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i},hc=class{constructor(t){let e=[];for(let s=0;s<(t.length>4?2:1);s++)for(let r in uc)lM.forEach((a,o)=>{for(let l=0;l<a;l++)e.push({f:r,n:o+1})});fm(e);let n=Math.floor(e.length/t.length);this.ids=t,this.mazo={},this.pila={},t.forEach((s,r)=>{this.mazo[s]=e.slice(r*n,(r+1)*n),this.pila[s]=[]}),this.vivos=[...t],this.fuera=[],this.turno=t[0],this.n=0,this.antes=null}encima(t){return this.pila[t].at(-1)||null}cinco(){let t={};for(let e of this.ids){let n=this.encima(e);n&&(t[n.f]=(t[n.f]||0)+n.n)}return Object.keys(t).find(e=>t[e]===5)||null}sigue(t){let e=this.ids.indexOf(t),n=this.ids.length;for(let s=1;s<=n;s++){let r=this.ids[(e+s)%n];if(this.vivos.includes(r))return r}return t}saca(t){this.vivos.includes(t)&&(this.vivos=this.vivos.filter(e=>e!==t),this.fuera.push(t),this.pila[t].unshift(...this.mazo[t].splice(0)),this.turno===t&&(this.turno=this.sigue(t)))}tira(t){return this.turno!==t||!this.vivos.includes(t)?!1:(this.antes=this.cinco(),this.pila[t].push(this.mazo[t].pop()),this.n++,this.turno=this.sigue(t),this.mazo[t].length||this.saca(t),!0)}buena(t){return this.cinco()||(t===this.n-1?this.antes:null)}enMesa(){return this.ids.reduce((t,e)=>t+this.pila[e].length,0)}gana(t){let e=this.ids.flatMap(n=>this.pila[n].splice(0));return this.mazo[t].unshift(...fm(e)),this.turno=t,this.n++,this.antes=null,e.length}paga(t){let e=0,n=t,s=this.vivos.length-1;for(let r=0;r<s&&this.mazo[t].length;r++)n=this.sigue(n),this.mazo[n].unshift(this.mazo[t].pop()),e++;return this.mazo[t].length||this.saca(t),e}total(){return this.ids.reduce((t,e)=>t+this.mazo[e].length+this.pila[e].length,0)}};var _r=null,Su=null,cM=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>e(new Error("No carg\xF3 "+i)),document.head.append(n)}),fc=class{constructor(){this.v=document.createElement("video"),this.v.muted=!0,this.v.playsInline=!0,this.lm=null,this.t=0,this.on=!1,this.ms=0,this.im=document.createElement("canvas"),this.hay=!1}get ar(){return this.v.videoWidth?this.v.videoWidth/this.v.videoHeight:16/9}async abre(){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error("sin c\xE1mara"),{name:"NotFoundError"});if(this.s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"}}),this.fin){this.cierra();return}if(this.v.srcObject=this.s,await this.v.play(),this.on=!0,!_r){Su||=(async()=>{let t=new URL("v/",document.baseURI).href;window.Pose||await cM(t+"pose.js");let e=new window.Pose({locateFile:n=>t+n});return e.setOptions({modelComplexity:1,smoothLandmarks:!0,minDetectionConfidence:.55,minTrackingConfidence:.5}),await e.initialize(),e})();try{_r=await Su}catch(t){throw Su=null,t}}_r.reset?.(),_r.onResults(t=>{this.lm=t.poseLandmarks||null,this.t=performance.now();let e=t.image?.width,n=t.image?.height;e&&this.on&&((this.im.width!==e||this.im.height!==n)&&(this.im.width=e,this.im.height=n),this.im.getContext("2d").drawImage(t.image,0,0),this.hay=!0)}),this.gira()}async gira(){let t=0,e=!1;for(;this.on;){if(this.v.readyState>=2){let n=performance.now();try{await _r.send({image:this.v})}catch(s){console.warn(s),await new Promise(r=>setTimeout(r,400))}this.ms+=(performance.now()-n-this.ms)*.15,!e&&++t>40&&this.ms>130&&(e=!0,_r.setOptions({modelComplexity:0}))}await new Promise(n=>setTimeout(n,16))}}cuadro(){return this.hay?this.im:this.v}puntos(){return performance.now()-this.t<900?this.lm:null}cierra(){this.on=!1,this.fin=!0,this.s?.getTracks().forEach(t=>t.stop()),this.v.srcObject=null,this.lm=null}};var di=(i,t)=>i+Math.random()*(t-i),dm=i=>i[Math.floor(Math.random()*i.length)],Ca=Math.hypot,pi=(i,t,e=.5)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Ra=3,pm=25;function mm(i,t){if(!i||i.length<29)return null;let e=i.map(u=>[(1-u.x)*t,u.y]),n=u=>(i[u].visibility??1)>.5,s=u=>e[u][0]>-.02&&e[u][0]<t+.02&&e[u][1]>-.03&&e[u][1]<1.03;if(![11,12,23,24].some(u=>n(u)&&s(u))||!(n(0)||n(7)||n(8)))return null;let r=pi(e[11],e[12]),a=pi(e[23],e[24]),o=Math.max(.045,Math.min(.34,Math.max(Ca(e[11][0]-e[12][0],e[11][1]-e[12][1]),Ca(r[0]-a[0],r[1]-a[1])*.6))),l=pi(pi(e[7],e[8]),e[0],.3),c=[{n:"cabeza",a:[l[0],l[1]-o*.1],b:[l[0],l[1]+o*.08],r:o*.36}],h=(u,m,v,g)=>{n(m)&&n(v)&&c.push({n:u,a:e[m],b:e[v],r:o*g})};c.push({n:"torso",a:pi(e[11],e[23],.08),b:e[23],r:o*.2},{n:"torso",a:pi(e[12],e[24],.08),b:e[24],r:o*.2},{n:"torso",a:r,b:a,r:o*.3});for(let u of[0,1])h("brazo",11+u,13+u,.15),h("brazo",13+u,15+u,.13),n(15+u)&&n(19+u)&&c.push({n:"mano",a:e[15+u],b:pi(e[15+u],e[19+u],1.25),r:o*.12}),h("pierna",23+u,25+u,.2),h("pierna",25+u,27+u,.15),n(27+u)&&n(31+u)&&e[31+u]&&c.push({n:"pie",a:e[27+u],b:e[31+u],r:o*.11});let f=c.flatMap(u=>[u.a[0]-u.r,u.a[0]+u.r,u.b[0]-u.r,u.b[0]+u.r]),d=c.flatMap(u=>[u.a[1]-u.r,u.a[1]+u.r,u.b[1]-u.r,u.b[1]+u.r]);return{l:c,w:o,cab:l,h:r,c:a,x0:Math.min(...f),x1:Math.max(...f),y0:Math.min(...d),y1:Math.max(...d),manos:[15,16].filter(n).map(u=>e[u]),entero:n(27)&&n(28)&&s(27)&&s(28)&&s(0),dentro:s(0)&&(s(23)||s(24))}}var dc=(i,t,e,n)=>{let s=Math.abs(i)-e,r=Math.abs(t)-n;return Ca(Math.max(s,0),Math.max(r,0))+Math.min(Math.max(s,r),0)},pc=Math.SQRT1_2;function hM(i,t,e,n=1){return t-=i.x+(i.vx||0)*n,e-=i.y+(i.vy||0)*n,i.t==="o"?Ca(t,e)-i.r:i.t==="c"?dc(t,e,i.r*.88,i.r*.88):i.t==="b"?dc(t,e,i.a,i.h):Math.min(dc((t+e)*pc,(e-t)*pc,i.r,i.r*.27),dc((t+e)*pc,(e-t)*pc,i.r*.27,i.r))}function mc(i,t,e=1){return i.l.filter(n=>t.some(s=>{for(let r=0;r<=8;r++){let[a,o]=pi(n.a,n.b,r/8);if(hM(s,a,o,e)<n.r*.72-i.w*.04)return!0}return!1}))}function uM(i,t,e,n){let s=Math.max(i.y1-i.c[1],i.w),r=e*s*.62,a=([o,l],c)=>{let h=l;return l<i.c[1]?h=l+r:h=l+r*Math.max(0,1-(l-i.c[1])/s),[o+t,h]};return{...i,x0:i.x0+t,x1:i.x1+t,l:i.l.filter(o=>!(n&&(o.n==="brazo"||o.n==="mano"))).map(o=>({...o,a:a(o.a),b:a(o.b)})).concat(n?[-1,1].map(o=>({n:"brazo",a:a([i.h[0]+o*i.w*.5,i.h[1]]),b:a([i.c[0]+o*i.w*.45,i.c[1]]),r:i.w*.14})):[])}}function fM(i,t,e){for(let n of[0,1])for(let s of[0,.4,.75])for(let r=0;r<=26;r++){let a=(r%2?1:-1)*Math.ceil(r/2)*i.w*.25,o=uM(i,a,s,n);if(!(a&&(o.x0<.01||o.x1>e-.01))&&!mc(o,t).length)return!0}return!1}var Eu=["C","C","M","CC","M","CM","A","MM","G","CCM","GC","A","M*M","GM","AC","MMC*","G*","GMC","AM*","G*M"];function gm(i,t,e){let n=Eu[Math.min(i-1,Eu.length-1)],s=1+Math.max(0,i-Eu.length)*.05;for(let r=0;r<90;r++){let a=[],o=t.w;for(let l=0;l<n.length;l++){let c=n[l];if(c==="*")continue;let h=n[l+1]==="*",f;if(c==="A"){let d=t.cab[1]+o*di(.12,.4),u=Math.max(-.02,t.cab[1]-o*1.1);f={t:"b",x:e/2,y:(u+d)/2,a:e/2+.05,h:(d-u)/2,k:"A"}}else{let d=o*s*{C:di(.36,.5),M:di(.62,.8),G:di(1.05,1.3)}[c],u=a.length?null:c==="G"?t.l.find(v=>v.n==="torso"):dm([t.l[0],...t.l.filter(v=>v.n!=="pie"&&v.n!=="pierna")]),m=u?pi(u.a,u.b,Math.random()):[di(t.x0-o*.9,t.x1+o*.9),di(t.y0-o*.1,t.c[1]+o*.6)];f={t:dm(["x","c","o","x"]),x:m[0]+(u?di(-.25,.25)*d:0),y:m[1]+(u?di(-.25,.25)*d:0),r:d,k:c}}if(h){let d=di(1.1,1.8)*o*(Math.random()<.5?-1:1);f.vx=d,f.x-=d}a.push(f)}if(!a.some((l,c)=>l.t!=="b"&&(l.x+(l.vx||0)<l.r*.5||l.x+(l.vx||0)>e-l.r*.5||l.y<l.r*.3||a.some((h,f)=>f<c&&h.t!=="b"&&Ca(h.x+(h.vx||0)-l.x-(l.vx||0),h.y-l.y)<(h.r+l.r)*.9)))&&mc(t,a).length&&fM(t,a,e))return a}return[{t:"x",x:t.l[0].a[0],y:t.l[0].a[1],r:t.w*.45,k:"C"}]}var _m=(i,t)=>i+Math.random()*(t-i),dM=i=>{let t=[...i];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},vm=(i,t)=>{let e=dM(i);if(e.length<=2)return e.map(s=>[s]);e.length%2&&e.push(t);let n=[];for(let s=0;s<e.length;s+=2)n.push([e[s],e[s+1]]);return n},gc=class{constructor(t){this.eq=t.map(e=>({m:e,inf:0,n:0,pum:0,chi:0,esp:0,ev:null,k:0})),this.eq.forEach(e=>this.nuevo(e))}nuevo(t){t.l=0,t.quieto=0,t.min=_m(50,72),t.max=Math.min(99,t.min+_m(19,27))}de(t){return this.eq.find(e=>e.m.includes(t))}infla(t){return t.m[t.inf%t.m.length]}amarra(t){return t.m[(t.inf+1)%t.m.length]}toca(t,e){let n=this.de(t);return!n||this.infla(n)!==t||n.esp>0||!(e>0)?null:(n.quieto=0,n.l+=Math.min(e,12)*2.5,n.l>n.max?(n.pum++,this.sale(n,"pum")):null)}ata(t){let e=this.de(t);return!e||this.amarra(e)!==t||e.esp>0||e.l<10?null:e.l<e.min?(e.chi++,this.sale(e,"chico")):(e.n++,this.sale(e,"bien"))}sale(t,e){return t.ev={t:e,l:Math.min(t.l,100),k:++t.k},t.esp=e==="bien"?.55:.9,this.nuevo(t),t.ev}paso(t){for(let e of this.eq){if(e.esp>0){e.esp-=t;continue}e.quieto+=t,e.quieto>.45&&(e.l=Math.max(0,e.l-7*t))}}cambia(){for(let t of this.eq)t.m.length>1&&t.inf++}orden(){return[...this.eq].sort((t,e)=>e.n-t.n)}gana(){let t=this.orden();return t.length<2||t[0].n>t[1].n?t[0]:null}};var Mc=8,pM=8e3,mM=25e3,we="bot",Ut=()=>Date.now(),ge=+(new URLSearchParams(location.search).get("ritmo")||1),gM=(i,t)=>{try{sessionStorage.setItem(i,JSON.stringify(t))}catch{}},_M=i=>{try{return JSON.parse(sessionStorage.getItem(i))}catch{return null}},_={cod:"",f:"sala",jug:{},orden:[],cfg:{...Cc},modo:"penales",m:null,T:null,cola:[],listos:{},sel:{},tn:"",lim:0,ack:{},u:null,g:null,pron:{},run:0,orden2:null,instr:!1,camp:null,F:null,sac:[]},an=null,tt=null,V=new cc,Cu=null,Sm=!1,Pa=!1,mi=!1,Me=null;var Em=0,Ru="",Y=i=>_.jug[i],tn=()=>_.orden.filter(i=>Y(i)&&!Y(i).fuera),je=i=>i.bot||Ut()-i.visto<pM,xs=()=>tn().find(i=>je(Y(i)))||tn()[0],xc=i=>_.m&&(_.m.a===i?"a":_.m.b===i?"b":null),vc=i=>i==="a"?"b":"a";function vM(){let i=_.m;return{v:1,f:_.f,q:Math.max(0,_.lim-Ut()),seg:_.cfg.seg,tn:_.tn,js:tn().concat(i&&Y(i.a)?.bot?[i.a]:[],i&&Y(i.b)?.bot?[i.b]:[],_.F?.js.includes(we)?[we]:[]).map(t=>{let e=Y(t);return{i:t,n:e.n,p:e.p,c:e.c,o:je(e)?1:0}}),h:xs(),ack:_.ack,modo:_.modo,cfg:_.cfg,m:i&&{a:i.a,b:i.b,t:i.turno,ga:Mi(i,"a"),gb:Mi(i,"b"),ti:i.tiros,k:i.r.a.length+i.r.b.length},ls:Object.keys(_.listos),sel:Object.keys(_.sel),u:_.u,g:_.g,cola:_.cola,T:_.T&&{r:_.T.rondas.map(t=>t.map(e=>[e.a,e.b,e.g])),n:_.nr},instr:_.instr,camp:_.camp,pr:Object.keys(_.pron),F:_.F&&PM(_.F),mj:_.mj?1:0,R:_.R&&{t:_.R.t,k:_.R.k,id:_.R.id,pts:_.R.pts,g:_.R.g,x:_.R.x?1:0,op:_.R.op,ver:_.R.ver??0},sac:_.sac}}var wu=0,bn=()=>{wu||(wu=setTimeout(()=>{wu=0,Em=Ut(),Cu?.enviar(vM())},100))};function _t(){bn(),Ia(),xM()}function xM(){gM("jgt",{cod:_.cod,jug:_.jug,orden:_.orden,cfg:_.cfg,T:_.T,modo:_.modo,instr:_.instr})}function yM(i){if(!i||typeof i.id!="string"||i.id.length>40||i.id===we)return;if(i.t==="v"){bn();return}if(i.t==="h")return MM(i);let t=Y(i.id);if(!(!t||t.fuera)){if(t.visto=Ut(),i.t==="r")return EM(t,i.e);if(i.t==="x"){if(_.f==="dibuja"){let e=_.F;e.P&&i.id===e.P.dib&&i.k===e.P.r&&["dibuja","lista"].includes(e.et)&&Xu(e.tr,i);return}if(_.f==="globo"){if(_.F.et==="juega"&&_.F.js.includes(i.id)&&i.g>0&&i.k===_.F.jk){let e=_.F,n=e.tap[i.id]||0;i.g>n&&(e.tap[i.id]=i.g,Om(i.id,i.g-n))}return}if(_.f==="casa"&&_.F.k&&i.k===_.F.k&&i.id===_.F.tu&&i.s&&typeof i.s=="object"){_.F.buf.push([Ut(),i.s]),_.F.buf.length>6&&_.F.buf.shift(),_.F.ini=1;return}_.f==="garra"&&an&&_.F.js.includes(i.id)&&i.x>=0&&i.x<=1&&an.mueve(_.F.js.indexOf(i.id),+i.x);return}if(i.t==="a"){if(!(i.n>(_.ack[i.id]||0))){bn();return}_.ack[i.id]=i.n,bM(t,i.k,i.v),bn()}}}function MM(i){let t=Y(i.id),e=hf(i.n)||"Jugador",n=Ec.some(c=>c.id===i.p)?i.p:"leon",s=Ba.some(c=>c.id===i.c)?i.c:null,r=new Set(tn().filter(c=>c!==i.id).map(c=>Y(c).c));if(_.m)for(let c of[_.m.a,_.m.b])Y(c)?.bot&&r.add(Y(c).c);if(i.vuelve&&(_.sac=_.sac.filter(c=>c!==i.id)),t?.fuera&&!i.vuelve||_.sac.includes(i.id)){bn();return}if(!t||t.fuera){if(tn().length>=Mc){bn();return}let c=!t;return t=_.jug[i.id]={id:i.id,n:e,p:n,c:s&&!r.has(s)?s:Ba.find(h=>!r.has(h.id)).id,visto:Ut()},(i.n0>0||c)&&(_.ack[i.id]=i.n0||0),_.orden=_.orden.filter(h=>h!==i.id).concat(i.id),_.f!=="sala"&&_.modo==="penales"&&_.cola.push(i.id),V.entra(),_.f==="sala"&&tt&&(tt.humor=.7),_t()}let a=je(t);t.visto=Ut();let o=!a;(_.ack[i.id]||0)>(i.n0||0)+1e3&&(_.ack[i.id]=i.n0),!(_.f!=="sala"&&(xc(i.id)||_.T||_.F))&&(t.n!==e||t.p!==n||s&&s!==t.c&&!r.has(s))&&(t.n=e,t.p=n,s&&!r.has(s)&&(t.c=s),o=!0),o&&_t()}function bM(i,t,e){let n=i.id===xs(),s=xc(i.id);if(t==="zona"&&_.f==="turno"&&s&&e?.tn===_.tn&&!_.sel[s]&&e.z>=0&&e.z<6)_.sel[s]={z:e.z|0},V.listo(),_t();else if(t==="listo"&&_.f==="versus"&&s)_.listos[s]=1,V.listo(),_t();else if(t==="listo"&&_.f==="intro"&&_.F.js.includes(i.id))_.listos[i.id]=1,V.listo(),_t();else if(t==="baja"&&_.f==="garra"&&an&&_.F.js.includes(i.id)){let r=_.F.js.indexOf(i.id);e?.x>=0&&e.x<=1&&an.mueve(r,+e.x),an.baja(r)&&V.boton(),bn()}else if(t==="tira"&&_.f==="campana"&&_.F.et==="juega"&&e?.n===_.F.M.n&&_.F.M.turno===i.id)_.F.tirar=i.id;else if(t==="campana"&&_.f==="campana"&&_.F.et==="juega"&&_.F.M.vivos.includes(i.id))_.F.tq[i.id]??={n:+e?.n||0,ms:Math.max(120,Math.min(6e4,+e?.ms||6e4))};else if(t==="toca"&&_.f==="pista"&&e?.n===_.F.n&&_.F.et==="juega"&&_.F.si.includes(e.a)&&_.F.js.includes(i.id))_.F.tq[i.id]??={a:e.a,ms:Math.max(150,Math.min(6e4,+e.ms||6e4))};else if(t==="mal"&&_.f==="pista"&&e?.n===_.F.n)_.F.mal[i.id]=(_.F.mal[i.id]||0)+1,V.tono([[190,.16,0,120]],"square",.08),_t();else if(t==="abre"&&_.f==="sala"&&i.id===xs())_.mj=e?1:0,V.boton(),_t();else if(t==="cuantos"&&_.f==="cuantos"&&i.id===xs())Lm(+e);else if(t==="seguir"&&_.f==="tabla")i.id===xs()&&(Me="seguir");else if(t==="quien"&&_.f==="esquiva"&&_.F.et==="quien"&&_.F.falt.includes(e))_.F.quien=e;else if(t==="dib"&&_.f==="dibuja"&&_.F.P&&i.id===_.F.P.dib&&e?.k===_.F.P.r&&Array.isArray(e.t)&&["dibuja","adivina"].includes(_.F.et))_.F.tr=e.t.slice(0,200);else if(t==="adi"&&_.f==="dibuja"&&e?.r===_.F.P?.r&&["dibuja","adivina"].includes(_.F.et))_.F.P.prueba(i.id,String(e.t||"").slice(0,40))==="no"&&(_.F.nop[i.id]=(_.F.nop[i.id]||0)+1,V.tono([[240,.09,0,200]],"triangle",.14)),_t();else if(t==="glo"&&_.f==="globo"&&_.F.et==="juega"&&e?.jk===_.F.jk)Uu(_.F.G.ata(i.id));else if(t==="esc"&&_.F?.modo==="escon"&&_.F.X&&e?.n===_.F.X.r){let r=_.F.X;_.F.et==="esconde"&&r.esconde(i.id,e.l)?(V.listo(),_t()):_.F.et==="busca"&&i.id===r.busca&&!_.F.pide&&e.k===r.abiertos.length&&r.libres().includes(e.l)&&(_.F.pide=e.l)}else t==="cas"&&_.F?.modo==="casa"&&_.F.C&&e?ob(i.id,e):t==="pron"&&_.f==="turno"&&!s&&e?.tn===_.tn?(_.pron[i.id]=e.g?1:0,_t()):t==="salir"?(_.sac.push(i.id),Iu(i.id)):t==="fin"&&["rev","sig","menu"].includes(e)&&(n||s)&&(_.f==="fin"||_.f==="campeon"||_.f==="podio"||_.f==="final"||_.f==="rey")&&!(_.R&&_.f!=="rey")?Me=e:n&&t==="seguir"&&_.f==="llave"?Me="seguir":n&&t==="jugar"?Am(e):n&&t==="menu"?ke():n&&t==="sacar"&&Y(e)?(_.sac.push(e),Iu(e)):n&&t==="cfg"&&e&&of(e.k,e.v)&&wm(e.k,e.v)}function Iu(i){let t=Y(i);t&&(t.fuera=!0,_.cola=_.cola.filter(e=>e!==i),_.f==="sala"&&(delete _.jug[i],_.orden=_.orden.filter(e=>e!==i)),_t())}function wm(i,t){_.cfg[i]=t,(i==="mus"||i==="efe")&&(V.vol(_.cfg.mus/10,_.cfg.efe/10),i==="efe"&&V.boton()),i==="cal"&&(tt?.calidad(t==="auto"?"alta":t),tt?.mediaFps()),_t()}var SM=["alegre","enojado","triste","guino"];function EM(i,t){if(!SM.includes(t)||Ut()-(i.ur||0)<350)return;i.ur=Ut();let e=document.createElement("div");e.className="burbuja",e.style.left=6+Math.random()*84+"%",e.innerHTML=`<img src="${dn(i.p,t)}" alt=""><b style="--c:${ue(i.c).c[0]}">${Bt(i.n)}</b>`,Rt("#burbujas").append(e),setTimeout(()=>e.remove(),3200),V.tono([[300+Math.random()*200,.08,0,620]],"triangle",.16),tt&&(tt.humor=Math.max(tt.humor,.5))}var La=class extends Error{},Mt=(i,t)=>se(()=>!1,i,t);function se(i,t,e){let n=Ut()+t*ge;return new Promise((s,r)=>{let a=setInterval(()=>{_.run!==e?(clearInterval(a),r(new La)):i()?(clearInterval(a),s(!0)):Ut()>=n&&(clearInterval(a),s(!1))},40)})}var wM=i=>{if(_.run!==i)throw new La};function ke(){_.run++,Tm()}function Tm(){_.f="sala",_.m=_.T=_.u=_.g=_.camp=_.F=_.R=null,_.mj=0,Du(),_.cola=[],_.listos={},_.sel={},_.lim=0,delete _.jug[we];for(let i of _.orden)Y(i)?.fuera&&delete _.jug[i];_.orden=_.orden.filter(i=>Y(i)),mi=!1,tt?.quitar(),tt?.limpiarConfeti(),tt&&(tt.b.visible=!1,tt.letrero("Jueguitos"),tt.camara([0,4.2,15],[0,4.4,0],1.2,46)),V.musica("menu"),V.gente(.25),_t()}async function Am(i){if(_.f!=="sala"||!tt)return;let t=tn().filter(n=>je(Y(n)));if(!t.length||i==="torneo"&&t.length<3||!["torneo","penales","garra","pista","campana","casa","escon","globo","esquiva","dibuja","rey"].includes(i)||["casa","escon","globo","dibuja","rey"].includes(i)&&t.length<2)return;let e=++_.run;_.modo=i,V.boton(),mi=!1;try{i==="torneo"?await AM(t,e):i==="penales"?await TM(t,e):i==="rey"?await GM(t,e):i==="casa"?await Vm(t,e):await Im(i,t,e)}catch(n){n instanceof La||(console.error(n),_.run===e&&ke())}}function Pu(){let i=new Set(tn().map(e=>Y(e).c)),t=new Set(tn().map(e=>Y(e).p));return _.jug[we]={id:we,bot:!0,n:"Robo",p:bi(Ec.filter(e=>!t.has(e.id)))[0].id,c:bi(Ba.filter(e=>!i.has(e.id)))[0].id},we}async function TM(i,t){_.cola=i.slice(2);let e=i[0],n=i[1]||Pu();for(;;){let s=await Rm(e,n,t),r=s==="a"?e:n,a=s==="a"?n:e;!Y(a)?.fuera&&!Y(a)?.bot&&_.cola.push(a),_.cola=_.cola.filter(h=>Y(h)&&!Y(h).fuera&&h!==r),await Cm(r,a,t),Me=null;let o=_.cola.some(h=>h!==a);_.haySig=o,_.lim=o?Ut()+25e3*ge:0,_t(),await se(()=>Me,o?25e3:6e8,t);let l=Me||"sig";if(V.boton(),l==="menu")return ke();if(l==="rev"&&!Y(r)?.fuera&&!Y(a)?.fuera){_.cola=_.cola.filter(h=>h!==a),[e,n]=[n,e];continue}let c=()=>{for(;_.cola.length;){let h=_.cola.shift();if(Y(h)&&!Y(h).fuera&&je(Y(h)))return h}return null};if(e=Y(r)&&!Y(r).fuera&&!Y(r).bot?r:c(),!e)return ke();n=c()||Pu(),n!==we&&delete _.jug[we]}}async function AM(i,t){for(;;){let e=_.T=dd(i);_.camp=null;let n;for(;n=Ja(e);){_.m=null,_.prox=n,_.nr=th(e,n.r),_.f="llave",Me=null,_.lim=Ut()+9e3*ge,tt.quitar(),tt.b.visible=!1,tt.camara([0,4.2,15],[0,4.4,0],1,46),V.musica("menu"),_t(),await se(()=>Me,9e3,t);let a=await Rm(n.a,n.b,t),o=a==="a"?n.a:n.b;if(Qc(e,n.r,n.k,o),Ja(e)){if(await Cm(o,a==="a"?n.b:n.a,t),_.lim=Ut()+6e3*ge,Me=null,_t(),await se(()=>Me,6e3,t),Me==="menu")return ke()}else _.camp=o}_.f="campeon",_.g=_.camp,_.lim=0;let s=Y(_.camp);tt.letrero("Campe\xF3n"),tt.vitrina([s],0),tt.actores[0].g.position.set(-.9,0,5),tt.trofeo(1.25,5.1),tt.camara([-1.8,1.4,11.5],[.1,1.9,5],0,38),tt.camara([1.6,2.4,11],[.1,1.9,5],9,38),tt.humor=1,V.fanfarria(),V.toca("gol",.9),V.gente(.6),V.musica("menu"),_t(),Me=null;let r=setInterval(()=>{if(_.run!==t||_.f!=="campeon")return clearInterval(r);tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...ue(s.c).c,"#ffc928","#ffffff"]),tt.humor=1},3600);if(tt.lanzarConfeti({x:0,y:0,z:4.5},1,[...ue(s.c).c,"#ffc928","#ffffff"]),await se(()=>Me,6e8,t),clearInterval(r),V.boton(),Me!=="rev"||(i=tn().filter(a=>je(Y(a))),i.length<3))return ke()}}async function Cm(i,t,e){_.f="fin",_.g=i,_.lim=0,_.haySig=!1;let n=Y(i),s=Y(t);tt.letrero(`${ue(n.c).n} gana`),tt.vitrina([n,s],0),tt.actores[0].g.position.set(-1.7,0,5.4),tt.actores[1].g.position.set(1.9,0,4.4),tt.camara([-.6,1.7,13],[0,1.9,4.5],0,36),tt.camara([.5,2,12.4],[0,1.9,4.5],6,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...ue(n.c).c,"#ffc928","#ffffff"]),V.fanfarria(),V.gente(.5),V.musica("menu"),_t(),await Mt(1200,e)}var Ve=i=>{let t=Y(i);return!t||t.fuera||!t.bot&&Ut()-t.visto>mM};async function Rm(i,t,e){let n=_.m=fd(i,t,_.cfg.tiros),s=Math.random().toString(36).slice(2,6);Object.assign(_,{f:"versus",listos:{},sel:{},u:null,g:null,pron:{},lim:Ut()+15e3*ge}),Y(i).bot&&(_.listos.a=1),Y(t).bot&&(_.listos.b=1),tt.letrero([ue(Y(i).c).n,ue(Y(t).c).n],CM(ue(Y(i).c).c),"#25e6d6"),tt.vitrina([Y(i),Y(t)]),tt.actores[0].g.position.set(-2.5,0,5),tt.actores[1].g.position.set(2.5,0,5),tt.actores[0].g.rotation.y=.35,tt.actores[1].g.rotation.y=-.35,tt.camara([0,1.6,15],[0,1.95,4.5],0,34),tt.camara([0,1.9,13.6],[0,1.95,4.5],2,34),tt.actores.forEach(l=>l.cara("enojado")),V.musica("partido"),V.gente(.4),V.zas(),_t(),await se(()=>_.listos.a&&_.listos.b||Ve(i)||Ve(t),15e3,e),_.instr=!0,await Mt(350,e);let r=()=>Ve(i)?"b":Ve(t)?"a":null,a=0,o=!1;for(;;){if(r())return _.wo=!0,r();_.wo=!1;let l=n.turno,c=vc(l);Pr(n)&&n.r.a.length===n.r.b.length&&!o&&(o=!0,Oi("Muerte s\xFAbita","ms"),V.toca("silbato",.5),await Mt(1700,e),Oi("")),tt.poner(Y(n[l]),Y(n[c])),a?tt.planoTurno(0):(tt.camara([-7,3.4,16],[0,2,0],0,38),tt.planoTurno(1.6)),tt.limpiarConfeti(),Object.assign(_,{f:"turno",tn:`${s}-${a++}`,sel:{},pron:{},u:null,lim:Ut()+_.cfg.seg*1e3*ge});for(let p of[l,c])Y(n[p]).bot&&setTimeout(()=>{_.run===e&&_.f==="turno"&&!_.sel[p]&&(_.sel[p]={z:Math.floor(Math.random()*6)},_t())},(900+Math.random()*1800)*ge);if(V.toca("silbato",.45),_t(),await se(()=>_.sel.a&&_.sel.b||r(),_.cfg.seg*1e3+1300,e),r())continue;for(let p of"ab")_.sel[p]||={z:Math.floor(Math.random()*6),az:1};let f=_.sel[l].z,d=_.sel[c].z,u=f!==d,m=structuredClone(n),v=!!Kc(m,u)||Pr(n);_.f="tiro",_.lim=0,_t(),await Mt(420,e),await tt.tirar(f,d,{patada:()=>{V.toca("patada",1),V.zas()},contacto:p=>{p?(V.toca("gol",1),V.gente(.9)):(V.toca("patada",.7),V.toca("uy",.9),V.gente(.7)),Oi(p?"\xA1Gol!":"\xA1Atajada!",p?"gol":"ata")}},v&&!document.hidden),wM(e);let g=Kc(n,u);if(_.f="res",_.u={gol:u?1:0,t:n[l],d:n[c],w:g?n[g]:null},_t(),tt.reaccion(u),await Mt(2700,e),Oi(""),V.gente(.4),g)return g}}var CM=i=>i.find(t=>[1,3,5].reduce((e,n)=>e+parseInt(t.slice(n,n+2),16),0)<430)||"#ff2f92",RM={garra:"Garra de peluches",pista:"Encuentra el personaje",campana:"Campanazo",casa:"Impostor: Cuida al H\xE1mster",escon:"Escondidas",globo:"Infla el globo",esquiva:"\xA1Esquiva!",dibuja:"Dibuja y adivina"},IM={garra:3,pista:5,campana:0,escon:10,globo:0,esquiva:0,dibuja:6},PM=i=>i.modo==="casa"?ab(i):i.modo==="escon"?tb(i):i.modo==="globo"?JM(i):i.modo==="dibuja"?zM(i):i.modo==="esquiva"?{mo:"esquiva",js:i.js,pts:i.pts,meta:0,et:i.et,tu:i.tu||null,falt:i.falt||[],vida:i.vida,n:i.n,eqg:i.eqg||null,orden:i.orden}:{mo:i.modo,js:i.js,pts:i.pts,meta:i.meta,...i.modo==="campana"?{msg:i.msg,et:i.et,...i.M?{n:i.M.n,tu:i.M.turno,vi:i.M.vivos,mz:Object.fromEntries(i.js.map(t=>[t,i.M.mazo[t].length]))}:{}}:i.modo==="garra"?{lib:i.js.map((t,e)=>an?.libre(e)?1:0),msg:i.msg}:{n:i.n,et:i.et,ops:i.et==="juega"||i.et==="ya"?i.ops:null,si:i.et==="juega"||i.et==="ya"?i.si:null,gan:i.gan},orden:i.orden},LM={},Yn=i=>LM[i]||=new Promise(t=>{let e=new Image;e.onload=e.onerror=()=>t(e),e.src=i}),yc=i=>Promise.all(Object.keys(wc).map(t=>Yn(`p/${t}${i?"":"-m"}.webp`)));function Du(){an?.fin(),an=null,tt&&(tt.oculto=!1)}async function Im(i,t,e){for(;;){if((i==="escon"||i==="globo"||i==="dibuja")&&t.length<2)return _.R?null:ke();t.length===1&&i!=="esquiva"?t=[t[0],Pu()]:delete _.jug[we];let n=_.F={modo:i,js:t.slice(0,Mc),pts:Object.fromEntries(t.map(r=>[r,0])),meta:IM[i],n:0,et:"",msg:{},mal:{},tq:{}};_.listos={},n.js.includes(we)&&(_.listos[we]=1),_.g=null,_.f="intro",_.lim=Ut()+15e3*ge,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,V.musica(i),V.gente(0),V.zas(),_t(),await se(()=>n.js.every(r=>_.listos[r]||!je(Y(r))||Y(r).fuera),15e3,e),await Promise.race([i==="esquiva"||i==="dibuja"?null:i==="globo"?Promise.all(["g/feria.webp","g/meta.webp",...Da.map(r=>`g/${r[0]}.webp`)].map(Yn)):i==="escon"?Promise.all(["m/mapa.webp",...n.js.flatMap(r=>[Wi(Y(r)),Wi(Y(r),"t")])].map(Yn)):i==="campana"?NM():Promise.all([yc(0),i==="pista"&&yc(1)]),Mt(9e3,e)]),await Mt(400,e);let s=i==="garra"?await DM(n,e):i==="pista"?await UM(n,e):i==="escon"?await eb(n,e):i==="globo"?await ZM(n,e):i==="esquiva"?await $M(n,e):i==="dibuja"?await kM(n,e):await BM(n,e);if(!s)return _.R?null:ke();if(await pb(n,s,e),_.R)return await Mt(4500,e),n.eqg||[s];if(Me=null,await se(()=>Me,6e8,e),V.boton(),Me!=="rev"||(t=tn().filter(r=>je(Y(r))),!t.length))return ke()}}var zi=i=>i.js.filter(t=>!Ve(t)&&t!==we),ki=i=>[...i.js].sort((t,e)=>i.pts[e]-i.pts[t]);async function DM(i,t){let e=null,n=(o,l)=>{i.msg[i.js[o]]={n:(i.msg[i.js[o]]?.n||0)+1,t:l}};an=new qu(Rt("#c2"),i.js.length,(o,l,c)=>{if(_.run!==t)return;let h=i.js[l];o==="baja"&&V.tono([[520,.5,0,240]],"triangle",.14),o==="cierra"&&V.tono([[240,.05,0],[180,.07,.05]],"square",.1),o==="nada"&&n(l,"nada"),o==="cae"&&(n(l,"cae"),V.tono([[500,.28,0,150]],"triangle",.22)),o==="ajeno"&&(n(l,"ajeno"),V.tono([[200,.14,0],[160,.2,.15]],"square",.1)),o==="punto"&&(i.pts[h]++,i.pre[h].push(c),n(l,"punto"),V.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3),i.pts[h]>=i.meta&&!e&&(e=h)),_t()}),i.pre=Object.fromEntries(i.js.map(o=>[o,[]])),window.JGM2=an,_.f="garra",_.lim=Ut()+18e4*ge,_t();let s=i.js.indexOf(we),r=Ut()+2500,a=s<0?0:setInterval(()=>{if(_.run!==t||!an||_.f!=="garra")return clearInterval(a);if(Ut()<r||!an.libre(s))return;let o=an.alcance(s);if(!o.length)return;let l=o[Math.floor(Math.random()*o.length)];an.garras[s].tx=l.x+(Math.random()+Math.random()-1)*l.r*.8,r=Ut()+5200+Math.random()*2500,setTimeout(()=>an?.baja(s),1100)},200);if(await se(()=>e||!zi(i).length,18e4,t),!e){let o=ki(i);i.pts[o[0]]===i.pts[o[1]]&&zi(i).length&&(_.lim=0,_t(),await se(()=>{let l=ki(i);return e||i.pts[l[0]]!==i.pts[l[1]]||!zi(i).length},12e4,t))}return await Mt(900,t),clearInterval(a),e||ki(i)[0]}async function UM(i,t){let e=[];for(;;){e.length||(e=Wu());let n=Gu(e.pop());if(Object.assign(i,{n:i.n+1,et:"lista",ops:n.ops,si:n.si,txt:n.t,gan:null,mal:{},tq:{}}),_.f="pista",_.lim=0,_t(),V.zas(),await Mt(1500,t),i.et="juega",_.lim=Ut()+12e3*ge,V.listo(),_t(),i.js.includes(we)){let r=i.n;setTimeout(()=>{_.run===t&&i.n===r&&i.et==="juega"&&(i.tq[we]??={a:n.si[0],ms:9e3})},(3200+Math.random()*5e3)*ge)}if(await se(()=>Object.keys(i.tq).length||!zi(i).length,12600,t),Object.keys(i.tq).length&&await Mt(350,t),!zi(i).length)return ki(i)[0];let s=Object.entries(i.tq).sort((r,a)=>r[1].ms-a[1].ms)[0];if(i.et="ya",_.lim=0,i.gan=s?{i:s[0],a:s[1].a}:null,s?(i.pts[s[0]]++,V.tono([[660,.1,0],[880,.1,.09],[1320,.24,.18]],"triangle",.3)):V.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),_t(),await Mt(s?2900:3300,t),s&&i.pts[s[0]]>=i.meta)return s[0]}}var NM=()=>Promise.all([...Object.keys(uc).map(i=>Yn(`p/f-${i}.webp`)),Yn("p/campana.webp")]);async function BM(i,t){let e=i.M=new hc(i.js),n=(h,f,d)=>{i.msg[h]={n:(i.msg[h]?.n||0)+1,t:f,v:d}},s=Ut()+3e5*ge,r=()=>{for(let h of i.js)i.pts[h]=e.mazo[h].length};i.et="juega",i.fin=s,i.no5=0,r(),_.f="campana",_.lim=0,_t(),V.toca("silbato",.4),await Mt(900,t);let a=Ut(),o=-1,l=()=>{if(!i.js.includes(we)||!e.vivos.includes(we)||o===e.n)return;let h=o=e.n;if(e.turno===we&&setTimeout(()=>{_.run===t&&i.et==="juega"&&e.n===h&&e.turno===we&&(i.tirar=we)},(1100+Math.random()*900)*ge),e.cinco()?Math.random()<.85:Math.random()<.015){let f=1e3+Math.random()*1900;setTimeout(()=>{_.run===t&&i.et==="juega"&&e.n===h&&(i.tq[we]??={n:h,ms:f})},f*ge)}};for(;e.vivos.length>1&&Ut()<s&&zi(i).length;){for(let d of[...e.vivos])d!==we&&Ve(d)&&(e.saca(d),n(d,"fuera"));if(e.vivos.length<2)break;i.tq={},i.tirar=null,l(),r(),_t();let h=e.turno,f=e.n;if(await se(()=>Object.keys(i.tq).length||i.tirar===h&&Ut()-a>750||Ve(h),Math.max(60,a+5400*ge-Ut())/ge,t),Object.keys(i.tq).length){await Mt(300,t);let d=Object.entries(i.tq).map(([m,v])=>({i:m,ms:v.ms,f:e.buena(v.n)})).filter(m=>e.vivos.includes(m.i)).sort((m,v)=>m.ms-v.ms),u=d.find(m=>m.f)||d[0];if(!u)continue;if(V.campana(),i.et="ya",i.res={i:u.i,f:u.f,c:e.enMesa(),k:0},u.f){Oi(`\xA15 ${uc[u.f]}!`,"cinco");for(let m of i.js)n(m,m===u.i?"gano":"otro",m===u.i?i.res.c:Y(u.i)?.n);_t(),await Mt(1500,t),Oi(""),i.res={...i.res,k:1},V.zas(),_t(),await Mt(750,t),e.gana(u.i),V.entra()}else{V.tono([[220,.25,.25],[160,.4,.5]],"square",.12),Oi("No hab\xEDa 5","no5");let m=e.vivos.filter(g=>g!==u.i),v=e.paga(u.i);i.res.c=v,n(u.i,"mal",v);for(let g of m)n(g,"regalo",Y(u.i)?.n);r(),_t(),await Mt(1900,t),Oi("")}_.run===t&&!e.vivos.includes(u.i)&&n(u.i,"fuera"),i.res=null,i.et="juega",a=Ut(),r(),_t();continue}e.n===f&&e.turno===h&&e.vivos.includes(h)&&(e.tira(h),V.carta(),e.vivos.includes(h)||(n(h,"fuera"),V.tono([[300,.2,.1],[200,.35,.3]],"triangle",.2)),a=Ut())}r();let c=[...e.vivos].sort((h,f)=>e.mazo[f].length-e.mazo[h].length);return i.rank=[...c,...e.fuera.reverse()],i.et="ya",_t(),await Mt(1100,t),i.rank.find(h=>Y(h)&&!Y(h).fuera)||i.rank[0]}function FM(i){let t=i.js.length;return`<div class="mesa m${t}"><div class="pano"></div>${i.js.map((e,n)=>{let s=t===2?n?0:Math.PI:Math.PI/2+n/t*Math.PI*2,r=80+Math.cos(s)*(t>4?60:54),a=45.5+Math.sin(s)*(t>4?30:28);return`<div class="silla" id="si${n}" style="left:${r.toFixed(1)}rem;top:${a.toFixed(1)}rem" data-x="${r}" data-y="${a}"><div class="pl"></div><div class="mz"></div><div class="ct"></div></div>`}).join("")}<div class="cam"><img src="p/campana.webp" alt=""></div><div class="dicho"></div><div class="crono"></div></div>`}function OM(){let i=_.F,t=i.M,e=Rt(".mesa");if(!t||!e)return;let n=i.res,s=n&&n.k?Rt("#si"+i.js.indexOf(n.i)):null;i.js.forEach((r,a)=>{let o=Rt("#si"+a),l=Y(r),c=t.vivos.includes(r),h=i.et==="juega"&&c&&t.turno===r&&t.vivos.length>1,f=t.encima(r),d=t.mazo[r].length;o.className=`silla ${c?"":"muerta"} ${h?"tu":""} ${n?.i===r?n.f?"bien":"mala":""}`,ae(Rt(".pl",o),`<img src="${dn(l?.p||"leon",n?.i===r?n.f?"alegre":"triste":c?"neutral":"triste")}" alt=""><b>${Bt(l?.n)}</b><em>${c?d:"Fuera"}</em>${h?`<i class="cu" data-n="${t.n}" style="animation-duration:${5*ge}s"></i>`:""}`),ae(Rt(".mz",o),d?`<div class="do" style="--g:${Math.min(10,Math.ceil(d/3))}"></div>`:"");let u=Rt(".ct",o);ae(u,f?`<div class="cf" data-q="${t.pila[r].length}"><div class="fr f${f.n}">${`<img src="p/f-${f.f}.webp" alt="">`.repeat(f.n)}</div></div>`:""),u.classList.toggle("es",!!(n?.f&&f?.f===n.f)),u.classList.toggle("va",!!s),s&&(u.style.setProperty("--dx",s.dataset.x-o.dataset.x+"rem"),u.style.setProperty("--dy",s.dataset.y-o.dataset.y+"rem"))}),Rt(".cam").classList.toggle("suena",i.et==="ya"&&!!n),ae(Rt(".dicho"),n?`<span class="${n.f?"":"malo"}">${Bt(Y(n.i)?.n)} ${n.f?`se lleva ${n.c} cartas`:`paga ${n.c} ${n.c===1?"carta":"cartas"}`}</span>`:"")}function zM(i){let t=i.P,e={mo:"dibuja",js:i.js,pts:i.pts,meta:i.meta,et:i.et,eqg:i.eqg||null,orden:i.orden};return t?{...e,r:t.r,dib:t.dib,pr:["lista","dibuja"].includes(i.et)?{[t.dib]:t.pal}:{},pal:i.et==="fin"?t.pal:null,gano:t.gana,nop:i.nop||{},ad:t.adivinan}:e}async function kM(i,t){let e=i.P=new $u(i.js,i.meta);i.pts=e.pts,window.JGD=e;let n=(s,r)=>{i.et=s,i.lt=r,_.lim=r?Ut()+r*1e3*ge:0,_t()};for(;;){let s=i.js.filter(o=>!Ve(o));if(s.length<2)return ki(i)[0];e.nueva(s),i.tr=[],i.nop={},_.f="dibuja",V.zas(),n("lista",0),await Mt(4e3,t);let r=()=>e.gana||Ve(e.dib)||e.adivinan.every(Ve);V.toca("silbato",.35),n("dibuja",15),await se(r,15e3,t),!e.gana&&!r()&&(V.listo(),n("adivina",20),await se(r,2e4,t)),e.gana?(V.fanfarria(),V.toca("gol",.4)):V.toca("uy",.7),n("fin",0),await Mt(4600,t);let a=e.ganador();if(a)return a.length>1&&(i.eqg=a),a[0]}}var VM=()=>'<div class="ptab"><canvas id="lpiz" width="960" height="1056"></canvas></div><div class="ptx"></div><div class="pca"></div><div class="pre"></div><div class="egen pju"></div>';function HM(){let i=_.F,t=i.P;if(!t||!Rt(".ptab"))return;let e=r=>Bt(Y(r)?.n||""),n=i.et==="fin",s=t.dib;ae(Rt(".pca"),`<img src="${dn(Y(s)?.p||"leon",n?t.gana?"alegre":"triste":"neutral")}" alt=""><small>Dibuja</small><b>${e(s)}</b>`),ae(Rt(".ptx"),i.et==="lista"?"<h2>Prep\xE1rense</h2>":i.et==="dibuja"?"<h2>\xBFQu\xE9 es?</h2><p>Escriban en su celular</p>":i.et==="adivina"?"<h2>\xA1\xDAltimos segundos!</h2><p>\xBFQu\xE9 dibuj\xF3?</p>":""),ae(Rt(".pre"),`${_.lim?'<div id="reloj"></div>':""}${n?`<div class="pfi ${t.gana?"bi":""}"><small>Era</small><b>${Bt(t.pal)}</b><em>${t.gana?`\xA1${e(t.gana)} le atin\xF3!`:"Nadie le atin\xF3"}</em></div>`:""}`),ae(Rt(".pju"),i.js.filter(r=>Y(r)).map(r=>{let a=n&&t.gana&&(r===t.gana||r===s);return`<div class="${r===s?"bu":""}"><img src="${dn(Y(r).p,a?"alegre":"neutral")}" alt=""><b>${e(r)}</b><strong>${i.pts[r]}</strong>${a?"<u>+1</u>":""}${r===s?"<em>Dibuja</em>":!n&&i.nop[r]?`<em>${i.nop[r]} ${i.nop[r]===1?"intento":"intentos"}</em>`:""}</div>`}).join(""))}function Pm(){if(requestAnimationFrame(Pm),_.f!=="dibuja"||!_.F?.tr)return;let i=Rt("#lpiz");i&&ju(i,_.F.tr)}requestAnimationFrame(Pm);var Lm=i=>{_.f==="cuantos"&&_.R?.op.includes(i)&&(_.R.t=i,V.listo())},Lu=()=>Object.keys(_.R.pts).filter(i=>Y(i)).sort((i,t)=>_.R.pts[t]-_.R.pts[i]);async function GM(i,t){for(;;){let e=_.R={t:0,k:0,id:null,us:[],pts:Object.fromEntries(i.map(f=>[f,0])),g:[],x:!1,op:[3,5,Mr(i.length).length].filter((f,d,u)=>u.indexOf(f)===d&&f<=Mr(i.length).length)},n=f=>{_.F=null,_.m=null,_.g=null,_.f=f,_.lim=0,_.listos={},Du(),tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,_t()};n("cuantos"),V.musica("menu"),await se(()=>e.t,6e8,t);let s=0,r=null;for(;!r;){if(i=tn().filter(p=>je(Y(p))),i.length<2)return ke();for(let p of i)e.pts[p]??=0;let f=Mr(i.length).filter(p=>!e.us.includes(p.id));f.length||(e.us=e.us.slice(-1),f=Mr(i.length).filter(p=>!e.us.includes(p.id)));let d=bi(f)[0];e.us.push(d.id),e.id=null,V.musica("menu"),n("sorteo");for(let p=0;p<15;p++){let E=Fa[1+p%(Fa.length-1)],w=Rt("#rul");w&&ae(w,Dm(E)),V.tic(!1),await Mt(90+p*9,t)}e.id=d.id,V.bien(),_t(),await Mt(2300,t);let u=d.id==="casa"?await Vm(i,t):await Im(d.id,i,t);if(_.run!==t)return;if(!u){if(++s>6)return ke();continue}e.k++,e.g=u.filter(p=>p in e.pts);for(let p of e.g)e.pts[p]++;let m=Lu(),v=e.pts[m[0]],g=m.filter(p=>e.pts[p]===v);if(e.x=e.k>=e.t&&g.length>1,Me=null,V.musica("menu"),e.k>=e.t&&g.length===1){r=g[0];break}n("tabla"),V.fanfarria(),await se(()=>Me,e.x?6e3:12e3,t)}let a=Lu(),o=Y(r),l=Math.min(3,a.length),c=f=>{e.ver=f,_t()};n("rey"),e.ver=0,tt.oculto=!1,tt.letrero("\xBFQui\xE9n ser\xE1?"),tt.vitrina(a.slice(0,3).map(Y),0),tt.podio(l).forEach((f,d)=>tt.actores[d]?.g.position.set(...f)),tt.actores.forEach((f,d)=>{f.g.rotation.y=0,f.g.visible=!1,d&&(f.clip("idle"),f.cara("neutral"))});let h=f=>{let d=tt.actores[f];if(!d)return;d.g.visible=!0;let u=d.g.position.y;tt.tarea(.5,m=>{d.g.position.y=u+Math.sin(Math.min(1,m)*Math.PI)*.9}),f&&d.cara("alegre")};if(tt.camara([0,2.9,17.4],[.1,3.05,4.3],0,36),_t(),V.latido(),await Mt(2600,t),l>2&&(h(2),V.bien(),c(3),await Mt(3600,t)),h(1),V.bien(),c(2),await Mt(3800,t),c(9),V.musica(null),tt.camara([0,3,14.2],[0,3.25,4.3],3.4,34),V.redoble(3.4),await Mt(3400,t),_.g=r,h(0),tt.letrero("El Rey"),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...ue(o.c).c,"#ffffff"]),V.fanfarria(),V.toca("gol",.8),c(1),await Mt(4200,t),V.musica("menu"),tt.camara([1.1,3.1,19.4],[1.6,2.55,4.3],2,36),tt.lanzarConfeti({x:0,y:0,z:4},1,["#ffc928",...ue(o.c).c,"#ffffff"]),c(4),await Mt(600,t),Me=null,await se(()=>Me,6e8,t),V.boton(),Me!=="rev"||(i=tn().filter(f=>je(Y(f))),i.length<2))return ke()}}var Dm=i=>`<div class="rcu" style="background:${i.c}"><img src="${i.im}" alt=""><b>${i.n}</b></div>`;function WM(){let i=_.R,t=Lu();if(_.f==="cuantos")return`<div class="rfo"><img class="rco" src="h/1f451.webp" alt=""><h2>Rey de los Jueguitos</h2><p>\xBFCu\xE1ntos juegos van a jugar?</p><div class="rop">${i.op.map(s=>`<button data-a="cuantos" data-v="${s}"><b>${s}</b>${s===i.op.at(-1)&&s>5?"Todos":"juegos"}</button>`).join("")}</div></div>`;if(_.f==="sorteo")return`<div class="rfo"><h2>${i.x?"\xA1Empate! Juego extra":i.k+1>=i.t?i.t>1?"\xA1\xDAltimo juego!":"El juego es":`Juego ${i.k+1} de ${i.t}`}</h2><div id="rul" class="${i.id?"ya":""}">${i.id?Dm(Yu(i.id)):""}</div></div>`;if(_.f==="tabla"){let s=0,r=null;return`<div class="rfo ta"><h2>Tabla de posiciones</h2><p>${i.x?"Hay empate, viene un juego extra":i.k>=i.t?"Se acabaron los juegos":`Van ${i.k} de ${i.t} juegos`}</p><ol class="rta n${t.length}">${t.map((a,o)=>{i.pts[a]!==r&&(s=o+1,r=i.pts[a]);let l=i.g.includes(a);return`<li class="${s===1&&r?"pri":""}" style="animation-delay:${.08*o}s"><em>${s}</em><img src="${dn(Y(a).p,l?"alegre":"neutral")}" alt=""><b>${Bt(Y(a).n)}</b>${l?"<u>+1</u>":""}<strong>${r}<small>${r===1?"juego":"juegos"}</small></strong></li>`}).join("")}</ol>${i.k<i.t||i.x?In("seguir","Siguiente juego","oro rsi","seguir"):""}</div>`}let e=s=>`${s} ${s===1?"juego ganado":"juegos ganados"}`,n=i.ver;return n?n===9?'<h2 class="rmi tam">Y el Rey de los Jueguitos es\u2026</h2>':n===3||n===2?`<div class="rlg" data-l="${n}"><small>${n===3?"3er lugar":"2do lugar"}</small><b>${Bt(Y(t[n-1])?.n||"")}</b><em>${e(i.pts[t[n-1]])}</em></div>`:n===1?`<div class="rlg rey"><small>Rey de los Jueguitos</small><b>${Bt(Y(_.g).n)}</b><em>${e(i.pts[_.g])}</em></div>`:`<h2 class="ganador camp" style="--c:#ffc928">${Bt(Y(_.g).n)}<small>Rey de los Jueguitos</small></h2><ol class="lugares rlu">${t.map(s=>`<li><b>${Bt(Y(s).n)}</b><span>${i.pts[s]}</span></li>`).join("")}</ol><div class="bts">${In("fin","Otra vez","oro","rev")}${In("fin","Men\xFA","","menu")}</div>`:'<h2 class="rmi">\xBFQui\xE9n ser\xE1 el Rey?</h2>'}var Hn=null,qM=["#ff2f92","#ffc928","#25e6d6"];async function $M(i,t){let e=(s,r)=>{i.et=s,i.lt=r,_.lim=r?Ut()+r*1e3*ge:0,_t()};Object.assign(i,{falt:[...i.js],fotos:[],cosas:null,mal:null,tu:null,vida:Ra}),_.f="esquiva",Hn?.cierra();let n=Hn=new fc;try{e("camara",0);let s=null;if(n.abre().then(()=>{s=1},o=>{console.warn(o),s=o}),await se(()=>s,9e4,t),s!==1)return i.err=s?.name==="NotAllowedError"?"permiso":s?.name==="NotFoundError"?"no hay":"falla",e("sincam",0),await Mt(9e3,t),null;for(;i.falt.length&&(i.falt=i.falt.filter(h=>Y(h)&&!Y(h).fuera),!!i.falt.length);){Object.assign(i,{tu:null,cosas:null,mal:null,n:0,vida:Ra,quien:null}),e("quien",0),V.zas(),await se(()=>i.quien&&i.falt.includes(i.quien),6e8,t),i.tu=i.quien,i.falt=i.falt.filter(h=>h!==i.tu),V.listo(),e("lugar",0);let o=0,l=Ut(),c=l;for(await se(()=>{let h=Ut(),f=i.q;return o=f?.entero?o+h-l:f?.dentro&&h-c>9e3?o+(h-l)*.7:0,l=h,i.bien=Math.min(1,o/1500),o>1500},6e8,t);i.vida>0&&i.n<pm;){await se(()=>i.q?.dentro,5e3,t),i.n++,i.mal=null,i.fuera=!1,i.cosas=i.q?gm(i.n,i.q,n.ar):[{t:"x",x:n.ar/2,y:.4,r:.09}],i.ini=performance.now(),i.dur=3e3*ge;for(let u of i.cosas)u.col=qM[Math.floor(Math.random()*3)];V.tono([[523,.09,0],[784,.12,.08]],"square",.1),e("va",0);for(let u=3;u>0;u--)V.tic(u===1),await Mt(1e3,t);let h=i.q,f=h?mc(h,i.cosas):[];i.fuera=!h?.dentro;let d=i.fuera||f.length>0;i.mal=f,i.flash=performance.now(),V.foto(),i.foto=xm(i),d?(i.vida--,i.fotos.push({i:i.tu,u:xm(i,!0)})):i.pts[i.tu]=i.n-(Ra-i.vida),i.bueno=!d,e("foto",0),await Mt(250,t),d?V.mal():V.bien(),await Mt(d?2100:1100,t)}i.cosas=null,e("turno",0),i.pts[i.tu]>5?V.fanfarria():V.toca("uy",.6),await Mt(3200,t)}let r=ki(i);i.fotos.length&&(i.fotos=bi(i.fotos).slice(0,6),e("fotos",0),V.fanfarria(),await Mt(7e3,t));let a=i.pts[r[0]];if(r.length>1){let o=r.filter(l=>i.pts[l]===a);o.length>1&&(i.eqg=o)}return r[0]}finally{n.cierra(),Hn===n&&(Hn=null),i.fotos=[],i.foto=null,i.q=null}}var Um=(i,t,e,n)=>{i.save(),i.translate(t+e,0),i.scale(-1,1),i.drawImage(Hn.cuadro(),0,0,e,n),i.restore()};function xm(i,t){if(!Hn)return null;let e=document.createElement("canvas"),n=960,s=540,r=e.getContext("2d");e.width=n,e.height=s;let a=Hn.ar*s,o=(n-a)/2,l=i.q;if(t&&l){let c=Math.max(1,Math.min(2.6,.92/Math.max(.3,Math.min(1,l.y1)-Math.max(0,l.y0)))),h=o+(l.x0+l.x1)/2*s,f=(Math.max(0,l.y0)+Math.min(1,l.y1))/2*s;r.translate(Math.min(0,Math.max(n-n*c,n/2-h*c)),Math.min(0,Math.max(s-s*c,s/2-f*c))),r.scale(c,c)}r.fillStyle="#12063a",r.fillRect(0,0,n,s),Um(r,o,a,s);for(let c of i.cosas)Nm(r,c,s,o,1,0);return e.toDataURL("image/jpeg",.82)}var _c=i=>Bt(Y(i)?.n||""),XM=()=>'<canvas id="ecam" width="1280" height="720"></canvas><div class="qca"></div><div class="qtx"></div>';function jM(){let i=_.F,t=Rt(".qca"),e=Rt(".qtx");if(!t)return;let n=i.tu&&i.et!=="quien",s=i.et;ae(t,n?`<div class="qju"><img src="${dn(Y(i.tu)?.p||"leon",i.et==="foto"?i.bueno?"alegre":"triste":"neutral")}" alt=""><b>${_c(i.tu)}</b></div><div class="qvi">${Array.from({length:Ra},(r,a)=>`<img class="${a<i.vida?"":"no"}" src="h/${a<i.vida?"2764":"1f494"}.webp" alt="">`).join("")}</div>${i.n?`<div class="qpu">${i.pts[i.tu]}</div>`:""}`:""),ae(e,s==="camara"?'<div class="qpa"><h2>Preparando la c\xE1mara</h2><p>Si la laptop pregunta, toca <b>Permitir</b>. El video no sale de la laptop.</p></div>':s==="sincam"?`<div class="qpa"><h2>No se pudo usar la c\xE1mara</h2><p>${i.err==="permiso"?"Falta el permiso. Toca el candado junto a la direcci\xF3n, permite la c\xE1mara y recarga la p\xE1gina.":i.err==="no hay"?"Esta computadora no tiene c\xE1mara, o est\xE1 apagada.":"Revisa que ning\xFAn otro programa la est\xE9 usando e intenta otra vez."}</p></div>`:s==="quien"?`<h2 class="qar">\xBFQui\xE9n es este jugador?</h2><div class="qno">${i.falt.map(r=>`<button data-a="quien" data-v="${Bt(r)}"><img src="${dn(Y(r)?.p||"leon","alegre")}" alt=""><b>${_c(r)}</b></button>`).join("")}</div>`:s==="lugar"?'<h2 class="qar ab">Hazte para atr\xE1s hasta que se vea todo tu cuerpo</h2>':s==="foto"?`<h2 class="qme ${i.bueno?"bi":"ma"}">${i.bueno?"\xA1Esquivaste!":i.fuera?"\xA1No te salgas!":`\xA1Te toc\xF3${i.mal[0]?` ${{cabeza:"la cabeza",torso:"la panza",brazo:"el brazo",mano:"la mano",pierna:"la pierna",pie:"el pie"}[i.mal[0].n]}`:""}!`}</h2>`:s==="turno"?`<div class="qpa"><h2>${_c(i.tu)} esquiv\xF3 ${i.pts[i.tu]}</h2><p>${i.falt.length?"Pasa el siguiente jugador":"\xA1Eso fue todo!"}</p></div>`:s==="fotos"?`<div class="qpa fo"><h2>Las mejores fotos</h2><div>${i.fotos.map(r=>`<figure><img src="${r.u}" alt=""><b>${_c(r.i)}</b></figure>`).join("")}</div></div>`:"")}function Nm(i,t,e,n,s,r){let a=n+(t.x+(t.vx||0)*s)*e,o=(t.y+(t.vy||0)*s)*e;i.save(),i.translate(a,o),i.lineJoin="round";let l=t.col||"#ff2f92";i.shadowColor="#12063acc",i.shadowBlur=e*.02;let c=1+.035*Math.sin(r*.012);if(t.t==="b"){let f=t.a*e,d=t.h*e;i.fillStyle=l,i.fillRect(-f,-d,f*2,d*2),i.shadowBlur=0,i.save(),i.beginPath(),i.rect(-f,-d,f*2,d*2),i.clip(),i.fillStyle="#12063a";let u=e*.11;for(let m=-Math.ceil(f/u)-2;m<f/u+2;m+=2){let v=m*u+r*.03%(u*2);i.beginPath(),i.moveTo(v,d),i.lineTo(v+u,d),i.lineTo(v+u+d,-d),i.lineTo(v+d,-d),i.fill()}i.restore(),i.strokeStyle="#fff",i.lineWidth=e*.009,i.strokeRect(-f,-d,f*2,d*2),i.restore();return}i.scale(c,c);let h=t.r*e;if(i.beginPath(),t.t==="o")i.arc(0,0,h,0,7);else if(t.t==="c")i.roundRect(-h*.88,-h*.88,h*1.76,h*1.76,h*.16);else{i.rotate(Math.PI/4);let f=h*.27;[[-f,-h],[f,-h],[f,-f],[h,-f],[h,f],[f,f],[f,h],[-f,h],[-f,f],[-h,f],[-h,-f],[-f,-f]].forEach(([u,m],v)=>v?i.lineTo(u,m):i.moveTo(u,m)),i.closePath()}i.fillStyle=l,i.fill(),i.shadowBlur=0,i.strokeStyle="#fff",i.lineWidth=e*.011,i.stroke(),i.restore()}function Bm(i){requestAnimationFrame(Bm);let t=_.F;if(_.f!=="esquiva"||!t||!Hn)return;let e=Rt("#ecam");if(!e)return;let n=e.getContext("2d"),s=1280,r=720;if(t.et==="foto"&&t.foto)return YM(n,t,s,r,i);if(n.fillStyle="#12063a",n.fillRect(0,0,s,r),Hn.v.readyState<2)return;let o=Hn.ar,l=o*r,c=(s-l)/2;Um(n,c,l,r),t.q=mm(Hn.puntos(),o),t.X=c;let h=t.q;if(h&&t.et!=="camara"&&Fm(n,h,r,c,t.et==="lugar"?h.entero?"#5dff6e":"#ffc928":"#25e6d6"),t.cosas&&t.et==="va"){let f=Math.min(1,(performance.now()-t.ini)/t.dur);for(let m of t.cosas)Nm(n,m,r,c,f,i);let d=Math.max(1,Math.ceil(3*(1-f))),u=3*(1-f)%1;n.fillStyle="#fff",n.strokeStyle="#12063a",n.lineWidth=16,n.lineJoin="round",n.textAlign="center",n.font=`${Math.round(110+50*u)}px Anton`,n.strokeText(d,s/2,150),n.fillText(d,s/2,150)}t.et==="lugar"&&(n.fillStyle="#ffffff44",n.fillRect(s*.3,r-46,s*.4,20),n.fillStyle="#5dff6e",n.fillRect(s*.3,r-46,s*.4*(t.bien||0),20))}function Fm(i,t,e,n,s,r){i.lineCap="round";for(let[a,o]of[[8,"#12063a55"],[0,null]])for(let l of t.l){let c=r?.includes(l);l.n==="torso"&&!c||(i.strokeStyle=o||(c?"#ff1f4b":s),i.globalAlpha=o?.6:.5,i.lineWidth=Math.max(5,(c?l.r*2:l.r*.5)*e)+a,i.beginPath(),i.moveTo(n+l.a[0]*e,l.a[1]*e),i.lineTo(n+l.b[0]*e+.1,l.b[1]*e),i.stroke())}i.globalAlpha=1}var vr=new Image;function YM(i,t,e,n,s){vr._u!==t.foto&&(vr._u=t.foto,vr.src=t.foto);let r=performance.now()-t.flash;vr.complete&&vr.naturalWidth&&i.drawImage(vr,0,0,e,n),t.mal?.length&&t.q&&Fm(i,{...t.q,l:t.mal},n,t.X,"#ff1f4b",t.mal),r<260&&(i.fillStyle=`rgba(255,255,255,${1-r/260})`,i.fillRect(0,0,e,n))}requestAnimationFrame(Bm);var Da=[["rosa","#ff2f92"],["aqua","#12b8aa"],["oro","#f5a300"],["vio","#7a45e8"]];function JM(i){let t=i.G,e={mo:"globo",js:i.js,pts:i.pts,meta:0,et:i.et,bots:i.bots,orden:i.orden,eqg:i.eqg||null};return t?{...e,jk:i.jk,eq:t.eq.map((n,s)=>({m:n.m,inf:t.infla(n),ata:t.amarra(n),n:n.n,ev:n.ev&&[n.ev.t,n.ev.k],c:s}))}:e}function Uu(i){if(!i)return;i.t==="bien"?V.bien():i.t==="pum"?V.pum():V.chico();let t=_.F;for(let e of t.G.eq)for(let n of e.m)t.pts[n]=e.n;_t()}function Om(i,t){let e=_.F.G,n=e.de(i),s=n?.l,r=e.toca(i,t);r?Uu(r):n&&n.l!==s&&Ut()-(_.F.ts||0)>70&&(_.F.ts=Ut(),V.sopla(n.l/100))}async function ZM(i,t){let[e,n]=bi(km)[0];i.bots={["b-"+e]:{n,im:`p/${e}-m.webp`}};let s=i.G=new gc(vm(i.js,"b-"+e));window.JGG=s,i.tap={},i.jk=Math.random().toString(36).slice(2,7),_.f="globo",i.lt=60;let r=(u,m)=>{i.et=u,m&&(i.lt=m),_.lim=m?Ut()+m*1e3*ge:0,_t()};r("equipos",0),await Mt(4200,t),r("juega",60),V.toca("silbato",.4);let a=s.eq.some(u=>u.m.length>1),o=new Map,l=u=>u in i.bots||Ve(u),c=Ut(),h=!a,f=()=>{let u=Ut(),m=Math.min(.3,(u-c)/1e3);c=u,s.paso(m),!h&&_.lim&&_.lim-u<3e4*ge&&(h=!0,s.cambia(),i.cam=1,V.toca("silbato",.4),_t(),setTimeout(()=>{i.cam=0,_.F===i&&Ia()},2200));for(let v of s.eq){let g=o.get(v)||{u:0,k:-1};if(o.set(v,g),g.k!==v.k&&(g.k=v.k,g.v=v.min+3+Math.random()*(Math.random()<.12?30:13)),l(s.infla(v)))for(g.u+=m*6.3;g.u>1;)g.u--,(v.l<g.v||v.m.length>1)&&Om(s.infla(v),1);l(s.amarra(v))&&v.l>=g.v&&Uu(s.ata(s.amarra(v)))}};await se(()=>(f(),!zi(i).length),6e4,t),!s.gana()&&zi(i).length&&(r("empate",0),i.et="juega",i.emp=1,_t(),c=Ut(),await se(()=>(f(),s.gana()),25e3,t));let d=s.gana()||s.orden().sort((u,m)=>m.n-u.n||u.pum-m.pum)[0];return i.eqg=d.m,i.emp=0,i.rank=[d,...s.orden().filter(u=>u!==d)].flatMap(u=>u.m),V.toca("silbato",.5),r("fin",0),await Mt(2600,t),d.m.find(u=>Y(u))}var KM=()=>{let i=_.F,t=i.G;return`<div class="feria"></div><div class="geq g${t.eq.length}">${t.eq.map((n,s)=>`<div class="gco" style="--c:${Da[s][1]}"><div class="gnu" id="gn${s}"></div><div class="gzo"><img class="gme" id="gm${s}" src="g/meta.webp" alt=""><img class="ggl" id="gg${s}" src="g/${Da[s][0]}.webp" alt=""><div class="gbo"></div><div class="gev" id="ge${s}"></div></div><div class="gju" id="gj${s}"></div></div>`).join("")}</div><div class="gti"></div><div class="gav"></div>`};function QM(){let i=_.F,t=i.G;if(!t||!Rt(".geq"))return;let e=s=>s.map(r=>Bt(Xe(r).n)).join(" y ");t.eq.forEach((s,r)=>{let a=s.m.length>1;ae(Rt("#gn"+r),`<span>${s.n}</span>`),ae(Rt("#gj"+r),s.m.map(l=>{let c=t.infla(s)===l;return`<div class="${c?"in":"am"}"><img src="${Xe(l).im}" alt=""><b>${Bt(Xe(l).n)}</b><em>${a?c?"Infla":"Amarra":"Infla y amarra"}</em></div>`}).join(""));let o=s.ev;ae(Rt("#ge"+r),o?`<i hidden>${o.k}</i>${o.t==="bien"?`<img class="sube" style="--k:${(.2+.8*o.l/100).toFixed(2)}" src="g/${Da[r][0]}.webp" alt=""><strong class="bi">\xA1Bien!</strong>`:o.t==="pum"?`<div class="tru">${Array.from({length:12},(l,c)=>`<u style="--a:${c*30}deg"></u>`).join("")}</div><strong>\xA1PUM!</strong>`:'<strong class="chi">Muy chiquito</strong>'}`:"")}),ae(Rt(".gti"),_.lim?'<div id="reloj"></div>':"");let n=i.eqg;ae(Rt(".gav"),i.et==="equipos"?`<div class="gfo"><h2>${t.eq[0].m.length>1?"\xA1Estas son las parejas!":"\xA1Uno contra otro!"}</h2><div>${t.eq.map((s,r)=>`<p style="background:${Da[r][1]}">${s.m.map(a=>`<img src="${Xe(a).im}" alt="">`).join("")}<b>${e(s.m)}</b></p>`).join("")}</div></div>`:i.et==="fin"?'<h2 class="gba">\xA1Tiempo!</h2>':i.emp?'<h2 class="gba ch">Empate. El siguiente globo gana</h2>':i.cam?'<h2 class="gba">\xA1Cambien!</h2>':"")}var _s=[0,0,0,0];function zm(i){requestAnimationFrame(zm),!(_.f!=="globo"||!_.F?.G)&&_.F.G.eq.forEach((t,e)=>{let n=Rt("#gg"+e),s=Rt("#gm"+e);if(!n)return;_s[e]=t.l<_s[e]-15?t.l:_s[e]+(t.l-_s[e])*.35;let r=l=>.2+.8*l/100,a=Math.max(0,(_s[e]-t.max+13)/13),o=a>0?a*Math.sin(i*.06)*2.4:Math.sin(i*.002+e)*.8;n.style.transform=`scale(${r(_s[e]).toFixed(3)}) rotate(${o.toFixed(2)}deg)`,n.style.filter=a>0?`saturate(${1+a}) brightness(${1+a*.18}) hue-rotate(${(-a*14).toFixed(0)}deg)`:"",n.style.opacity=t.esp>.15?0:1,s.style.transform=`scale(${r(t.min).toFixed(3)})`,s.classList.toggle("ya",_s[e]>=t.min)})}requestAnimationFrame(zm);function tb(i){let t=i.X,e={mo:"escon",js:i.js,pts:i.pts,meta:i.meta,et:i.et,orden:i.orden};return t?{...e,n:t.r,bu:t.busca,esc:t.esc,ya:Object.keys(t.en),mio:t.en,ab:t.abiertos,q:t.quedan,ha:t.hallados,lug:i.lug,sal:i.et==="fin"?t.salvados:null}:e}async function eb(i,t){let e=i.X=new Ju(i.js,i.meta);i.pts=e.pts,window.JGX=e;let n=(s,r)=>{i.et=s,i.lt=r,_.lim=r?Ut()+r*1e3*ge:0,_t()};for(;;){let s=i.js.filter(a=>!Ve(a));if(s.length<2)return ki(i)[0];for(e.nueva(s),i.lug=null,i.ve=0,i.pide=null,_.f="escon",V.zas(),n("lista",0),await Mt(2600,t),V.listo(),n("esconde",20),await se(()=>e.esc.every(a=>e.en[a]||Ve(a)),2e4,t),e.completa(),await Mt(500,t);!e.acabo();){i.lug=null,i.ve=0,i.pide=null,n("busca",20),await se(()=>i.pide||Ve(e.busca),2e4,t);let a=e.libres(),o=i.pide||a[Math.floor(Math.random()*a.length)];i.lug=o,V.zas(),n("abre",0),await Mt(700,t);for(let l=0;l<2;l++)V.latido(),await Mt(750,t);i.h=e.abre(o),i.ve=1,i.h.length?(V.bien(),V.toca("gol",.35)):V.tono([[300,.2,0],[220,.35,.2]],"triangle",.25),_t(),await Mt(i.h.length?3e3:2100,t)}e.cierra(),i.lug=null,i.ve=0,e.salvados.length?V.fanfarria():V.toca("uy",.7),n("fin",0),await Mt(4800,t);let r=e.gana();if(r)return r}}var nb=i=>{let t=Oa[i],e=2.35,n=Math.min(0,Math.max(160-160*e,80-t.x*e)),s=Math.min(0,Math.max(90-90*e,44-t.y*e));return{k:e,x:n,y:s,px:n+t.x*e,py:s+t.y*e}},ib=()=>'<div class="emar"><div class="emapa"></div></div><div class="epines"></div><div class="ecab"></div><div class="etxt"></div><div class="ehay"></div><div class="egen"></div>';function sb(){let i=_.F,t=i.X,e=Rt(".emapa");if(!t||!e)return;let n=i.et==="abre"?nb(i.lug):null,s=l=>Bt(Y(l)?.n||""),r=t.busca,a=i.et==="fin";e.style.transform=n?`translate(${n.x}rem,${n.y}rem) scale(${n.k})`:"",Rt(".epines").classList.toggle("va",!!n),ae(Rt(".epines"),n?"":Object.entries(Oa).map(([l,c])=>{let h=t.abiertos.includes(l),f=a?t.salvados.filter(u=>t.en[u]===l):[],d=t.hallados.filter(u=>t.en[u]===l);return`<div class="${h?"ab":""} ${f.length?"sa":""}" style="left:${c.x}rem;top:${c.y}rem">${f.length||d.length&&i.et!=="lista"?`<p>${(f.length?f:d).map(u=>`<img src="${dn(Y(u)?.p||"leon",f.length?"alegre":"triste")}" alt="">`).join("")}</p>`:""}<b>${h?rb:""}${c.n}</b></div>`}).join("")),ae(Rt(".ecab"),`<div class="ern">Ronda ${t.r}</div>${["busca","abre"].includes(i.et)?`<div class="eop">${Array.from({length:t.quedan+t.abiertos.length},(l,c)=>`<img class="${c<t.quedan?"":"no"}" src="h/1f50e.webp" alt="">`).join("")}</div>`:""}${_.lim?'<div id="reloj"></div>':""}`);let o="";i.et==="esconde"?o=`<h2>\xA1Esc\xF3ndanse!</h2><p>Escojan su lugar en el celular. Busca <b>${s(r)}</b></p>`:i.et==="busca"?o=`<h2>\xBFD\xF3nde buscas, ${s(r)}?</h2><p>${t.quedan===1?"Te queda 1 oportunidad":`Te quedan ${t.quedan} oportunidades`}</p>`:a&&(o=`<h2>${t.salvados.length?`\xA1Se ${t.salvados.length===1?"salv\xF3":"salvaron"} ${t.salvados.map(s).join(", ").replace(/, ([^,]*)$/," y $1")}!`:`\xA1${s(r)} encontr\xF3 a todos!`}</h2>`),ae(Rt(".etxt"),o),ae(Rt(".ehay"),i.et==="lista"?`<div class="ebu"><img src="${Wi(Y(r))}" alt=""><h2>Busca ${s(r)}</h2></div>`:n?i.ve?`<div class="eha" style="left:${Math.min(125,Math.max(35,n.px))}rem;top:${n.py}rem">${i.h.map(l=>`<div><img src="${Wi(Y(l),"t")}" alt=""><b>${s(l)}</b></div>`).join("")||""}</div><h2 class="${i.h.length?"bi":""}">${i.h.length?"\xA1Te encontr\xE9!":"No hay nadie"}</h2>`:`<h2 class="pre">\xBFHay alguien en ${Oa[i.lug].en}?</h2>`:""),ae(Rt(".egen"),i.js.filter(l=>Y(l)).map(l=>{let c=l===r||t.esc.includes(l),h=a?t.sumas[l]:0,f=l===r?"Busca":i.et==="esconde"?t.en[l]?"Listo":"":t.hallados.includes(l)?"Encontrado":"";return`<div class="${l===r?"bu":""} ${c?"":"mu"} ${t.hallados.includes(l)?"ha":""}"><img src="${dn(Y(l).p,t.hallados.includes(l)?"triste":h?"alegre":"neutral")}" alt=""><b>${s(l)}</b><strong>${i.pts[l]}</strong>${h?`<u>+${h}</u>`:""}${f?`<em>${f}</em>`:""}</div>`}).join(""))}var rb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="5" fill="none"/></svg>',km=[["panda","Panda"],["buho","B\xFAho"],["mono","Mono"],["conejo","Conejo"],["rana","Rana"]],gi=i=>`h/${i}.webp`,Xe=i=>_.F.bots?.[i]||{n:Y(i)?.n||"",im:dn(Y(i)?.p||"leon","neutral")},vs=()=>_.F.C.humanos().filter(i=>!Ve(i));function ab(i){let t=i.C,e={mo:"casa",js:i.js,pts:{},meta:0,bots:i.bots,et:i.et};if(!t)return e;let n={},s=!["pide","turno","revela"].includes(i.et);for(let r of t.gente){let a=t.esImp(r),o=t.mision,l=t.imps.length>1;n[r]={rol:a?1:0,dos:l?1:0,otro:a&&t.conocen?t.imps.filter(c=>c!==r):null,mis:o?.i===r?[o.t,o.x]:null,bl:s?t.blancos(r):[],se:a?t.semillas:0,ol:t.olio[r]||null,q:t.quedan[r],bu:a&&!t.conocen&&l?t.busco[r]||0:null,chat:a&&t.conocen&&l?t.chat.slice(-14):null}}return{...e,r:t.r,vida:t.vida,viv:t.vivos,at:t.at||[],pide:t.pide,k:i.k,tu:i.tu,in:i.in,ini:i.ini?1:0,res:i.res??null,sale:t.sale||{},sal:Object.keys(t.salta||{}),chicos:t.chicos?1:0,qui:Object.keys(t.quiere||{}),vot:Object.keys(t.voto||{}),pr:n,fin:i.et==="final"?{g:t.fin,imps:t.imps}:null}}function ob(i,t){let e=_.F,n=e.C;if(!n.gente.includes(i))return;let s=n.vivos.includes(i);if(t.q==="chat"){let r=String(t.t||"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,70);r&&n.esImp(i)&&n.conocen&&n.imps.length>1&&(n.chat.push({i,t:r}),n.chat.length>60&&n.chat.shift(),bn());return}!s||t.r!==n.r||(t.q==="ini"&&e.et==="turno"&&e.tu===i&&t.k===e.k?e.ini||(e.ini=1,V.listo(),_t()):t.q==="res"&&e.et==="turno"&&e.tu===i&&t.k===e.k&&e.dado===null?e.dado=!!t.ok:t.q==="salta"&&e.et==="habla"?(n.salta[i]=1,V.boton(),_t()):t.q==="sino"&&e.et==="quieren"&&n.quiere[i]===void 0?(n.quiere[i]=t.x?1:0,V.boton(),_t()):t.q==="voto"&&e.et==="vota"?n.vota(i,t.x)&&(V.boton(),_t()):t.q==="oler"?n.oler(i)&&bn():t.q==="sem"&&!["pide","turno","revela"].includes(e.et)?n.siembra(i,t.x)&&bn():t.q==="busca"&&(n.busca(i,t.x),bn()))}var lb=()=>Promise.all([tf(),...Object.values(Gi).map(i=>Yn(gi(i.ico))),...["asco","susto"].map(i=>Yn(gi("h-"+i))),Yn("h/cuarto.webp"),Yn(gi("2764")),Yn(gi("1f494"))]);async function Vm(i,t){for(;;){delete _.jug[we];let e=i.slice(0,Mc),n=e.length<4?5-e.length:0,s=Object.fromEntries(bi(km).slice(0,n).map(([c,h])=>["b-"+c,{n:h,im:`p/${c}-m.webp`}])),r=_.F={modo:"casa",js:e,pts:{},meta:0,bots:s,et:"",msg:{},mal:{},tq:{},cara:"feliz"};_.listos={},_.g=null,_.f="intro",_.lim=Ut()+3e4*ge,tt.quitar(),tt.b.visible=!1,tt.limpiarConfeti(),tt.oculto=!0,V.musica("casa"),V.gente(0),V.zas(),_t(),await se(()=>e.every(c=>_.listos[c]||!je(Y(c))||Y(c).fuera),3e4,t),await Promise.race([lb(),Mt(9e3,t)]),await Mt(300,t);let a=r.C=new sf(e,Object.keys(s));window.JGC=a,_.f="casa",r.et="papel",_.lim=Ut()+9e3*ge,r.lt=9,_t(),V.tono([[262,.3,0],[311,.3,.3],[370,.6,.6]],"triangle",.2),await Mt(9e3,t);let o=()=>{for(let c of a.humanos())Ve(c)&&a.saca(c);return a.fin||!vs().length},l=(c,h)=>{r.et=c,r.lt=h,_.lim=h?Ut()+h*1e3*ge:0,_t()};for(;!a.fin&&!o();){a.nueva(),Object.assign(r,{jui:null,nota:null,huele:null,v0:null,tu:null,k:null,res:null,cara:a.pide==="dormir"?"neutral":"triste"}),V.zas(),l("pide",0),await Mt(3600,t);for(let[d,u]of a.at.entries()){for(let m=0;m<2&&!o();m++){if(!a.vivos.includes(u)){a.sale[u]="bien";break}let v=!a.gente.includes(u);Object.assign(r,{tu:u,in:m,ini:0,res:null,dado:null,buf:[],k:`${a.r}.${d}.${m}`}),V.zas(),l("turno",0),await Mt(700,t),v?await hb(r,a,u,t):(await se(()=>r.ini||Ve(u),9e3,t),r.ini||(r.ini=1,_t()),await se(()=>r.dado!==null||Ve(u),36e3,t),await Mt(250,t));let g=cb(u)?!0:!!r.dado,p=r.buf.at(-1);p&&r.buf.push([Ut(),{...p[1],fin:g}]),r.res=g?1:0,r.v=1;let E=a.intento(u,g);if(g?V.bien():V.mal(),_t(),await Mt(1900,t),!E)break}if(a.fin)break}if(a.fin||o())break;let c=a.resuelve();if(r.tu=null,r.k=null,r.cara=a.dano?"triste":"feliz",a.dano?V.latido():V.bien(),r.nota=a.dano?`Perdieron el juego. El h\xE1mster pierde ${a.dano===1?"un coraz\xF3n":a.dano+" corazones"}`:"\xA1Ganaron el juego!",a.cumplio&&(r.nota+=". Alguien cumpli\xF3 una misi\xF3n secreta"),l("revela",0),await Mt(a.cumplio?3600:2700,t),a.fin||(r.nota=null,l("quieren",12),await se(()=>vs().every(d=>a.quiere[d]!==void 0)||o(),12e3,t),a.fin))break;await Mt(400,t);let h=vs();if(r.dis=a.discuten(h),r.dis){if(a.daMision(h),l("habla",60),V.toca("silbato",.3),await se(()=>{let m=vs();return m.filter(v=>a.salta[v]).length>m.length/2||o()},6e4,t),a.fin||(V.zas(),l("vota",35),await se(()=>vs().every(m=>a.voto[m]!==void 0)||o(),35e3,t),a.fin))break;await Mt(500,t);let d=vs(),u=a.juicio(d);r.votos=d.map(m=>[m,a.voto[m]??null]),r.jui=u.map(m=>({...m,v:0})),l("juicio",0),await Mt(2400,t);for(let m of r.jui)m.v=1,r.cara=m.imp?"feliz":"triste",m.imp?(V.fanfarria(),V.toca("gol",.6)):(V.mal(),V.latido()),_t(),await Mt(3e3,t);if(r.jui.listo=1,r.nota=[!u.length&&"No acusaron a nadie",a.cumplio&&"Alguien cumpli\xF3 una misi\xF3n secreta"].filter(Boolean).join(". ")||null,a.cumplio&&V.bien(),_t(),r.nota&&await Mt(2400,t),r.nota=null,a.fin)break}else l("sigue",0),await Mt(1500,t);let f=a.cierra();f&&(r.huele=f,r.cara="asco",V.apesta(),l("huele",0),await Mt(4200,t))}if(!vs().length&&!a.fin)return _.R?null:ke();if(a.fin||="cui",r.cara=a.fin==="cui"?"feliz":"triste",r.et="final",r.nota=null,_.f="final",_.lim=0,a.fin==="cui"?(V.fanfarria(),V.toca("gol",.7)):(V.mal(),V.toca("uy",.8)),V.musica("menu"),_t(),await Mt(1500,t),_.R)return await Mt(7e3,t),a.gente.filter(c=>a.esImp(c)===(a.fin==="imp"));if(Me=null,await se(()=>Me,6e8,t),V.boton(),Me!=="rev"||(i=tn().filter(c=>je(Y(c))),i.length<2))return ke()}}var cb=i=>_.F.C.gente.includes(i)&&Ve(i);async function hb(i,t,e,n){await Mt(1300,n);let s=new Zu(t.pide,(t.r-1)/(Ac-1)),r=new Ku(s,t.quiereBot(e));i.ini=1,_t();let a=Ut();await se(()=>{let o=Ut(),l=Math.min(1,(o-a)/1e3/ge);for(a=o;l>0;l-=.016)r.paso(Math.min(.016,l)),s.paso(Math.min(.016,l));return i.buf=[[o,structuredClone(s.s)]],s.s.fin!==null},4e4,n),i.dado=s.s.fin===!0}function Hm(i){requestAnimationFrame(Hm);let t=_.F;if(_.f!=="casa"||t?.et!=="turno")return;let e=Rt("#lreto");if(!e)return;let n=Math.round(e.clientWidth*Math.min(2,devicePixelRatio||1));n&&e.width!==n&&(e.width=n,e.height=Math.round(n*1.1));let s=t.buf;if(!s?.length)return;let r=Ut()-130,a=s.length-1;for(;a>0&&s[a][0]>r;)a--;let o=s[a],l=s[a+1];ef(e.getContext("2d"),t.C.pide,l?Qu(o[1],l[1],Math.max(0,Math.min(1,(r-o[0])/(l[0]-o[0]||1)))):o[1],i/1e3)}requestAnimationFrame(Hm);function ub(){let i=_.F,t=i.C,e='<div class="cuarto"></div>';return t?i.et==="final"?`${e}${fb(i,t)}`:`${e}<div class="hmo"></div><div class="hcab"><div class="hro"></div><div class="hvi"></div></div><div class="hpide"></div><div class="htur"></div><canvas id="lreto" width="600" height="660"></canvas><div class="htxt"></div><div class="hgen"></div>`:e}var Gm=i=>{let t=Xe(i);return`<img src="${t.im}" alt=""><b>${Bt(t.n)}</b>`};function fb(i,t){let e=t.hist.map(n=>`<li><em>${n.r}</em><img src="${gi(Gi[n.p].ico)}" alt="">${n.q.map(s=>`<span class="${s.m?"ma":""}">${Bt(Xe(s.i).n)}</span>`).join("")}${n.a?.length?n.a.map(s=>`<small class="${s.imp?"si":""}">Acusaron a ${Bt(Xe(s.x).n)}</small>`).join(""):""}${n.s?`<small>${Bt(Xe(n.s).n)} apest\xF3</small>`:""}</li>`).join("");return`<div class="hmo fin"><img src="${gi("h-"+(t.fin==="cui"?"feliz":"triste"))}" alt=""></div><h2 class="ganador hfin">${t.fin==="cui"?"\xA1Salvaron al h\xE1mster!":"El h\xE1mster se escap\xF3"}</h2><div class="hera"><span>${t.imps.length>1?"Los impostores eran":"El impostor era"}</span>${t.imps.map(n=>`<div>${Gm(n)}</div>`).join("")}</div><ol class="hhis">${e}</ol>${_.R?"":`<div class="bts">${In("fin","Revancha","oro","rev")}${In("fin","Men\xFA","","menu")}</div>`}`}function db(){let i=_.F,t=i.C,e=Rt(".hmo");if(!t||!e||i.et==="final")return;let n=t.vida,s=i.et==="turno";document.body.classList.toggle("enreto",s),ae(e,`<img class="c-${i.cara}" src="${gi("h-"+i.cara)}" alt="">`),ae(Rt(".hro"),i.et==="papel"?"":`Ronda ${t.r} <small>de ${Ac}</small>`),ae(Rt(".hvi"),Array.from({length:nf},(c,h)=>`<img class="${h<n?"":"no"}" src="${gi(h<n?"2764":"1f494")}" alt="">`).join("")),ae(Rt(".hpide"),i.et==="pide"?`<img src="${gi(Gi[t.pide].ico)}" alt=""><b>${Gi[t.pide].t}</b>`:""),ae(Rt(".htur"),s?`<h2>Turno de ${Bt(Xe(i.tu).n)}</h2><p>${Gi[t.pide].n}</p>${i.res===null&&i.in?'<p class="ult">\xDAltimo intento</p>':""}`:"");let r=c=>c.map(h=>`<b>${Bt(Xe(h).n)}</b>`).join(", ").replace(/, ([^,]*)$/," y $1"),a="",o=i.jui?.filter(c=>c.v).at(-1);i.et==="papel"?a="<h2>Mira tu celular en secreto</h2><p>Ah\xED dice si eres cuidador o impostor</p>":i.et==="pide"?a=`<h2>${Gi[t.pide].n}</h2><p>Van uno por uno: ${r(t.at)}</p>`:s?a=i.res===null?i.ini?"":`<p>${t.gente.includes(i.tu)?"Toca Empezar en tu celular":"Se prepara"}</p>`:`<h2 class="${i.res?"bi":"ma"}">${i.res?"\xA1Lo logr\xF3!":i.in?"Fall\xF3 otra vez":"Fall\xF3. Le queda un intento"}</h2>`:i.et==="revela"?a=`<h2 class="${t.dano?"ma":"bi"}">${i.nota||""}</h2>`:i.et==="quieren"?a=`<h2>\xBFQuieren discutir?</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}`:"Voten s\xED o no en su celular"}</p>`:i.et==="habla"?a=`<h2>\xA1Discutan!</h2><p>${t.ultimas?.malos.length?`Fallaron dos veces: ${r(t.ultimas.malos)}. `:""}Para votar ya, toquen Saltar</p>`:i.et==="vota"?a=`<h2>\xA1Voten!</h2><p>${t.chicos?"Pueden acusar a alguien o a nadie":"\xBFQui\xE9n es el impostor?"}</p>`:i.et==="juicio"?a=i.nota?`<h2>${i.nota}</h2>`:o?`<h2 class="${o.imp?"bi":"ma"}">${Bt(Xe(o.x).n)} ${o.imp?"era impostor":"es inocente"}</h2>${o.imp?"":"<p>El h\xE1mster pierde un coraz\xF3n</p>"}`:i.jui?.length?`<h2>${t.chicos?i.jui.map(c=>`${Bt(Xe(c.de).n)} acusa a ${Bt(Xe(c.x).n)}`).join("<br>"):`Acusan a ${Bt(Xe(i.jui[0].x).n)}`}</h2>`:"<h2>A ver los votos</h2>":i.et==="sigue"?a="<h2>No quieren discutir</h2>":i.et==="huele"&&(a=`<h2 class="ma">\xA1${Bt(Xe(i.huele).n)} apesta!</h2><p>Ten\xEDa una semilla podrida en la mochila. Queda fuera</p>`),ae(Rt(".htxt"),a+(_.lim?'<div id="reloj"></div>':""));let l=Object.fromEntries(i.et==="juicio"&&i.votos||[]);ae(Rt(".hgen"),t.todos.map(c=>{let h=t.vivos.includes(c),f=t.descubiertos.includes(c),d=h&&["pide","turno","revela","quieren","habla","vota"].includes(i.et)&&t.at?.includes(c),u=d&&i.et!=="pide"&&t.sale[c],m=h&&t.gente.includes(c)&&(i.et==="habla"&&t.salta[c]||i.et==="quieren"&&t.quiere[c]!==void 0||i.et==="vota"&&t.voto[c]!==void 0),v=l[c],g=i.et==="juicio"?i.votos.filter(p=>p[1]===c).length:0;return`<div class="${h?"":"mu"} ${d?"at":""} ${s&&i.tu===c?"tu":""} ${u==="mal"?"fa":""} ${g?"co":""} ${i.huele===c?"ap":""}">${Gm(c)}${f?'<em class="im">Impostor</em>':h?m?`<em class="li">${i.et==="habla"?"Saltar":"Listo"}</em>`:u?`<em class="${u==="mal"?"im":"li"}">${u==="mal"?"Fall\xF3":"Lo logr\xF3"}</em>`:"":"<em>Fuera</em>"}${g?`<strong>${g}</strong>`:""}${v!=null&&!t.chicos?`<small>${v==="nadie"?"Nadie":`Vot\xF3: ${Bt(Xe(v).n)}`}</small>`:""}</div>`}).join(""))}async function pb(i,t,e){let n=[t,...(i.rank||ki(i)).filter(a=>a!==t)].filter(a=>Y(a));i.orden=n,_.g=t,_.f="podio",_.lim=0,Du();let s=Y(t),r=n.slice(0,3);tt.letrero(`${ue(s.c).n} gana`),tt.vitrina(r.map(Y),0),[[-1.1,5.4],[-4,4.2],[1.7,4.2]].forEach(([a,o],l)=>tt.actores[l]?.g.position.set(a,0,o)),tt.actores.forEach((a,o)=>{a.g.rotation.y=0,o&&(a.clip("idle"),a.cara("neutral"))}),tt.camara([-.8,1.7,13.6],[0,1.9,4.5],0,36),tt.camara([.6,2.1,12.8],[0,1.9,4.5],7,36),tt.humor=1,tt.lanzarConfeti({x:0,y:0,z:4},1,[...ue(s.c).c,"#ffc928","#ffffff"]),V.fanfarria(),V.toca("gol",.6),V.musica("menu"),_t(),await Mt(1200,e)}var ym=i=>`<div class="puntos p${i.js.length}">${i.js.map((t,e)=>{let n=Y(t),s=i.modo==="garra"?Tc[e][1]:ue(n.c).c[0];return`<div class="pt ${je(n)&&!n.fuera?"":"off"} ${i.gan?.i===t?"gana":""} ${i.mal[t]&&i.et==="juega"?"mal":""}" style="--c:${s}"><img src="${dn(n.p,i.gan?.i===t?"alegre":"neutral")}" alt=""><b>${Bt(n.n)}</b><div>${Array.from({length:i.meta},(r,a)=>`<i class="${a<i.pts[t]?"g":""}">${i.pre?.[t][a]?`<img src="p/${i.pre[t][a]}-m.webp" alt="">`:""}</i>`).join("")}</div></div>`}).join("")}</div>`,mb={garra:["Desliza el dedo para mover tu garra y toca Bajar.","Agarra solo peluches con el borde de tu color. Si no quedas bien al centro, se caen.","Gana el primero con 3."],pista:["Aqu\xED sale una pista. En tu celular salen 12 animales.","Toca uno que cumpla la pista antes que los dem\xE1s. Si fallas, esperas 2 segundos.","Gana el primero con 5."],campana:["En tu turno tiras una carta. Tapa la que ten\xEDas antes.","Si en la mesa se ven exactamente 5 de una fruta, toca la campana. El primero se lleva todo.","Si tocas y no hab\xEDa 5, das una carta a cada quien. Sin cartas quedas fuera."],dibuja:["A uno le sale una palabra secreta y tiene 15 segundos para dibujarla.","Los dem\xE1s escriben qu\xE9 es en su celular. El primero que le atina gana 1 punto.","El que dibuj\xF3 tambi\xE9n gana 1. Gana quien llegue a 6."],esquiva:["Pasa una persona a la vez frente a la c\xE1mara de la laptop.","Salen cosas en la pantalla. Tienes 3 segundos para que no toquen tu cuerpo.","Cada vez es m\xE1s dif\xEDcil. Tienes 3 vidas."],globo:["Tienen 1 minuto. El equipo que haga m\xE1s globos gana.","Uno infla tocando muy r\xE1pido y el otro amarra. Luego cambian.","Am\xE1rrenlo cuando pase la rayita. Si se pasan, \xA1truena!"],escon:["Uno busca y los dem\xE1s escogen d\xF3nde esconderse en su celular.","El que busca tiene pocas oportunidades y gana 1 punto por cada encontrado.","Si no te encuentran ganas 2 puntos. Gana quien llegue a 10."],casa:["Cuiden al h\xE1mster con un juego distinto en cada ronda. Van uno por uno.","Cada quien puede fallar una vez. Si falla dos, se pierde un coraz\xF3n.","El impostor falla a prop\xF3sito. \xA1Desc\xFAbranlo!"]};function gb(){let i=_.F;if(_.f==="intro")return`<h2 class="ganador intro">${RM[i.modo]}</h2><ol class="pasos">${mb[i.modo].map(t=>`<li>${t}</li>`).join("")}</ol><div class="listos">${i.js.map((t,e)=>`<div class="${_.listos[t]?"si":""}" style="--c:${i.modo==="garra"?Tc[e][1]:ue(Y(t).c).c[0]}"><img src="${dn(Y(t).p,_.listos[t]?"alegre":"neutral")}" alt=""><b>${Bt(Y(t).n)}</b><span>${_.listos[t]?"Listo":"Toca Listo"}</span></div>`).join("")}</div>`;if(_.f==="casa"||_.f==="final")return ub();if(_.f==="dibuja")return VM();if(_.f==="esquiva")return XM();if(_.f==="globo")return KM();if(_.f==="escon")return ib();if(_.f==="campana")return FM(i);if(_.f==="garra")return ym(i)+(_.lim?"":'<p class="reglas des">Empate. El siguiente peluche gana</p>');if(_.f==="pista"){let t=i.gan;return`${ym(i)}${i.et==="lista"?`<div class="ronda1">Ronda ${i.n}</div>`:i.et==="juega"?`<div id="reloj"></div><div class="pista"><span>${Bt(i.txt)}</span></div><p class="reglas">Toca el animal en tu celular</p>`:`<div class="pista arriba"><span>${Bt(i.txt)}</span></div><div class="retrato"><img src="p/${t?t.a:i.si[0]}.webp" alt=""></div><div class="hallado"><b>${wc[t?t.a:i.si[0]]}</b><span>${t?`Punto para ${Bt(Y(t.i).n)}`:"Se acab\xF3 el tiempo"}</span></div>`}`}return`<h2 class="ganador" style="--c:${ue(Y(_.g).c).c[0]}">${i.eqg?.length>1?`\xA1Ganan ${i.eqg.map(t=>Bt(Xe(t).n)).join(" y ")}!`:`\xA1Gana ${Bt(Y(_.g).n)}!`}</h2><ol class="lugares">${i.orden.filter(t=>Y(t)).map(t=>`<li><b>${Bt(Y(t).n)}</b><span>${i.pts[t]}</span></li>`).join("")}</ol>${_.R?"":`<div class="bts">${In("fin","Revancha","oro","rev")}${In("fin","Men\xFA","","menu")}</div>`}`}function Oi(i,t=""){let e=Rt("#gran");e.className=t,e.innerHTML=i?`<span>${i}</span>`:""}var _b=(i,t="")=>`<div class="ficha ${je(i)?"":"off"} ${t}" style="--c:${ue(i.c).c[0]};--d:${ue(i.c).c[1]}"><img src="${Wi(i)}" alt=""><b>${Bt(i.n)}</b>${yr(i.c)}${je(i)?"":"<small>Sin conexi\xF3n</small>"}</div>`,Tu=i=>`<div class="qr ${i?"chica":""}"><div class="qrc">${_.qr||""}</div><div>${i?"Escanea para entrar":`<strong>Escanea para entrar</strong><span>o abre ${Bt(Ru.replace(/^https?:\/\//,"").replace(/\/$/,""))}<br>con el c\xF3digo <em>${_.cod}</em></span>`}</div></div>`;function vb(i){let t=e=>{let n=Y(i[e]),s=Math.max(i.tiros,i.r[e].length+(Pr(i)?1:0)),r=Math.max(0,Math.max(i.r.a.length,i.r.b.length)-i.tiros+(Pr(i)?1:0)),a=[];for(let o=r;o<r+i.tiros;o++){let l=i.r[e][o];a.push(`<i class="${l===!0?"g":l===!1?"x":o===i.r[e].length&&i.turno===e&&_.f==="turno"?"ya":""}">${l===!0?br.gol:l===!1?br.no:""}</i>`)}return`<div class="eq ${e}" style="--c:${ue(n.c).c[0]}">${yr(n.c)}<div><b>${Bt(n.n)}</b><div class="tiros">${a.join("")}</div></div><strong>${Mi(i,e)}</strong></div>`};return`<div class="marca">${t("a")}${t("b")}</div>`}function xb(i){let t=i.rondas[0].length,e=Ja(i),n=(s,r,a,o)=>{let l=s&&Y(s);return`<div class="lj ${r.g&&r.g!==s?"pierde":""} ${r.g&&r.g===s?"gana":""}" ${l?`style="--c:${ue(l.c).c[0]}"`:""}>${l?`<img src="${Wi(l)}" alt=""><b>${Bt(l.n)}</b>${yr(l.c)}`:a===0&&!s?'<b class="vac">Pase directo</b>':'<b class="vac">Por definir</b>'}</div>`};return`<div class="llave n${t}">${i.rondas.map((s,r)=>`<div class="ronda"><h3>${th(i,r)}</h3><div class="duelos">${s.map((a,o)=>`<div class="duelo ${e&&e.r===r&&e.k===o?"ya":""}">${n(a.a,a,r,o)}${n(a.b,a,r,o)}</div>`).join("")}</div></div>`).join("")}</div>`}var In=(i,t,e="",n="")=>`<button data-a="${i}" data-v="${n}" class="bt ${e}">${t}</button>`;function Ia(){if(!Pa)return;document.body.dataset.f=_.f;let i=tn(),t=_.m,e="";if(_.f==="sala"){let n=Y(xs()),s=i.filter(r=>je(Y(r))).length>=3;e=`<h1 class="logo">Jueguitos</h1><button data-a="jugar" data-v="torneo" class="lado iz ${s?"":"no"}">${br.copa}<span>Torneo de penales</span><small>${s?`${i.length} jugadores`:"Desde 3 jugadores"}</small></button><button data-a="abre" data-v="1" class="carta penales gran ${i.length?"":"no"}"><img class="g1" src="g/aqua.webp" alt=""><img class="g2" src="p/buho-m.webp" alt=""><img class="g3" src="p/panda-m.webp" alt=""><img class="g4" src="p/campana.webp" alt=""><img src="i/portada.webp" alt=""><span>Juegos</span></button><button data-a="jugar" data-v="rey" class="lado de ${i.length>1?"":"no"}"><img src="h/1f451.webp" alt=""><span>Rey de los Jueguitos</span><small>${i.length>1?"Torneo de juegos":"Desde 2 jugadores"}</small></button><p class="aviso">${n?`<b>${Bt(n.n)}</b> elige el juego en su celular`:"Esperando al primer jugador"}</p><div class="base">${Tu()}<div class="fichas">${Array.from({length:Mc},(r,a)=>i[a]?_b(Y(i[a]),i[a]===xs()?"jefe":""):'<div class="ficha vacia"></div>').join("")}</div></div>`,_.mj&&(e+=`<div class="mju"><h2>Juegos</h2><button data-a="abre" data-v="0" class="bt mre">Regresar</button><div class="cua">${Fa.map((r,a)=>`<button data-a="jugar" data-v="${r.id}" class="${i.length>=r.min?"":"no"}" style="background:${r.c};animation-delay:${a*.03}s"><img src="${r.im}" alt=""><span>${r.n}</span></button>`).join("")}</div></div>`)}else if(_.F&&["intro","garra","pista","campana","casa","escon","globo","esquiva","dibuja","final","podio"].includes(_.f))e=gb();else if(_.R&&["cuantos","sorteo","tabla","rey"].includes(_.f))e=WM();else if(_.f==="llave"){let n=_.prox;e=`<h2 class="tit">${_.nr}</h2><p class="sub">Siguen <b>${Bt(Y(n.a).n)}</b> y <b>${Bt(Y(n.b).n)}</b></p>${xb(_.T)}${Tu(1)}`}else if(_.f==="versus"){let n=(s,r)=>`<div class="vs ${r}" style="--c:${ue(Y(s).c).c[0]}"><b>${Bt(Y(s).n)}</b><span>${yr(Y(s).c)}${ue(Y(s).c).n}</span><em class="${_.listos[r]?"si":""}">${_.listos[r]?"Listo":"Toca Listo en tu celular"}</em></div>`;e=`${_.T?`<h2 class="tit chico">${_.nr}</h2>`:""}${n(t.a,"a")}<div class="contra">VS</div>${n(t.b,"b")}<p class="reglas">Uno elige d\xF3nde tira y el otro d\xF3nde se lanza. Si eligen el mismo lugar, es atajada.</p>`}else if(["turno","tiro","res"].includes(_.f)){let n=t.turno,s=_.f==="res"?_.u.t:t[n],r=_.f==="res"?_.u.d:t[vc(n)],a=xc(s),o=vc(a),l=Object.values(_.pron),c=l.filter(Boolean).length;e=vb(t),_.f==="turno"&&(e+=`<div id="reloj"></div><div class="papeles"><div class="tira ${_.sel[a]?"si":""}"><small>Tira</small><b>${Bt(Y(s).n)}</b><span>${_.sel[a]?"Listo":"Eligiendo"}</span></div><div class="ataja ${_.sel[o]?"si":""}"><small>Ataja</small><b>${Bt(Y(r).n)}</b><span>${_.sel[o]?"Listo":"Eligiendo"}</span></div></div>${l.length?`<p class="pron">El p\xFAblico: <b>${c}</b> ${c===1?"dice":"dicen"} gol, <b>${l.length-c}</b> ${l.length-c===1?"dice":"dicen"} atajada</p>`:""}`)}else if(_.f==="fin"){let n=Y(_.g),s=Y(t.a===_.g?t.b:t.a),r=xc(_.g);e=`<h2 class="ganador" style="--c:${ue(n.c).c[0]}">\xA1Gana ${Bt(n.n)}!</h2><div class="res">${_.wo?`${Bt(s.n)} se fue`:`${Mi(t,r)} a ${Mi(t,vc(r))}`}</div>${_.T?'<p class="reglas">Pasa a la siguiente ronda</p>':`<div class="bts">${In("fin","Revancha","oro","rev")}${_.haySig?In("fin",`Sigue ${Bt(Y(_.cola.find(a=>a!==s.id))?.n||"la reta")}`,"rosa","sig"):""}${In("fin","Men\xFA","","menu")}</div>${Tu(1)}`}`}else if(_.f==="campeon"){let n=Y(_.g);e=`<h2 class="ganador camp" style="--c:${ue(n.c).c[0]}">${Bt(n.n)}<small>Campe\xF3n del torneo</small></h2><div class="bts">${In("fin","Otro torneo","oro","rev")}${In("fin","Men\xFA","","menu")}</div>`}ae(Rt("#ui"),e),_.f==="campana"&&OM(),_.f==="casa"&&db(),_.f==="escon"&&sb(),_.f==="globo"&&QM(),_.f==="esquiva"&&jM(),_.f==="dibuja"&&HM(),ae(Rt("#panel"),mi?lf(_.cfg,{terminar:_.f!=="sala"}):""),Rt("#panel").hidden=!mi,Rt("#red").hidden=Sm}var Au=-1;function yb(){let i=Rt(".crono");if(i&&_.F?.fin){let s=Math.max(0,Math.ceil((_.F.fin-Ut())/1e3));ae(i,`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`)}let t=Rt("#reloj");if(!t||_.f!=="turno"&&_.f!=="pista"&&_.f!=="casa"&&_.f!=="escon"&&_.f!=="globo"&&_.f!=="dibuja"){Au=-1;return}let e=Math.max(0,_.lim-Ut())/1e3/ge,n=Math.ceil(e);n!==Au&&(Au=n,t.innerHTML=`<b>${n}</b>`,t.className=n<=3?"urge":"",n<=3&&n>0&&V.tic(n===1)),t.style.setProperty("--q",e/(_.f==="pista"?12:_.f==="casa"||_.f==="escon"||_.f==="globo"||_.f==="dibuja"?_.F.lt:_.cfg.seg))}async function dT(){document.body.className="tele",document.body.innerHTML=`<canvas id="c"></canvas><canvas id="c2"></canvas><div id="velo"></div><main id="ui"></main><div id="burbujas"></div><div id="gran"></div><button id="eng" data-a="ajustes" aria-label="Ajustes">${br.engrane}</button><div id="red" hidden>Conectando con los celulares\u2026</div><div id="panel" hidden></div><div id="ini"><h1 class="logo">Jueguitos</h1><button class="bt oro" data-a="empezar" disabled>Cargando <span id="pc">0</span> %</button><p>Con sonido y en pantalla completa</p></div>`;let i=()=>document.documentElement.style.fontSize=Math.min(innerWidth/160,innerHeight/90)+"px";addEventListener("resize",i),i();let t=_M("jgt");if(t?.cod){Object.assign(_,{cod:t.cod,jug:t.jug,orden:t.orden,cfg:{...Cc,...t.cfg},instr:t.instr}),delete _.jug[we];for(let c of _.orden)Y(c)?.fuera&&delete _.jug[c];_.orden=_.orden.filter(c=>Y(c))}else _.cod=rf();Ru=location.origin+location.pathname.replace(/index\.html$/,"");let e=location.search;_.qr=await bm.default.toString(Ru+(/local/.test(e)?e:"")+"#"+_.cod,{type:"svg",margin:1,errorCorrectionLevel:"M",color:{dark:"#12063aff",light:"#ffffffff"}}),document.addEventListener("click",c=>{let h=c.target.closest("[data-a]");if(!h||h.disabled)return;let f=h.dataset.a,d=h.dataset.v;if(f==="empezar")return Mm();if(f==="ajustes"&&(mi=!mi),f==="cerrar"&&(mi=!1),f==="cfg")return wm(h.dataset.k,cf(h.dataset.k,d));if(f==="jugar")return Am(d);if((f==="fin"||f==="seguir")&&(Me=d||f),f==="cuantos"&&Lm(+d),f==="abre"&&_.f==="sala")return _.mj=+d,V.boton(),_t();if(f==="quien"&&_.f==="esquiva"&&_.F.et==="quien"&&(_.F.quien=d),f==="menu")return ke();V.boton(),Ia()}),addEventListener("keydown",c=>{c.key==="Escape"&&mi&&(mi=!1,Ia()),c.key==="Enter"&&!Pa&&Mm()});let n;addEventListener("mousemove",()=>{document.body.classList.remove("quieto"),clearTimeout(n),n=setTimeout(()=>document.body.classList.add("quieto"),3e3)}),Cu=await af(_.cod,"tele",yM,c=>{Sm=c,bn(),Ia()}),window.JGT={S:_,get E(){return tt},red:Cu,son:V},setInterval(()=>{Ut()-Em>1400&&bn()},300),setInterval(yb,60);let s="";setInterval(()=>{let c=tn().map(h=>je(Y(h))).join();if(c!==s&&(s=c,_t()),_.f==="sala")for(let h of tn())Ut()-Y(h).visto>9e4&&Iu(h)},1e3);try{await Promise.all([document.fonts.load("40px Anton"),document.fonts.load('italic 700 20px "Barlow Condensed"')]),await cm("elenco.pak",c=>{let h=Rt("#pc");h&&(h.textContent=Math.round(c*95))}),tt=new lc(Rt("#c"),_.cfg.cal==="auto"?"alta":_.cfg.cal)}catch(c){console.error(c),Rt("#ini").innerHTML='<h1 class="logo">Jueguitos</h1><p>No se pudo abrir el estadio. Actualiza Chrome o prueba en otra computadora.</p>';return}tt.camara([0,4.2,15],[0,4.4,0],0,46),tt.b.visible=!1,tt.correr();let r=Rt("#ini button");r.disabled=!1,r.textContent="Empezar",r.focus();let a=0,o=null,l=!1;setInterval(()=>{let c=tt.mediaFps();if(!(_.cfg.cal!=="auto"||document.hidden||!Pa||l)){if(o){if(o.salta-- >0)return;c<o.f*1.15&&o.f>24&&(tt.calidad(o.q),l=!0),o=null,a=0;return}c<36?++a>=2&&tt.q!=="baja"&&(o={f:c,q:tt.q,salta:1},tt.calidad(tt.q==="alta"?"media":"baja")):a=0}},2500)}function Mm(){Pa||!tt||(Pa=!0,V.vol(_.cfg.mus/10,_.cfg.efe/10),V.abrir(),V.boton(),/local|ventana/.test(location.search)||document.documentElement.requestFullscreen?.().catch(()=>{}),uf(),Rt("#ini").remove(),Tm(),yc(0).then(()=>yc(1)))}export{dT as tele};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
