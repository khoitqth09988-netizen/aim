"use strict";(()=>{var j1=Object.create;var jv=Object.defineProperty;var $1=Object.getOwnPropertyDescriptor;var eT=Object.getOwnPropertyNames;var tT=Object.getPrototypeOf,aT=Object.prototype.hasOwnProperty;var Ti=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var nT=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of eT(e))!aT.call(t,i)&&i!==a&&jv(t,i,{get:()=>e[i],enumerable:!(n=$1(e,i))||n.enumerable});return t};var Ca=(t,e,a)=>(a=t!=null?j1(tT(t)):{},nT(e||!t||!t.__esModule?jv(a,"default",{value:t,enumerable:!0}):a,t));var lS=Ti(Qt=>{"use strict";function Om(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<zd(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Ai(t){return t.length===0?null:t[0]}function Gd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>zd(o,a))l<i&&0>zd(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>zd(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function zd(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Qt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?($v=performance,Qt.unstable_now=function(){return $v.now()}):(Nm=Date,eS=Nm.now(),Qt.unstable_now=function(){return Nm.now()-eS});var $v,Nm,eS,Wi=[],ws=[],iT=1,Jn=null,Ja=3,Fm=!1,ou=!1,lu=!1,km=!1,nS=typeof setTimeout=="function"?setTimeout:null,iS=typeof clearTimeout=="function"?clearTimeout:null,tS=typeof setImmediate<"u"?setImmediate:null;function Hd(t){for(var e=Ai(ws);e!==null;){if(e.callback===null)Gd(ws);else if(e.startTime<=t)Gd(ws),e.sortIndex=e.expirationTime,Om(Wi,e);else break;e=Ai(ws)}}function zm(t){if(lu=!1,Hd(t),!ou)if(Ai(Wi)!==null)ou=!0,Mo||(Mo=!0,_o());else{var e=Ai(ws);e!==null&&Hm(zm,e.startTime-t)}}var Mo=!1,uu=-1,sS=5,rS=-1;function oS(){return km?!0:!(Qt.unstable_now()-rS<sS)}function Um(){if(km=!1,Mo){var t=Qt.unstable_now();rS=t;var e=!0;try{e:{ou=!1,lu&&(lu=!1,iS(uu),uu=-1),Fm=!0;var a=Ja;try{t:{for(Hd(t),Jn=Ai(Wi);Jn!==null&&!(Jn.expirationTime>t&&oS());){var n=Jn.callback;if(typeof n=="function"){Jn.callback=null,Ja=Jn.priorityLevel;var i=n(Jn.expirationTime<=t);if(t=Qt.unstable_now(),typeof i=="function"){Jn.callback=i,Hd(t),e=!0;break t}Jn===Ai(Wi)&&Gd(Wi),Hd(t)}else Gd(Wi);Jn=Ai(Wi)}if(Jn!==null)e=!0;else{var s=Ai(ws);s!==null&&Hm(zm,s.startTime-t),e=!1}}break e}finally{Jn=null,Ja=a,Fm=!1}e=void 0}}finally{e?_o():Mo=!1}}}var _o;typeof tS=="function"?_o=function(){tS(Um)}:typeof MessageChannel<"u"?(Bm=new MessageChannel,aS=Bm.port2,Bm.port1.onmessage=Um,_o=function(){aS.postMessage(null)}):_o=function(){nS(Um,0)};var Bm,aS;function Hm(t,e){uu=nS(function(){t(Qt.unstable_now())},e)}Qt.unstable_IdlePriority=5;Qt.unstable_ImmediatePriority=1;Qt.unstable_LowPriority=4;Qt.unstable_NormalPriority=3;Qt.unstable_Profiling=null;Qt.unstable_UserBlockingPriority=2;Qt.unstable_cancelCallback=function(t){t.callback=null};Qt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):sS=0<t?Math.floor(1e3/t):5};Qt.unstable_getCurrentPriorityLevel=function(){return Ja};Qt.unstable_next=function(t){switch(Ja){case 1:case 2:case 3:var e=3;break;default:e=Ja}var a=Ja;Ja=e;try{return t()}finally{Ja=a}};Qt.unstable_requestPaint=function(){km=!0};Qt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Ja;Ja=t;try{return e()}finally{Ja=a}};Qt.unstable_scheduleCallback=function(t,e,a){var n=Qt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:iT++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Om(ws,t),Ai(Wi)===null&&t===Ai(ws)&&(lu?(iS(uu),uu=-1):lu=!0,Hm(zm,a-n))):(t.sortIndex=i,Om(Wi,t),ou||Fm||(ou=!0,Mo||(Mo=!0,_o()))),t};Qt.unstable_shouldYield=oS;Qt.unstable_wrapCallback=function(t){var e=Ja;return function(){var a=Ja;Ja=e;try{return t.apply(this,arguments)}finally{Ja=a}}}});var cS=Ti((Z3,uS)=>{"use strict";uS.exports=lS()});var _S=Ti(et=>{"use strict";var qm=Symbol.for("react.transitional.element"),sT=Symbol.for("react.portal"),rT=Symbol.for("react.fragment"),oT=Symbol.for("react.strict_mode"),lT=Symbol.for("react.profiler"),uT=Symbol.for("react.consumer"),cT=Symbol.for("react.context"),dT=Symbol.for("react.forward_ref"),fT=Symbol.for("react.suspense"),hT=Symbol.for("react.memo"),mS=Symbol.for("react.lazy"),pT=Symbol.for("react.activity"),dS=Symbol.iterator;function mT(t){return t===null||typeof t!="object"?null:(t=dS&&t[dS]||t["@@iterator"],typeof t=="function"?t:null)}var gS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},xS=Object.assign,vS={};function Lo(t,e,a){this.props=t,this.context=e,this.refs=vS,this.updater=a||gS}Lo.prototype.isReactComponent={};Lo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Lo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function SS(){}SS.prototype=Lo.prototype;function Wm(t,e,a){this.props=t,this.context=e,this.refs=vS,this.updater=a||gS}var Xm=Wm.prototype=new SS;Xm.constructor=Wm;xS(Xm,Lo.prototype);Xm.isPureReactComponent=!0;var fS=Array.isArray;function Vm(){}var Vt={H:null,A:null,T:null,S:null},yS=Object.prototype.hasOwnProperty;function Ym(t,e,a){var n=a.ref;return{$$typeof:qm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function gT(t,e){return Ym(t.type,e,t.props)}function Zm(t){return typeof t=="object"&&t!==null&&t.$$typeof===qm}function xT(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var hS=/\/+/g;function Gm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?xT(""+t.key):e.toString(36)}function vT(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Vm,Vm):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function bo(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case qm:case sT:r=!0;break;case mS:return r=t._init,bo(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+Gm(t,0):n,fS(i)?(a="",r!=null&&(a=r.replace(hS,"$&/")+"/"),bo(i,e,a,"",function(u){return u})):i!=null&&(Zm(i)&&(i=gT(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(hS,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(fS(t))for(var l=0;l<t.length;l++)n=t[l],s=o+Gm(n,l),r+=bo(n,e,a,s,i);else if(l=mT(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+Gm(n,l++),r+=bo(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return bo(vT(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Vd(t,e,a){if(t==null)return t;var n=[],i=0;return bo(t,n,"","",function(s){return e.call(a,s,i++)}),n}function ST(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var pS=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yT={map:Vd,forEach:function(t,e,a){Vd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Vd(t,function(){e++}),e},toArray:function(t){return Vd(t,function(e){return e})||[]},only:function(t){if(!Zm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Activity=pT;et.Children=yT;et.Component=Lo;et.Fragment=rT;et.Profiler=lT;et.PureComponent=Wm;et.StrictMode=oT;et.Suspense=fT;et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Vt;et.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Vt.H.useMemoCache(t)}};et.cache=function(t){return function(){return t.apply(null,arguments)}};et.cacheSignal=function(){return null};et.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=xS({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!yS.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return Ym(t.type,i,n)};et.createContext=function(t){return t={$$typeof:cT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:uT,_context:t},t};et.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)yS.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return Ym(t,s,i)};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:dT,render:t}};et.isValidElement=Zm;et.lazy=function(t){return{$$typeof:mS,_payload:{_status:-1,_result:t},_init:ST}};et.memo=function(t,e){return{$$typeof:hT,type:t,compare:e===void 0?null:e}};et.startTransition=function(t){var e=Vt.T,a={};Vt.T=a;try{var n=t(),i=Vt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Vm,pS)}catch(s){pS(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Vt.T=e}};et.unstable_useCacheRefresh=function(){return Vt.H.useCacheRefresh()};et.use=function(t){return Vt.H.use(t)};et.useActionState=function(t,e,a){return Vt.H.useActionState(t,e,a)};et.useCallback=function(t,e){return Vt.H.useCallback(t,e)};et.useContext=function(t){return Vt.H.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t,e){return Vt.H.useDeferredValue(t,e)};et.useEffect=function(t,e){return Vt.H.useEffect(t,e)};et.useEffectEvent=function(t){return Vt.H.useEffectEvent(t)};et.useId=function(){return Vt.H.useId()};et.useImperativeHandle=function(t,e,a){return Vt.H.useImperativeHandle(t,e,a)};et.useInsertionEffect=function(t,e){return Vt.H.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return Vt.H.useLayoutEffect(t,e)};et.useMemo=function(t,e){return Vt.H.useMemo(t,e)};et.useOptimistic=function(t,e){return Vt.H.useOptimistic(t,e)};et.useReducer=function(t,e,a){return Vt.H.useReducer(t,e,a)};et.useRef=function(t){return Vt.H.useRef(t)};et.useState=function(t){return Vt.H.useState(t)};et.useSyncExternalStore=function(t,e,a){return Vt.H.useSyncExternalStore(t,e,a)};et.useTransition=function(){return Vt.H.useTransition()};et.version="19.2.6"});var Xi=Ti((J3,MS)=>{"use strict";MS.exports=_S()});var LS=Ti(sn=>{"use strict";var _T=Xi();function bS(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Rs(){}var nn={d:{f:Rs,r:function(){throw Error(bS(522))},D:Rs,C:Rs,L:Rs,m:Rs,X:Rs,S:Rs,M:Rs},p:0,findDOMNode:null},MT=Symbol.for("react.portal");function bT(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:MT,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var cu=_T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nn;sn.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(bS(299));return bT(t,e,null,a)};sn.flushSync=function(t){var e=cu.T,a=nn.p;try{if(cu.T=null,nn.p=2,t)return t()}finally{cu.T=e,nn.p=a,nn.d.f()}};sn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,nn.d.C(t,e))};sn.prefetchDNS=function(t){typeof t=="string"&&nn.d.D(t)};sn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=qd(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?nn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&nn.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};sn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=qd(e.as,e.crossOrigin);nn.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&nn.d.M(t)};sn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=qd(a,e.crossOrigin);nn.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};sn.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=qd(e.as,e.crossOrigin);nn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else nn.d.m(t)};sn.requestFormReset=function(t){nn.d.r(t)};sn.unstable_batchedUpdates=function(t,e){return t(e)};sn.useFormState=function(t,e,a){return cu.H.useFormState(t,e,a)};sn.useFormStatus=function(){return cu.H.useHostTransitionStatus()};sn.version="19.2.6"});var AS=Ti((j3,TS)=>{"use strict";function CS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(CS)}catch(t){console.error(t)}}CS(),TS.exports=LS()});var kb=Ti(gh=>{"use strict";var Aa=cS(),$y=Xi(),LT=AS();function ie(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function e_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ju(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function t_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function a_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ES(t){if(Ju(t)!==t)throw Error(ie(188))}function CT(t){var e=t.alternate;if(!e){if(e=Ju(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return ES(i),t;if(s===n)return ES(i),e;s=s.sibling}throw Error(ie(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(ie(189))}}if(a.alternate!==n)throw Error(ie(190))}if(a.tag!==3)throw Error(ie(188));return a.stateNode.current===a?t:e}function n_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=n_(t),e!==null)return e;t=t.sibling}return null}var Xt=Object.assign,TT=Symbol.for("react.element"),Wd=Symbol.for("react.transitional.element"),vu=Symbol.for("react.portal"),wo=Symbol.for("react.fragment"),i_=Symbol.for("react.strict_mode"),Eg=Symbol.for("react.profiler"),s_=Symbol.for("react.consumer"),es=Symbol.for("react.context"),b0=Symbol.for("react.forward_ref"),Ig=Symbol.for("react.suspense"),wg=Symbol.for("react.suspense_list"),L0=Symbol.for("react.memo"),Ds=Symbol.for("react.lazy"),Rg=Symbol.for("react.activity"),AT=Symbol.for("react.memo_cache_sentinel"),IS=Symbol.iterator;function du(t){return t===null||typeof t!="object"?null:(t=IS&&t[IS]||t["@@iterator"],typeof t=="function"?t:null)}var ET=Symbol.for("react.client.reference");function Dg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ET?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case wo:return"Fragment";case Eg:return"Profiler";case i_:return"StrictMode";case Ig:return"Suspense";case wg:return"SuspenseList";case Rg:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case vu:return"Portal";case es:return t.displayName||"Context";case s_:return(t._context.displayName||"Context")+".Consumer";case b0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case L0:return e=t.displayName||null,e!==null?e:Dg(t.type)||"Memo";case Ds:e=t._payload,t=t._init;try{return Dg(t(e))}catch{}}return null}var Su=Array.isArray,Je=$y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=LT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Br={pending:!1,data:null,method:null,action:null},Pg=[],Ro=-1;function Di(t){return{current:t}}function Ba(t){0>Ro||(t.current=Pg[Ro],Pg[Ro]=null,Ro--)}function Ht(t,e){Ro++,Pg[Ro]=t.current,t.current=e}var Ri=Di(null),Bu=Di(null),Vs=Di(null),Cf=Di(null);function Tf(t,e){switch(Ht(Vs,e),Ht(Bu,t),Ht(Ri,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?By(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=By(e),t=Cb(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ba(Ri),Ht(Ri,t)}function Ko(){Ba(Ri),Ba(Bu),Ba(Vs)}function Ng(t){t.memoizedState!==null&&Ht(Cf,t);var e=Ri.current,a=Cb(e,t.type);e!==a&&(Ht(Bu,t),Ht(Ri,a))}function Af(t){Bu.current===t&&(Ba(Ri),Ba(Bu)),Cf.current===t&&(Ba(Cf),Yu._currentValue=Br)}var Km,wS;function Dr(t){if(Km===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Km=e&&e[1]||"",wS=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Km+t+wS}var Jm=!1;function Qm(t,e){if(!t||Jm)return"";Jm=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var f=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){f=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){f=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&f&&typeof h.stack=="string")return[h.stack,f.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var c=`
`+l[n].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=n&&0<=i);break}}}finally{Jm=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Dr(a):""}function IT(t,e){switch(t.tag){case 26:case 27:case 5:return Dr(t.type);case 16:return Dr("Lazy");case 13:return t.child!==e&&e!==null?Dr("Suspense Fallback"):Dr("Suspense");case 19:return Dr("SuspenseList");case 0:case 15:return Qm(t.type,!1);case 11:return Qm(t.type.render,!1);case 1:return Qm(t.type,!0);case 31:return Dr("Activity");default:return""}}function RS(t){try{var e="",a=null;do e+=IT(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ug=Object.prototype.hasOwnProperty,C0=Aa.unstable_scheduleCallback,jm=Aa.unstable_cancelCallback,wT=Aa.unstable_shouldYield,RT=Aa.unstable_requestPaint,Dn=Aa.unstable_now,DT=Aa.unstable_getCurrentPriorityLevel,r_=Aa.unstable_ImmediatePriority,o_=Aa.unstable_UserBlockingPriority,Ef=Aa.unstable_NormalPriority,PT=Aa.unstable_LowPriority,l_=Aa.unstable_IdlePriority,NT=Aa.log,UT=Aa.unstable_setDisableYieldValue,Qu=null,Pn=null;function Fs(t){if(typeof NT=="function"&&UT(t),Pn&&typeof Pn.setStrictMode=="function")try{Pn.setStrictMode(Qu,t)}catch{}}var Nn=Math.clz32?Math.clz32:FT,BT=Math.log,OT=Math.LN2;function FT(t){return t>>>=0,t===0?32:31-(BT(t)/OT|0)|0}var Xd=256,Yd=262144,Zd=4194304;function Pr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function eh(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Pr(n):(r&=o,r!==0?i=Pr(r):a||(a=o&~t,a!==0&&(i=Pr(a))))):(o=n&~s,o!==0?i=Pr(o):r!==0?i=Pr(r):a||(a=n&~t,a!==0&&(i=Pr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function ju(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function kT(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u_(){var t=Zd;return Zd<<=1,(Zd&62914560)===0&&(Zd=4194304),t}function $m(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function $u(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function zT(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var c=31-Nn(a),p=1<<c;o[c]=0,l[c]=-1;var f=u[c];if(f!==null)for(u[c]=null,c=0;c<f.length;c++){var h=f[c];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&c_(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function c_(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Nn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function d_(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Nn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function f_(t,e){var a=e&-e;return a=(a&42)!==0?1:T0(a),(a&(t.suspendedLanes|e))!==0?0:a}function T0(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function A0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function h_(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:Bb(t.type))}function DS(t,e){var a=Tt.p;try{return Tt.p=t,e()}finally{Tt.p=a}}var ar=Math.random().toString(36).slice(2),Ga="__reactFiber$"+ar,vn="__reactProps$"+ar,rl="__reactContainer$"+ar,Bg="__reactEvents$"+ar,HT="__reactListeners$"+ar,GT="__reactHandles$"+ar,PS="__reactResources$"+ar,ec="__reactMarker$"+ar;function E0(t){delete t[Ga],delete t[vn],delete t[Bg],delete t[HT],delete t[GT]}function Do(t){var e=t[Ga];if(e)return e;for(var a=t.parentNode;a;){if(e=a[rl]||a[Ga]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Hy(t);t!==null;){if(a=t[Ga])return a;t=Hy(t)}return e}t=a,a=t.parentNode}return null}function ol(t){if(t=t[Ga]||t[rl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function yu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ie(33))}function Go(t){var e=t[PS];return e||(e=t[PS]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ua(t){t[ec]=!0}var p_=new Set,m_={};function Xr(t,e){Jo(t,e),Jo(t+"Capture",e)}function Jo(t,e){for(m_[t]=e,t=0;t<e.length;t++)p_.add(e[t])}var VT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),NS={},US={};function qT(t){return Ug.call(US,t)?!0:Ug.call(NS,t)?!1:VT.test(t)?US[t]=!0:(NS[t]=!0,!1)}function cf(t,e,a){if(qT(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Kd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Yi(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function g_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function WT(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Og(t){if(!t._valueTracker){var e=g_(t)?"checked":"value";t._valueTracker=WT(t,e,""+t[e])}}function x_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=g_(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function If(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var XT=/[\n"\\]/g;function ti(t){return t.replace(XT,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Fg(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+jn(e)):t.value!==""+jn(e)&&(t.value=""+jn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?kg(t,r,jn(e)):a!=null?kg(t,r,jn(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+jn(o):t.removeAttribute("name")}function v_(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Og(t);return}a=a!=null?""+jn(a):"",e=e!=null?""+jn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Og(t)}function kg(t,e,a){e==="number"&&If(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Vo(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+jn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function S_(t,e,a){if(e!=null&&(e=""+jn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+jn(a):""}function y_(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(ie(92));if(Su(n)){if(1<n.length)throw Error(ie(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=jn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Og(t)}function Qo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var YT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function BS(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||YT.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function __(t,e,a){if(e!=null&&typeof e!="object")throw Error(ie(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&BS(t,i,n)}else for(var s in e)e.hasOwnProperty(s)&&BS(t,s,e[s])}function I0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ZT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),KT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function df(t){return KT.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ts(){}var zg=null;function w0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Po=null,qo=null;function OS(t){var e=ol(t);if(e&&(t=e.stateNode)){var a=t[vn]||null;e:switch(t=e.stateNode,e.type){case"input":if(Fg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ti(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[vn]||null;if(!i)throw Error(ie(90));Fg(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&x_(n)}break e;case"textarea":S_(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Vo(t,!!a.multiple,e,!1)}}}var eg=!1;function M_(t,e,a){if(eg)return t(e,a);eg=!0;try{var n=t(e);return n}finally{if(eg=!1,(Po!==null||qo!==null)&&(fh(),Po&&(e=Po,t=qo,qo=Po=null,OS(e),t)))for(e=0;e<t.length;e++)OS(t[e])}}function Ou(t,e){var a=t.stateNode;if(a===null)return null;var n=a[vn]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(ie(231,e,typeof a));return a}var rs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hg=!1;if(rs)try{Co={},Object.defineProperty(Co,"passive",{get:function(){Hg=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{Hg=!1}var Co,ks=null,R0=null,ff=null;function b_(){if(ff)return ff;var t,e=R0,a=e.length,n,i="value"in ks?ks.value:ks.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return ff=i.slice(t,1<n?1-n:void 0)}function hf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Jd(){return!0}function FS(){return!1}function Sn(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Jd:FS,this.isPropagationStopped=FS,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jd)},persist:function(){},isPersistent:Jd}),e}var Yr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},th=Sn(Yr),tc=Xt({},Yr,{view:0,detail:0}),JT=Sn(tc),tg,ag,fu,ah=Xt({},tc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:D0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fu&&(fu&&t.type==="mousemove"?(tg=t.screenX-fu.screenX,ag=t.screenY-fu.screenY):ag=tg=0,fu=t),tg)},movementY:function(t){return"movementY"in t?t.movementY:ag}}),kS=Sn(ah),QT=Xt({},ah,{dataTransfer:0}),jT=Sn(QT),$T=Xt({},tc,{relatedTarget:0}),ng=Sn($T),eA=Xt({},Yr,{animationName:0,elapsedTime:0,pseudoElement:0}),tA=Sn(eA),aA=Xt({},Yr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nA=Sn(aA),iA=Xt({},Yr,{data:0}),zS=Sn(iA),sA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=oA[t])?!!e[t]:!1}function D0(){return lA}var uA=Xt({},tc,{key:function(t){if(t.key){var e=sA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=hf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?rA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:D0,charCode:function(t){return t.type==="keypress"?hf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cA=Sn(uA),dA=Xt({},ah,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),HS=Sn(dA),fA=Xt({},tc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:D0}),hA=Sn(fA),pA=Xt({},Yr,{propertyName:0,elapsedTime:0,pseudoElement:0}),mA=Sn(pA),gA=Xt({},ah,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xA=Sn(gA),vA=Xt({},Yr,{newState:0,oldState:0}),SA=Sn(vA),yA=[9,13,27,32],P0=rs&&"CompositionEvent"in window,bu=null;rs&&"documentMode"in document&&(bu=document.documentMode);var _A=rs&&"TextEvent"in window&&!bu,L_=rs&&(!P0||bu&&8<bu&&11>=bu),GS=" ",VS=!1;function C_(t,e){switch(t){case"keyup":return yA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function T_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var No=!1;function MA(t,e){switch(t){case"compositionend":return T_(e);case"keypress":return e.which!==32?null:(VS=!0,GS);case"textInput":return t=e.data,t===GS&&VS?null:t;default:return null}}function bA(t,e){if(No)return t==="compositionend"||!P0&&C_(t,e)?(t=b_(),ff=R0=ks=null,No=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return L_&&e.locale!=="ko"?null:e.data;default:return null}}var LA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qS(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!LA[t.type]:e==="textarea"}function A_(t,e,a,n){Po?qo?qo.push(n):qo=[n]:Po=n,e=Yf(e,"onChange"),0<e.length&&(a=new th("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Lu=null,Fu=null;function CA(t){Mb(t,0)}function nh(t){var e=yu(t);if(x_(e))return t}function WS(t,e){if(t==="change")return e}var E_=!1;rs&&(rs?(jd="oninput"in document,jd||(ig=document.createElement("div"),ig.setAttribute("oninput","return;"),jd=typeof ig.oninput=="function"),Qd=jd):Qd=!1,E_=Qd&&(!document.documentMode||9<document.documentMode));var Qd,jd,ig;function XS(){Lu&&(Lu.detachEvent("onpropertychange",I_),Fu=Lu=null)}function I_(t){if(t.propertyName==="value"&&nh(Fu)){var e=[];A_(e,Fu,t,w0(t)),M_(CA,e)}}function TA(t,e,a){t==="focusin"?(XS(),Lu=e,Fu=a,Lu.attachEvent("onpropertychange",I_)):t==="focusout"&&XS()}function AA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nh(Fu)}function EA(t,e){if(t==="click")return nh(e)}function IA(t,e){if(t==="input"||t==="change")return nh(e)}function wA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Bn=typeof Object.is=="function"?Object.is:wA;function ku(t,e){if(Bn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Ug.call(e,i)||!Bn(t[i],e[i]))return!1}return!0}function YS(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ZS(t,e){var a=YS(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=YS(a)}}function w_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?w_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function R_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=If(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=If(t.document)}return e}function N0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var RA=rs&&"documentMode"in document&&11>=document.documentMode,Uo=null,Gg=null,Cu=null,Vg=!1;function KS(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Vg||Uo==null||Uo!==If(n)||(n=Uo,"selectionStart"in n&&N0(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Cu&&ku(Cu,n)||(Cu=n,n=Yf(Gg,"onSelect"),0<n.length&&(e=new th("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Uo)))}function Rr(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Bo={animationend:Rr("Animation","AnimationEnd"),animationiteration:Rr("Animation","AnimationIteration"),animationstart:Rr("Animation","AnimationStart"),transitionrun:Rr("Transition","TransitionRun"),transitionstart:Rr("Transition","TransitionStart"),transitioncancel:Rr("Transition","TransitionCancel"),transitionend:Rr("Transition","TransitionEnd")},sg={},D_={};rs&&(D_=document.createElement("div").style,"AnimationEvent"in window||(delete Bo.animationend.animation,delete Bo.animationiteration.animation,delete Bo.animationstart.animation),"TransitionEvent"in window||delete Bo.transitionend.transition);function Zr(t){if(sg[t])return sg[t];if(!Bo[t])return t;var e=Bo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in D_)return sg[t]=e[a];return t}var P_=Zr("animationend"),N_=Zr("animationiteration"),U_=Zr("animationstart"),DA=Zr("transitionrun"),PA=Zr("transitionstart"),NA=Zr("transitioncancel"),B_=Zr("transitionend"),O_=new Map,qg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qg.push("scrollEnd");function vi(t,e){O_.set(t,e),Xr(e,[t])}var wf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Qn=[],Oo=0,U0=0;function ih(){for(var t=Oo,e=U0=Oo=0;e<t;){var a=Qn[e];Qn[e++]=null;var n=Qn[e];Qn[e++]=null;var i=Qn[e];Qn[e++]=null;var s=Qn[e];if(Qn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&F_(a,i,s)}}function sh(t,e,a,n){Qn[Oo++]=t,Qn[Oo++]=e,Qn[Oo++]=a,Qn[Oo++]=n,U0|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function B0(t,e,a,n){return sh(t,e,a,n),Rf(t)}function Kr(t,e){return sh(t,null,null,e),Rf(t)}function F_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Nn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Rf(t){if(50<Nu)throw Nu=0,d0=null,Error(ie(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Fo={};function UA(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wn(t,e,a,n){return new UA(t,e,a,n)}function O0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ns(t,e){var a=t.alternate;return a===null?(a=wn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function k_(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function pf(t,e,a,n,i,s){var r=0;if(n=t,typeof t=="function")O0(t)&&(r=1);else if(typeof t=="string")r=FE(t,a,Ri.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Rg:return t=wn(31,a,e,i),t.elementType=Rg,t.lanes=s,t;case wo:return Or(a.children,i,s,e);case i_:r=8,i|=24;break;case Eg:return t=wn(12,a,e,i|2),t.elementType=Eg,t.lanes=s,t;case Ig:return t=wn(13,a,e,i),t.elementType=Ig,t.lanes=s,t;case wg:return t=wn(19,a,e,i),t.elementType=wg,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case es:r=10;break e;case s_:r=9;break e;case b0:r=11;break e;case L0:r=14;break e;case Ds:r=16,n=null;break e}r=29,a=Error(ie(130,t===null?"null":typeof t,"")),n=null}return e=wn(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Or(t,e,a,n){return t=wn(7,t,n,e),t.lanes=a,t}function rg(t,e,a){return t=wn(6,t,null,e),t.lanes=a,t}function z_(t){var e=wn(18,null,null,0);return e.stateNode=t,e}function og(t,e,a){return e=wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var JS=new WeakMap;function ai(t,e){if(typeof t=="object"&&t!==null){var a=JS.get(t);return a!==void 0?a:(e={value:t,source:e,stack:RS(e)},JS.set(t,e),e)}return{value:t,source:e,stack:RS(e)}}var ko=[],zo=0,Df=null,zu=0,$n=[],ei=0,js=null,Ei=1,Ii="";function ji(t,e){ko[zo++]=zu,ko[zo++]=Df,Df=t,zu=e}function H_(t,e,a){$n[ei++]=Ei,$n[ei++]=Ii,$n[ei++]=js,js=t;var n=Ei;t=Ii;var i=32-Nn(n)-1;n&=~(1<<i),a+=1;var s=32-Nn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Ei=1<<32-Nn(e)+i|a<<i|n,Ii=s+t}else Ei=1<<s|a<<i|n,Ii=t}function F0(t){t.return!==null&&(ji(t,1),H_(t,1,0))}function k0(t){for(;t===Df;)Df=ko[--zo],ko[zo]=null,zu=ko[--zo],ko[zo]=null;for(;t===js;)js=$n[--ei],$n[ei]=null,Ii=$n[--ei],$n[ei]=null,Ei=$n[--ei],$n[ei]=null}function G_(t,e){$n[ei++]=Ei,$n[ei++]=Ii,$n[ei++]=js,Ei=e.id,Ii=e.overflow,js=t}var Va=null,Wt=null,gt=!1,qs=null,ni=!1,Wg=Error(ie(519));function $s(t){var e=Error(ie(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Hu(ai(e,t)),Wg}function QS(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ga]=t,e[vn]=n,a){case"dialog":ft("cancel",e),ft("close",e);break;case"iframe":case"object":case"embed":ft("load",e);break;case"video":case"audio":for(a=0;a<Wu.length;a++)ft(Wu[a],e);break;case"source":ft("error",e);break;case"img":case"image":case"link":ft("error",e),ft("load",e);break;case"details":ft("toggle",e);break;case"input":ft("invalid",e),v_(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ft("invalid",e);break;case"textarea":ft("invalid",e),y_(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||Lb(e.textContent,a)?(n.popover!=null&&(ft("beforetoggle",e),ft("toggle",e)),n.onScroll!=null&&ft("scroll",e),n.onScrollEnd!=null&&ft("scrollend",e),n.onClick!=null&&(e.onclick=ts),e=!0):e=!1,e||$s(t,!0)}function jS(t){for(Va=t.return;Va;)switch(Va.tag){case 5:case 31:case 13:ni=!1;return;case 27:case 3:ni=!0;return;default:Va=Va.return}}function To(t){if(t!==Va)return!1;if(!gt)return jS(t),gt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||g0(t.type,t.memoizedProps)),a=!a),a&&Wt&&$s(t),jS(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));Wt=zy(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));Wt=zy(t)}else e===27?(e=Wt,nr(t.type)?(t=y0,y0=null,Wt=t):Wt=e):Wt=Va?si(t.stateNode.nextSibling):null;return!0}function Hr(){Wt=Va=null,gt=!1}function lg(){var t=qs;return t!==null&&(gn===null?gn=t:gn.push.apply(gn,t),qs=null),t}function Hu(t){qs===null?qs=[t]:qs.push(t)}var Xg=Di(null),Jr=null,as=null;function Ns(t,e,a){Ht(Xg,e._currentValue),e._currentValue=a}function is(t){t._currentValue=Xg.current,Ba(Xg)}function Yg(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Zg(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Yg(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(ie(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Yg(r,a,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function ll(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(ie(387));if(r=r.memoizedProps,r!==null){var o=i.type;Bn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Cf.current){if(r=i.alternate,r===null)throw Error(ie(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Yu):t=[Yu])}i=i.return}t!==null&&Zg(e,t,a,n),e.flags|=262144}function Pf(t){for(t=t.firstContext;t!==null;){if(!Bn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Gr(t){Jr=t,as=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function qa(t){return V_(Jr,t)}function $d(t,e){return Jr===null&&Gr(t),V_(t,e)}function V_(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},as===null){if(t===null)throw Error(ie(308));as=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else as=as.next=e;return a}var BA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},OA=Aa.unstable_scheduleCallback,FA=Aa.unstable_NormalPriority,Sa={$$typeof:es,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function z0(){return{controller:new BA,data:new Map,refCount:0}}function ac(t){t.refCount--,t.refCount===0&&OA(FA,function(){t.controller.abort()})}var Tu=null,Kg=0,jo=0,Wo=null;function kA(t,e){if(Tu===null){var a=Tu=[];Kg=0,jo=dx(),Wo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Kg++,e.then($S,$S),e}function $S(){if(--Kg===0&&Tu!==null){Wo!==null&&(Wo.status="fulfilled");var t=Tu;Tu=null,jo=0,Wo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function zA(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var ey=Je.S;Je.S=function(t,e){nb=Dn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&kA(t,e),ey!==null&&ey(t,e)};var Fr=Di(null);function H0(){var t=Fr.current;return t!==null?t:Ut.pooledCache}function mf(t,e){e===null?Ht(Fr,Fr.current):Ht(Fr,e.pool)}function q_(){var t=H0();return t===null?null:{parent:Sa._currentValue,pool:t}}var ul=Error(ie(460)),G0=Error(ie(474)),rh=Error(ie(542)),Nf={then:function(){}};function ty(t){return t=t.status,t==="fulfilled"||t==="rejected"}function W_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ts,ts),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ny(t),t;default:if(typeof e.status=="string")e.then(ts,ts);else{if(t=Ut,t!==null&&100<t.shellSuspendCounter)throw Error(ie(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ny(t),t}throw kr=e,ul}}function Nr(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(kr=a,ul):a}}var kr=null;function ay(){if(kr===null)throw Error(ie(459));var t=kr;return kr=null,t}function ny(t){if(t===ul||t===rh)throw Error(ie(483))}var Xo=null,Gu=0;function ef(t){var e=Gu;return Gu+=1,Xo===null&&(Xo=[]),W_(Xo,t,e)}function hu(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function tf(t,e){throw e.$$typeof===TT?Error(ie(525)):(t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function X_(t){function e(d,m){if(t){var _=d.deletions;_===null?(d.deletions=[m],d.flags|=16):_.push(m)}}function a(d,m){if(!t)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function n(d){for(var m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function i(d,m){return d=ns(d,m),d.index=0,d.sibling=null,d}function s(d,m,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<m?(d.flags|=67108866,m):_):(d.flags|=67108866,m)):(d.flags|=1048576,m)}function r(d){return t&&d.alternate===null&&(d.flags|=67108866),d}function o(d,m,_,y){return m===null||m.tag!==6?(m=rg(_,d.mode,y),m.return=d,m):(m=i(m,_),m.return=d,m)}function l(d,m,_,y){var T=_.type;return T===wo?c(d,m,_.props.children,y,_.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ds&&Nr(T)===m.type)?(m=i(m,_.props),hu(m,_),m.return=d,m):(m=pf(_.type,_.key,_.props,null,d.mode,y),hu(m,_),m.return=d,m)}function u(d,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=og(_,d.mode,y),m.return=d,m):(m=i(m,_.children||[]),m.return=d,m)}function c(d,m,_,y,T){return m===null||m.tag!==7?(m=Or(_,d.mode,y,T),m.return=d,m):(m=i(m,_),m.return=d,m)}function p(d,m,_){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=rg(""+m,d.mode,_),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wd:return _=pf(m.type,m.key,m.props,null,d.mode,_),hu(_,m),_.return=d,_;case vu:return m=og(m,d.mode,_),m.return=d,m;case Ds:return m=Nr(m),p(d,m,_)}if(Su(m)||du(m))return m=Or(m,d.mode,_,null),m.return=d,m;if(typeof m.then=="function")return p(d,ef(m),_);if(m.$$typeof===es)return p(d,$d(d,m),_);tf(d,m)}return null}function f(d,m,_,y){var T=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return T!==null?null:o(d,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Wd:return _.key===T?l(d,m,_,y):null;case vu:return _.key===T?u(d,m,_,y):null;case Ds:return _=Nr(_),f(d,m,_,y)}if(Su(_)||du(_))return T!==null?null:c(d,m,_,y,null);if(typeof _.then=="function")return f(d,m,ef(_),y);if(_.$$typeof===es)return f(d,m,$d(d,_),y);tf(d,_)}return null}function h(d,m,_,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return d=d.get(_)||null,o(m,d,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wd:return d=d.get(y.key===null?_:y.key)||null,l(m,d,y,T);case vu:return d=d.get(y.key===null?_:y.key)||null,u(m,d,y,T);case Ds:return y=Nr(y),h(d,m,_,y,T)}if(Su(y)||du(y))return d=d.get(_)||null,c(m,d,y,T,null);if(typeof y.then=="function")return h(d,m,_,ef(y),T);if(y.$$typeof===es)return h(d,m,_,$d(m,y),T);tf(m,y)}return null}function g(d,m,_,y){for(var T=null,E=null,v=m,C=m=0,U=null;v!==null&&C<_.length;C++){v.index>C?(U=v,v=null):U=v.sibling;var D=f(d,v,_[C],y);if(D===null){v===null&&(v=U);break}t&&v&&D.alternate===null&&e(d,v),m=s(D,m,C),E===null?T=D:E.sibling=D,E=D,v=U}if(C===_.length)return a(d,v),gt&&ji(d,C),T;if(v===null){for(;C<_.length;C++)v=p(d,_[C],y),v!==null&&(m=s(v,m,C),E===null?T=v:E.sibling=v,E=v);return gt&&ji(d,C),T}for(v=n(v);C<_.length;C++)U=h(v,d,C,_[C],y),U!==null&&(t&&U.alternate!==null&&v.delete(U.key===null?C:U.key),m=s(U,m,C),E===null?T=U:E.sibling=U,E=U);return t&&v.forEach(function(B){return e(d,B)}),gt&&ji(d,C),T}function S(d,m,_,y){if(_==null)throw Error(ie(151));for(var T=null,E=null,v=m,C=m=0,U=null,D=_.next();v!==null&&!D.done;C++,D=_.next()){v.index>C?(U=v,v=null):U=v.sibling;var B=f(d,v,D.value,y);if(B===null){v===null&&(v=U);break}t&&v&&B.alternate===null&&e(d,v),m=s(B,m,C),E===null?T=B:E.sibling=B,E=B,v=U}if(D.done)return a(d,v),gt&&ji(d,C),T;if(v===null){for(;!D.done;C++,D=_.next())D=p(d,D.value,y),D!==null&&(m=s(D,m,C),E===null?T=D:E.sibling=D,E=D);return gt&&ji(d,C),T}for(v=n(v);!D.done;C++,D=_.next())D=h(v,d,C,D.value,y),D!==null&&(t&&D.alternate!==null&&v.delete(D.key===null?C:D.key),m=s(D,m,C),E===null?T=D:E.sibling=D,E=D);return t&&v.forEach(function(G){return e(d,G)}),gt&&ji(d,C),T}function x(d,m,_,y){if(typeof _=="object"&&_!==null&&_.type===wo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Wd:e:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===wo){if(m.tag===7){a(d,m.sibling),y=i(m,_.props.children),y.return=d,d=y;break e}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ds&&Nr(T)===m.type){a(d,m.sibling),y=i(m,_.props),hu(y,_),y.return=d,d=y;break e}a(d,m);break}else e(d,m);m=m.sibling}_.type===wo?(y=Or(_.props.children,d.mode,y,_.key),y.return=d,d=y):(y=pf(_.type,_.key,_.props,null,d.mode,y),hu(y,_),y.return=d,d=y)}return r(d);case vu:e:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){a(d,m.sibling),y=i(m,_.children||[]),y.return=d,d=y;break e}else{a(d,m);break}else e(d,m);m=m.sibling}y=og(_,d.mode,y),y.return=d,d=y}return r(d);case Ds:return _=Nr(_),x(d,m,_,y)}if(Su(_))return g(d,m,_,y);if(du(_)){if(T=du(_),typeof T!="function")throw Error(ie(150));return _=T.call(_),S(d,m,_,y)}if(typeof _.then=="function")return x(d,m,ef(_),y);if(_.$$typeof===es)return x(d,m,$d(d,_),y);tf(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,m!==null&&m.tag===6?(a(d,m.sibling),y=i(m,_),y.return=d,d=y):(a(d,m),y=rg(_,d.mode,y),y.return=d,d=y),r(d)):a(d,m)}return function(d,m,_,y){try{Gu=0;var T=x(d,m,_,y);return Xo=null,T}catch(v){if(v===ul||v===rh)throw v;var E=wn(29,v,null,d.mode);return E.lanes=y,E.return=d,E}}}var Vr=X_(!0),Y_=X_(!1),Ps=!1;function V0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ws(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Xs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Ct&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Rf(t),F_(t,null,a),e}return sh(t,n,e,a),Rf(t)}function Au(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,d_(t,a)}}function ug(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Qg=!1;function Eu(){if(Qg){var t=Wo;if(t!==null)throw t}}function Iu(t,e,a,n){Qg=!1;var i=t.updateQueue;Ps=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==r&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,c=u=l=null,o=s;do{var f=o.lane&-536870913,h=f!==o.lane;if(h?(pt&f)===f:(n&f)===f){f!==0&&f===jo&&(Qg=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var g=t,S=o;f=e;var x=a;switch(S.tag){case 1:if(g=S.payload,typeof g=="function"){p=g.call(x,p,f);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,f=typeof g=="function"?g.call(x,p,f):g,f==null)break e;p=Xt({},p,f);break e;case 2:Ps=!0}}f=o.callback,f!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[f]:h.push(f))}else h={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=p):c=c.next=h,r|=f;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);c===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=c,s===null&&(i.shared.lanes=0),tr|=r,t.lanes=r,t.memoizedState=p}}function Z_(t,e){if(typeof t!="function")throw Error(ie(191,t));t.call(e)}function K_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Z_(a[t],e)}var $o=Di(null),Uf=Di(0);function iy(t,e){t=cs,Ht(Uf,t),Ht($o,e),cs=t|e.baseLanes}function jg(){Ht(Uf,cs),Ht($o,$o.current)}function q0(){cs=Uf.current,Ba($o),Ba(Uf)}var On=Di(null),ii=null;function Us(t){var e=t.alternate;Ht(ca,ca.current&1),Ht(On,t),ii===null&&(e===null||$o.current!==null||e.memoizedState!==null)&&(ii=t)}function $g(t){Ht(ca,ca.current),Ht(On,t),ii===null&&(ii=t)}function J_(t){t.tag===22?(Ht(ca,ca.current),Ht(On,t),ii===null&&(ii=t)):Bs(t)}function Bs(){Ht(ca,ca.current),Ht(On,On.current)}function In(t){Ba(On),ii===t&&(ii=null),Ba(ca)}var ca=Di(0);function Bf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||v0(a)||S0(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var os=0,at=null,Dt=null,xa=null,Of=!1,Yo=!1,qr=!1,Ff=0,Vu=0,Zo=null,HA=0;function sa(){throw Error(ie(321))}function W0(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Bn(t[a],e[a]))return!1;return!0}function X0(t,e,a,n,i,s){return os=s,at=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Je.H=t===null||t.memoizedState===null?AM:nx,qr=!1,s=a(n,i),qr=!1,Yo&&(s=j_(e,a,n,i)),Q_(t),s}function Q_(t){Je.H=qu;var e=Dt!==null&&Dt.next!==null;if(os=0,xa=Dt=at=null,Of=!1,Vu=0,Zo=null,e)throw Error(ie(300));t===null||ya||(t=t.dependencies,t!==null&&Pf(t)&&(ya=!0))}function j_(t,e,a,n){at=t;var i=0;do{if(Yo&&(Zo=null),Vu=0,Yo=!1,25<=i)throw Error(ie(301));if(i+=1,xa=Dt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Je.H=EM,s=e(a,n)}while(Yo);return s}function GA(){var t=Je.H,e=t.useState()[0];return e=typeof e.then=="function"?nc(e):e,t=t.useState()[0],(Dt!==null?Dt.memoizedState:null)!==t&&(at.flags|=1024),e}function Y0(){var t=Ff!==0;return Ff=0,t}function Z0(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function K0(t){if(Of){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Of=!1}os=0,xa=Dt=at=null,Yo=!1,Vu=Ff=0,Zo=null}function rn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xa===null?at.memoizedState=xa=t:xa=xa.next=t,xa}function da(){if(Dt===null){var t=at.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var e=xa===null?at.memoizedState:xa.next;if(e!==null)xa=e,Dt=t;else{if(t===null)throw at.alternate===null?Error(ie(467)):Error(ie(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},xa===null?at.memoizedState=xa=t:xa=xa.next=t}return xa}function oh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nc(t){var e=Vu;return Vu+=1,Zo===null&&(Zo=[]),t=W_(Zo,t,e),e=at,(xa===null?e.memoizedState:xa.next)===null&&(e=e.alternate,Je.H=e===null||e.memoizedState===null?AM:nx),t}function lh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return nc(t);if(t.$$typeof===es)return qa(t)}throw Error(ie(438,String(t)))}function J0(t){var e=null,a=at.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=at.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=oh(),at.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=AT;return e.index++,a}function ls(t,e){return typeof e=="function"?e(t):e}function gf(t){var e=da();return Q0(e,Dt,t)}function Q0(t,e,a){var n=t.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(pt&p)===p:(os&p)===p){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===jo&&(c=!0);else if((os&f)===f){u=u.next,f===jo&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,at.lanes|=f,tr|=f;p=u.action,qr&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,at.lanes|=p,tr|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Bn(s,t.memoizedState)&&(ya=!0,c&&(a=Wo,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function cg(t){var e=da(),a=e.queue;if(a===null)throw Error(ie(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Bn(s,e.memoizedState)||(ya=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function $_(t,e,a){var n=at,i=da(),s=gt;if(s){if(a===void 0)throw Error(ie(407));a=a()}else a=e();var r=!Bn((Dt||i).memoizedState,a);if(r&&(i.memoizedState=a,ya=!0),i=i.queue,j0(aM.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||xa!==null&&xa.memoizedState.tag&1){if(n.flags|=2048,el(9,{destroy:void 0},tM.bind(null,n,i,a,e),null),Ut===null)throw Error(ie(349));s||(os&127)!==0||eM(n,e,a)}return a}function eM(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=at.updateQueue,e===null?(e=oh(),at.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function tM(t,e,a,n){e.value=a,e.getSnapshot=n,nM(e)&&iM(t)}function aM(t,e,a){return a(function(){nM(e)&&iM(t)})}function nM(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Bn(t,a)}catch{return!0}}function iM(t){var e=Kr(t,2);e!==null&&xn(e,t,2)}function e0(t){var e=rn();if(typeof t=="function"){var a=t;if(t=a(),qr){Fs(!0);try{a()}finally{Fs(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:t},e}function sM(t,e,a,n){return t.baseState=a,Q0(t,Dt,typeof n=="function"?n:ls)}function VA(t,e,a,n,i){if(ch(t))throw Error(ie(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Je.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,rM(e,s)):(s.next=a.next,e.pending=a.next=s)}}function rM(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Je.T,r={};Je.T=r;try{var o=a(i,n),l=Je.S;l!==null&&l(r,o),sy(t,e,o)}catch(u){t0(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Je.T=s}}else try{s=a(i,n),sy(t,e,s)}catch(u){t0(t,e,u)}}function sy(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){ry(t,e,n)},function(n){return t0(t,e,n)}):ry(t,e,a)}function ry(t,e,a){e.status="fulfilled",e.value=a,oM(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,rM(t,a)))}function t0(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,oM(e),e=e.next;while(e!==n)}t.action=null}function oM(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function lM(t,e){return e}function oy(t,e){if(gt){var a=Ut.formState;if(a!==null){e:{var n=at;if(gt){if(Wt){t:{for(var i=Wt,s=ni;i.nodeType!==8;){if(!s){i=null;break t}if(i=si(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Wt=si(i.nextSibling),n=i.data==="F!";break e}}$s(n)}n=!1}n&&(e=a[0])}}return a=rn(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lM,lastRenderedState:e},a.queue=n,a=LM.bind(null,at,n),n.dispatch=a,n=e0(!1),s=ax.bind(null,at,!1,n.queue),n=rn(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=VA.bind(null,at,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function ly(t){var e=da();return uM(e,Dt,t)}function uM(t,e,a){if(e=Q0(t,e,lM)[0],t=gf(ls)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=nc(e)}catch(r){throw r===ul?rh:r}else n=e;e=da();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(at.flags|=2048,el(9,{destroy:void 0},qA.bind(null,i,a),null)),[n,s,t]}function qA(t,e){t.action=e}function uy(t){var e=da(),a=Dt;if(a!==null)return uM(e,a,t);da(),e=e.memoizedState,a=da();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function el(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=at.updateQueue,e===null&&(e=oh(),at.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function cM(){return da().memoizedState}function xf(t,e,a,n){var i=rn();at.flags|=t,i.memoizedState=el(1|e,{destroy:void 0},a,n===void 0?null:n)}function uh(t,e,a,n){var i=da();n=n===void 0?null:n;var s=i.memoizedState.inst;Dt!==null&&n!==null&&W0(n,Dt.memoizedState.deps)?i.memoizedState=el(e,s,a,n):(at.flags|=t,i.memoizedState=el(1|e,s,a,n))}function cy(t,e){xf(8390656,8,t,e)}function j0(t,e){uh(2048,8,t,e)}function WA(t){at.flags|=4;var e=at.updateQueue;if(e===null)e=oh(),at.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function dM(t){var e=da().memoizedState;return WA({ref:e,nextImpl:t}),function(){if((Ct&2)!==0)throw Error(ie(440));return e.impl.apply(void 0,arguments)}}function fM(t,e){return uh(4,2,t,e)}function hM(t,e){return uh(4,4,t,e)}function pM(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function mM(t,e,a){a=a!=null?a.concat([t]):null,uh(4,4,pM.bind(null,e,t),a)}function $0(){}function gM(t,e){var a=da();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&W0(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function xM(t,e){var a=da();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&W0(e,n[1]))return n[0];if(n=t(),qr){Fs(!0);try{t()}finally{Fs(!1)}}return a.memoizedState=[n,e],n}function ex(t,e,a){return a===void 0||(os&1073741824)!==0&&(pt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=sb(),at.lanes|=t,tr|=t,a)}function vM(t,e,a,n){return Bn(a,e)?a:$o.current!==null?(t=ex(t,a,n),Bn(t,e)||(ya=!0),t):(os&42)===0||(os&1073741824)!==0&&(pt&261930)===0?(ya=!0,t.memoizedState=a):(t=sb(),at.lanes|=t,tr|=t,e)}function SM(t,e,a,n,i){var s=Tt.p;Tt.p=s!==0&&8>s?s:8;var r=Je.T,o={};Je.T=o,ax(t,!1,e,a);try{var l=i(),u=Je.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=zA(l,n);wu(t,e,c,Un(t))}else wu(t,e,n,Un(t))}catch(p){wu(t,e,{then:function(){},status:"rejected",reason:p},Un())}finally{Tt.p=s,r!==null&&o.types!==null&&(r.types=o.types),Je.T=r}}function XA(){}function a0(t,e,a,n){if(t.tag!==5)throw Error(ie(476));var i=yM(t).queue;SM(t,i,e,Br,a===null?XA:function(){return _M(t),a(n)})}function yM(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Br,baseState:Br,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:Br},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ls,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function _M(t){var e=yM(t);e.next===null&&(e=t.alternate.memoizedState),wu(t,e.next.queue,{},Un())}function tx(){return qa(Yu)}function MM(){return da().memoizedState}function bM(){return da().memoizedState}function YA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Un();t=Ws(a);var n=Xs(e,t,a);n!==null&&(xn(n,e,a),Au(n,e,a)),e={cache:z0()},t.payload=e;return}e=e.return}}function ZA(t,e,a){var n=Un();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ch(t)?CM(e,a):(a=B0(t,e,a,n),a!==null&&(xn(a,t,n),TM(a,e,n)))}function LM(t,e,a){var n=Un();wu(t,e,a,n)}function wu(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ch(t))CM(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Bn(o,r))return sh(t,e,i,0),Ut===null&&ih(),!1}catch{}if(a=B0(t,e,i,n),a!==null)return xn(a,t,n),TM(a,e,n),!0}return!1}function ax(t,e,a,n){if(n={lane:2,revertLane:dx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ch(t)){if(e)throw Error(ie(479))}else e=B0(t,a,n,2),e!==null&&xn(e,t,2)}function ch(t){var e=t.alternate;return t===at||e!==null&&e===at}function CM(t,e){Yo=Of=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function TM(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,d_(t,a)}}var qu={readContext:qa,use:lh,useCallback:sa,useContext:sa,useEffect:sa,useImperativeHandle:sa,useLayoutEffect:sa,useInsertionEffect:sa,useMemo:sa,useReducer:sa,useRef:sa,useState:sa,useDebugValue:sa,useDeferredValue:sa,useTransition:sa,useSyncExternalStore:sa,useId:sa,useHostTransitionStatus:sa,useFormState:sa,useActionState:sa,useOptimistic:sa,useMemoCache:sa,useCacheRefresh:sa};qu.useEffectEvent=sa;var AM={readContext:qa,use:lh,useCallback:function(t,e){return rn().memoizedState=[t,e===void 0?null:e],t},useContext:qa,useEffect:cy,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,xf(4194308,4,pM.bind(null,e,t),a)},useLayoutEffect:function(t,e){return xf(4194308,4,t,e)},useInsertionEffect:function(t,e){xf(4,2,t,e)},useMemo:function(t,e){var a=rn();e=e===void 0?null:e;var n=t();if(qr){Fs(!0);try{t()}finally{Fs(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=rn();if(a!==void 0){var i=a(e);if(qr){Fs(!0);try{a(e)}finally{Fs(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=ZA.bind(null,at,t),[n.memoizedState,t]},useRef:function(t){var e=rn();return t={current:t},e.memoizedState=t},useState:function(t){t=e0(t);var e=t.queue,a=LM.bind(null,at,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:$0,useDeferredValue:function(t,e){var a=rn();return ex(a,t,e)},useTransition:function(){var t=e0(!1);return t=SM.bind(null,at,t.queue,!0,!1),rn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=at,i=rn();if(gt){if(a===void 0)throw Error(ie(407));a=a()}else{if(a=e(),Ut===null)throw Error(ie(349));(pt&127)!==0||eM(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,cy(aM.bind(null,n,s,t),[t]),n.flags|=2048,el(9,{destroy:void 0},tM.bind(null,n,s,a,e),null),a},useId:function(){var t=rn(),e=Ut.identifierPrefix;if(gt){var a=Ii,n=Ei;a=(n&~(1<<32-Nn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Ff++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=HA++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:tx,useFormState:oy,useActionState:oy,useOptimistic:function(t){var e=rn();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=ax.bind(null,at,!0,a),a.dispatch=e,[t,e]},useMemoCache:J0,useCacheRefresh:function(){return rn().memoizedState=YA.bind(null,at)},useEffectEvent:function(t){var e=rn(),a={impl:t};return e.memoizedState=a,function(){if((Ct&2)!==0)throw Error(ie(440));return a.impl.apply(void 0,arguments)}}},nx={readContext:qa,use:lh,useCallback:gM,useContext:qa,useEffect:j0,useImperativeHandle:mM,useInsertionEffect:fM,useLayoutEffect:hM,useMemo:xM,useReducer:gf,useRef:cM,useState:function(){return gf(ls)},useDebugValue:$0,useDeferredValue:function(t,e){var a=da();return vM(a,Dt.memoizedState,t,e)},useTransition:function(){var t=gf(ls)[0],e=da().memoizedState;return[typeof t=="boolean"?t:nc(t),e]},useSyncExternalStore:$_,useId:MM,useHostTransitionStatus:tx,useFormState:ly,useActionState:ly,useOptimistic:function(t,e){var a=da();return sM(a,Dt,t,e)},useMemoCache:J0,useCacheRefresh:bM};nx.useEffectEvent=dM;var EM={readContext:qa,use:lh,useCallback:gM,useContext:qa,useEffect:j0,useImperativeHandle:mM,useInsertionEffect:fM,useLayoutEffect:hM,useMemo:xM,useReducer:cg,useRef:cM,useState:function(){return cg(ls)},useDebugValue:$0,useDeferredValue:function(t,e){var a=da();return Dt===null?ex(a,t,e):vM(a,Dt.memoizedState,t,e)},useTransition:function(){var t=cg(ls)[0],e=da().memoizedState;return[typeof t=="boolean"?t:nc(t),e]},useSyncExternalStore:$_,useId:MM,useHostTransitionStatus:tx,useFormState:uy,useActionState:uy,useOptimistic:function(t,e){var a=da();return Dt!==null?sM(a,Dt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:J0,useCacheRefresh:bM};EM.useEffectEvent=dM;function dg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Xt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var n0={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Un(),i=Ws(n);i.payload=e,a!=null&&(i.callback=a),e=Xs(t,i,n),e!==null&&(xn(e,t,n),Au(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Un(),i=Ws(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Xs(t,i,n),e!==null&&(xn(e,t,n),Au(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Un(),n=Ws(a);n.tag=2,e!=null&&(n.callback=e),e=Xs(t,n,a),e!==null&&(xn(e,t,a),Au(e,t,a))}};function dy(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!ku(a,n)||!ku(i,s):!0}function fy(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&n0.enqueueReplaceState(e,e.state,null)}function Wr(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Xt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function IM(t){wf(t)}function wM(t){console.error(t)}function RM(t){wf(t)}function kf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function hy(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function i0(t,e,a){return a=Ws(a),a.tag=3,a.payload={element:null},a.callback=function(){kf(t,e)},a}function DM(t){return t=Ws(t),t.tag=3,t}function PM(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){hy(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){hy(e,a,n),typeof i!="function"&&(Ys===null?Ys=new Set([this]):Ys.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function KA(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&ll(e,a,i,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:return ii===null?qf():a.alternate===null&&ra===0&&(ra=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Nf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Mg(t,n,i)),!1;case 22:return a.flags|=65536,n===Nf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Mg(t,n,i)),!1}throw Error(ie(435,a.tag))}return Mg(t,n,i),qf(),!1}if(gt)return e=On.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Wg&&(t=Error(ie(422),{cause:n}),Hu(ai(t,a)))):(n!==Wg&&(e=Error(ie(423),{cause:n}),Hu(ai(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=ai(n,a),i=i0(t.stateNode,n,i),ug(t,i),ra!==4&&(ra=2)),!1;var s=Error(ie(520),{cause:n});if(s=ai(s,a),Pu===null?Pu=[s]:Pu.push(s),ra!==4&&(ra=2),e===null)return!0;n=ai(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=i0(a.stateNode,n,t),ug(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ys===null||!Ys.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=DM(i),PM(i,t,a,n),ug(a,i),!1}a=a.return}while(a!==null);return!1}var ix=Error(ie(461)),ya=!1;function Ha(t,e,a,n){e.child=t===null?Y_(e,null,a,n):Vr(e,t.child,a,n)}function py(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Gr(e),n=X0(t,e,a,r,s,i),o=Y0(),t!==null&&!ya?(Z0(t,e,i),us(t,e,i)):(gt&&o&&F0(e),e.flags|=1,Ha(t,e,n,i),e.child)}function my(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!O0(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,NM(t,e,s,n,i)):(t=pf(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!sx(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:ku,a(r,n)&&t.ref===e.ref)return us(t,e,i)}return e.flags|=1,t=ns(s,n),t.ref=e.ref,t.return=e,e.child=t}function NM(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(ku(s,n)&&t.ref===e.ref)if(ya=!1,e.pendingProps=n=s,sx(t,i))(t.flags&131072)!==0&&(ya=!0);else return e.lanes=t.lanes,us(t,e,i)}return s0(t,e,a,n,i)}function UM(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return gy(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&mf(e,s!==null?s.cachePool:null),s!==null?iy(e,s):jg(),J_(e);else return n=e.lanes=536870912,gy(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(mf(e,s.cachePool),iy(e,s),Bs(e),e.memoizedState=null):(t!==null&&mf(e,null),jg(),Bs(e));return Ha(t,e,i,a),e.child}function _u(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function gy(t,e,a,n,i){var s=H0();return s=s===null?null:{parent:Sa._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&mf(e,null),jg(),J_(e),t!==null&&ll(t,e,n,!0),e.childLanes=i,null}function vf(t,e){return e=zf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function xy(t,e,a){return Vr(e,t.child,null,a),t=vf(e,e.pendingProps),t.flags|=2,In(e),e.memoizedState=null,t}function JA(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(gt){if(n.mode==="hidden")return t=vf(e,n),e.lanes=536870912,_u(null,t);if($g(e),(t=Wt)?(t=Ab(t,ni),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:js!==null?{id:Ei,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=z_(t),a.return=e,e.child=a,Va=e,Wt=null)):t=null,t===null)throw $s(e);return e.lanes=536870912,null}return vf(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if($g(e),i)if(e.flags&256)e.flags&=-257,e=xy(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ie(558));else if(ya||ll(t,e,a,!1),i=(a&t.childLanes)!==0,ya||i){if(n=Ut,n!==null&&(r=f_(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,Kr(t,r),xn(n,t,r),ix;qf(),e=xy(t,e,a)}else t=s.treeContext,Wt=si(r.nextSibling),Va=e,gt=!0,qs=null,ni=!1,t!==null&&G_(e,t),e=vf(e,n),e.flags|=4096;return e}return t=ns(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Sf(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(ie(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function s0(t,e,a,n,i){return Gr(e),a=X0(t,e,a,n,void 0,i),n=Y0(),t!==null&&!ya?(Z0(t,e,i),us(t,e,i)):(gt&&n&&F0(e),e.flags|=1,Ha(t,e,a,i),e.child)}function vy(t,e,a,n,i,s){return Gr(e),e.updateQueue=null,a=j_(e,n,a,i),Q_(t),n=Y0(),t!==null&&!ya?(Z0(t,e,s),us(t,e,s)):(gt&&n&&F0(e),e.flags|=1,Ha(t,e,a,s),e.child)}function Sy(t,e,a,n,i){if(Gr(e),e.stateNode===null){var s=Fo,r=a.contextType;typeof r=="object"&&r!==null&&(s=qa(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=n0,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},V0(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?qa(r):Fo,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(dg(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&n0.enqueueReplaceState(s,s.state,null),Iu(e,n,s,i),Eu(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Wr(a,o);s.props=l;var u=s.context,c=a.contextType;r=Fo,typeof c=="object"&&c!==null&&(r=qa(c));var p=a.getDerivedStateFromProps;c=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&fy(e,s,n,r),Ps=!1;var f=e.memoizedState;s.state=f,Iu(e,n,s,i),Eu(),u=e.memoizedState,o||f!==u||Ps?(typeof p=="function"&&(dg(e,a,p,n),u=e.memoizedState),(l=Ps||dy(e,a,l,n,f,u,r))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,Jg(t,e),r=e.memoizedProps,c=Wr(a,r),s.props=c,p=e.pendingProps,f=s.context,u=a.contextType,l=Fo,typeof u=="object"&&u!==null&&(l=qa(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==l)&&fy(e,s,n,l),Ps=!1,f=e.memoizedState,s.state=f,Iu(e,n,s,i),Eu();var h=e.memoizedState;r!==p||f!==h||Ps||t!==null&&t.dependencies!==null&&Pf(t.dependencies)?(typeof o=="function"&&(dg(e,a,o,n),h=e.memoizedState),(c=Ps||dy(e,a,c,n,f,h,l)||t!==null&&t.dependencies!==null&&Pf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=c):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Sf(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Vr(e,t.child,null,i),e.child=Vr(e,null,a,i)):Ha(t,e,a,i),e.memoizedState=s.state,t=e.child):t=us(t,e,i),t}function yy(t,e,a,n){return Hr(),e.flags|=256,Ha(t,e,a,n),e.child}var fg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hg(t){return{baseLanes:t,cachePool:q_()}}function pg(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Rn),t}function BM(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(ca.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(gt){if(i?Us(e):Bs(e),(t=Wt)?(t=Ab(t,ni),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:js!==null?{id:Ei,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=z_(t),a.return=e,e.child=a,Va=e,Wt=null)):t=null,t===null)throw $s(e);return S0(t)?e.lanes=32:e.lanes=536870912,null}var o=n.children;return n=n.fallback,i?(Bs(e),i=e.mode,o=zf({mode:"hidden",children:o},i),n=Or(n,i,a,null),o.return=e,n.return=e,o.sibling=n,e.child=o,n=e.child,n.memoizedState=hg(a),n.childLanes=pg(t,r,a),e.memoizedState=fg,_u(null,n)):(Us(e),r0(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(Us(e),e.flags&=-257,e=mg(t,e,a)):e.memoizedState!==null?(Bs(e),e.child=t.child,e.flags|=128,e=null):(Bs(e),o=n.fallback,i=e.mode,n=zf({mode:"visible",children:n.children},i),o=Or(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,Vr(e,t.child,null,a),n=e.child,n.memoizedState=hg(a),n.childLanes=pg(t,r,a),e.memoizedState=fg,e=_u(null,n));else if(Us(e),S0(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,n=Error(ie(419)),n.stack="",n.digest=r,Hu({value:n,source:null,stack:null}),e=mg(t,e,a)}else if(ya||ll(t,e,a,!1),r=(a&t.childLanes)!==0,ya||r){if(r=Ut,r!==null&&(n=f_(r,a),n!==0&&n!==l.retryLane))throw l.retryLane=n,Kr(t,n),xn(r,t,n),ix;v0(o)||qf(),e=mg(t,e,a)}else v0(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,Wt=si(o.nextSibling),Va=e,gt=!0,qs=null,ni=!1,t!==null&&G_(e,t),e=r0(e,n.children),e.flags|=4096);return e}return i?(Bs(e),o=n.fallback,i=e.mode,l=t.child,u=l.sibling,n=ns(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=ns(u,o):(o=Or(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,_u(null,n),n=e.child,o=t.child.memoizedState,o===null?o=hg(a):(i=o.cachePool,i!==null?(l=Sa._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=q_(),o={baseLanes:o.baseLanes|a,cachePool:i}),n.memoizedState=o,n.childLanes=pg(t,r,a),e.memoizedState=fg,_u(t.child,n)):(Us(e),a=t.child,t=a.sibling,a=ns(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function r0(t,e){return e=zf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function zf(t,e){return t=wn(22,t,null,e),t.lanes=0,t}function mg(t,e,a){return Vr(e,t.child,null,a),t=r0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function _y(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Yg(t.return,e,a)}function gg(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function OM(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=ca.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Ht(ca,r),Ha(t,e,n,a),n=gt?zu:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_y(t,a,e);else if(t.tag===19)_y(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(a=e.child,i=null;a!==null;)t=a.alternate,t!==null&&Bf(t)===null&&(i=a),a=a.sibling;a=i,a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),gg(e,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Bf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}gg(e,!0,a,null,s,n);break;case"together":gg(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function us(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),tr|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(ll(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,a=ns(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=ns(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function sx(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Pf(t)))}function QA(t,e,a){switch(e.tag){case 3:Tf(e,e.stateNode.containerInfo),Ns(e,Sa,t.memoizedState.cache),Hr();break;case 27:case 5:Ng(e);break;case 4:Tf(e,e.stateNode.containerInfo);break;case 10:Ns(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,$g(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Us(e),e.flags|=128,null):(a&e.child.childLanes)!==0?BM(t,e,a):(Us(e),t=us(t,e,a),t!==null?t.sibling:null);Us(e);break;case 19:var i=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(ll(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return OM(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ht(ca,ca.current),n)break;return null;case 22:return e.lanes=0,UM(t,e,a,e.pendingProps);case 24:Ns(e,Sa,t.memoizedState.cache)}return us(t,e,a)}function FM(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)ya=!0;else{if(!sx(t,a)&&(e.flags&128)===0)return ya=!1,QA(t,e,a);ya=(t.flags&131072)!==0}else ya=!1,gt&&(e.flags&1048576)!==0&&H_(e,zu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Nr(e.elementType),e.type=t,typeof t=="function")O0(t)?(n=Wr(t,n),e.tag=1,e=Sy(null,e,t,n,a)):(e.tag=0,e=s0(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===b0){e.tag=11,e=py(null,e,t,n,a);break e}else if(i===L0){e.tag=14,e=my(null,e,t,n,a);break e}}throw e=Dg(t)||t,Error(ie(306,e,""))}}return e;case 0:return s0(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Wr(n,e.pendingProps),Sy(t,e,n,i,a);case 3:e:{if(Tf(e,e.stateNode.containerInfo),t===null)throw Error(ie(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,Jg(t,e),Iu(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Ns(e,Sa,n),n!==s.cache&&Zg(e,[Sa],a,!0),Eu(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=yy(t,e,n,a);break e}else if(n!==i){i=ai(Error(ie(424)),e),Hu(i),e=yy(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Wt=si(t.firstChild),Va=e,gt=!0,qs=null,ni=!0,a=Y_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Hr(),n===i){e=us(t,e,a);break e}Ha(t,e,n,a)}e=e.child}return e;case 26:return Sf(t,e),t===null?(a=Vy(e.type,null,e.pendingProps,null))?e.memoizedState=a:gt||(a=e.type,t=e.pendingProps,n=Zf(Vs.current).createElement(a),n[Ga]=e,n[vn]=t,Wa(n,a,t),Ua(n),e.stateNode=n):e.memoizedState=Vy(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Ng(e),t===null&&gt&&(n=e.stateNode=Eb(e.type,e.pendingProps,Vs.current),Va=e,ni=!0,i=Wt,nr(e.type)?(y0=i,Wt=si(n.firstChild)):Wt=i),Ha(t,e,e.pendingProps.children,a),Sf(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&gt&&((i=n=Wt)&&(n=CE(n,e.type,e.pendingProps,ni),n!==null?(e.stateNode=n,Va=e,Wt=si(n.firstChild),ni=!1,i=!0):i=!1),i||$s(e)),Ng(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,g0(i,s)?n=null:r!==null&&g0(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=X0(t,e,GA,null,null,a),Yu._currentValue=i),Sf(t,e),Ha(t,e,n,a),e.child;case 6:return t===null&&gt&&((t=a=Wt)&&(a=TE(a,e.pendingProps,ni),a!==null?(e.stateNode=a,Va=e,Wt=null,t=!0):t=!1),t||$s(e)),null;case 13:return BM(t,e,a);case 4:return Tf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Vr(e,null,n,a):Ha(t,e,n,a),e.child;case 11:return py(t,e,e.type,e.pendingProps,a);case 7:return Ha(t,e,e.pendingProps,a),e.child;case 8:return Ha(t,e,e.pendingProps.children,a),e.child;case 12:return Ha(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Ns(e,e.type,n.value),Ha(t,e,n.children,a),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,Gr(e),i=qa(i),n=n(i),e.flags|=1,Ha(t,e,n,a),e.child;case 14:return my(t,e,e.type,e.pendingProps,a);case 15:return NM(t,e,e.type,e.pendingProps,a);case 19:return OM(t,e,a);case 31:return JA(t,e,a);case 22:return UM(t,e,a,e.pendingProps);case 24:return Gr(e),n=qa(Sa),t===null?(i=H0(),i===null&&(i=Ut,s=z0(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},V0(e),Ns(e,Sa,i)):((t.lanes&a)!==0&&(Jg(t,e),Iu(e,null,null,a),Eu()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Ns(e,Sa,n)):(n=s.cache,Ns(e,Sa,n),n!==i.cache&&Zg(e,[Sa],a,!0))),Ha(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(ie(156,e.tag))}function Zi(t){t.flags|=4}function xg(t,e,a,n,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(lb())t.flags|=8192;else throw kr=Nf,G0}else t.flags&=-16777217}function My(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Rb(e))if(lb())t.flags|=8192;else throw kr=Nf,G0}function af(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?u_():536870912,t.lanes|=e,tl|=e)}function pu(t,e){if(!gt)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function jA(t,e,a){var n=e.pendingProps;switch(k0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(e),null;case 1:return qt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),is(Sa),Ko(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(To(e)?Zi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,lg())),qt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(Zi(e),s!==null?(qt(e),My(e,s)):(qt(e),xg(e,i,null,n,a))):s?s!==t.memoizedState?(Zi(e),qt(e),My(e,s)):(qt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Zi(e),qt(e),xg(e,i,t,n,a)),null;case 27:if(Af(e),a=Vs.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Zi(e);else{if(!n){if(e.stateNode===null)throw Error(ie(166));return qt(e),null}t=Ri.current,To(e)?QS(e,t):(t=Eb(i,n,a),e.stateNode=t,Zi(e))}return qt(e),null;case 5:if(Af(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Zi(e);else{if(!n){if(e.stateNode===null)throw Error(ie(166));return qt(e),null}if(s=Ri.current,To(e))QS(e,s);else{var r=Zf(Vs.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[Ga]=e,s[vn]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Wa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Zi(e)}}return qt(e),xg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Zi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(ie(166));if(t=Vs.current,To(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=Va,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[Ga]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Lb(t.nodeValue,a)),t||$s(e,!0)}else t=Zf(t).createTextNode(n),t[Ga]=e,e.stateNode=t}return qt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=To(e),a!==null){if(t===null){if(!n)throw Error(ie(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(557));t[Ga]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qt(e),t=!1}else a=lg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(In(e),e):(In(e),null);if((e.flags&128)!==0)throw Error(ie(558))}return qt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=To(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(ie(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(ie(317));i[Ga]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qt(e),i=!1}else i=lg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(In(e),e):(In(e),null)}return In(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),af(e,e.updateQueue),qt(e),null);case 4:return Ko(),t===null&&fx(e.stateNode.containerInfo),qt(e),null;case 10:return is(e.type),qt(e),null;case 19:if(Ba(ca),n=e.memoizedState,n===null)return qt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)pu(n,!1);else{if(ra!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Bf(t),s!==null){for(e.flags|=128,pu(n,!1),t=s.updateQueue,e.updateQueue=t,af(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)k_(a,t),a=a.sibling;return Ht(ca,ca.current&1|2),gt&&ji(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Dn()>Gf&&(e.flags|=128,i=!0,pu(n,!1),e.lanes=4194304)}else{if(!i)if(t=Bf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,af(e,t),pu(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!gt)return qt(e),null}else 2*Dn()-n.renderingStartTime>Gf&&a!==536870912&&(e.flags|=128,i=!0,pu(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Dn(),t.sibling=null,a=ca.current,Ht(ca,i?a&1|2:a&1),gt&&ji(e,n.treeForkCount),t):(qt(e),null);case 22:case 23:return In(e),q0(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(qt(e),e.subtreeFlags&6&&(e.flags|=8192)):qt(e),a=e.updateQueue,a!==null&&af(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Ba(Fr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),is(Sa),qt(e),null;case 25:return null;case 30:return null}throw Error(ie(156,e.tag))}function $A(t,e){switch(k0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return is(Sa),Ko(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Af(e),null;case 31:if(e.memoizedState!==null){if(In(e),e.alternate===null)throw Error(ie(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(In(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ba(ca),null;case 4:return Ko(),null;case 10:return is(e.type),null;case 22:case 23:return In(e),q0(),t!==null&&Ba(Fr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return is(Sa),null;case 25:return null;default:return null}}function kM(t,e){switch(k0(e),e.tag){case 3:is(Sa),Ko();break;case 26:case 27:case 5:Af(e);break;case 4:Ko();break;case 31:e.memoizedState!==null&&In(e);break;case 13:In(e);break;case 19:Ba(ca);break;case 10:is(e.type);break;case 22:case 23:In(e),q0(),t!==null&&Ba(Fr);break;case 24:is(Sa)}}function ic(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){wt(e,e.return,o)}}function er(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(c){wt(i,l,c)}}}n=n.next}while(n!==s)}}catch(c){wt(e,e.return,c)}}function zM(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{K_(e,a)}catch(n){wt(t,t.return,n)}}}function HM(t,e,a){a.props=Wr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){wt(t,e,n)}}function Ru(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(i){wt(t,e,i)}}function wi(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){wt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){wt(t,e,i)}else a.current=null}function GM(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){wt(t,t.return,i)}}function vg(t,e,a){try{var n=t.stateNode;SE(n,t.type,a,e),n[vn]=e}catch(i){wt(t,t.return,i)}}function VM(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&nr(t.type)||t.tag===4}function Sg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||VM(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&nr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function o0(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ts));else if(n!==4&&(n===27&&nr(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(o0(t,e,a),t=t.sibling;t!==null;)o0(t,e,a),t=t.sibling}function Hf(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&nr(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Hf(t,e,a),t=t.sibling;t!==null;)Hf(t,e,a),t=t.sibling}function qM(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Wa(e,n,a),e[Ga]=t,e[vn]=a}catch(s){wt(t,t.return,s)}}var $i=!1,va=!1,yg=!1,by=typeof WeakSet=="function"?WeakSet:Set,Na=null;function eE(t,e){if(t=t.containerInfo,p0=jf,t=R_(t),N0(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,o=-1,l=-1,u=0,c=0,p=t,f=null;t:for(;;){for(var h;p!==a||i!==0&&p.nodeType!==3||(o=r+i),p!==s||n!==0&&p.nodeType!==3||(l=r+n),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)f=p,p=h;for(;;){if(p===t)break t;if(f===a&&++u===i&&(o=r),f===s&&++c===n&&(l=r),(h=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=h}a=o===-1||l===-1?null:{start:o,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(m0={focusedElem:t,selectionRange:a},jf=!1,Na=e;Na!==null;)if(e=Na,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Na=t;else for(;Na!==null;){switch(e=Na,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)i=t[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,a=e,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var g=Wr(a.type,i);t=n.getSnapshotBeforeUpdate(g,s),n.__reactInternalSnapshotBeforeUpdate=t}catch(S){wt(a,a.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)x0(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":x0(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(ie(163))}if(t=e.sibling,t!==null){t.return=e.return,Na=t;break}Na=e.return}}function WM(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ji(t,a),n&4&&ic(5,a);break;case 1:if(Ji(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){wt(a,a.return,r)}else{var i=Wr(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){wt(a,a.return,r)}}n&64&&zM(a),n&512&&Ru(a,a.return);break;case 3:if(Ji(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{K_(t,e)}catch(r){wt(a,a.return,r)}}break;case 27:e===null&&n&4&&qM(a);case 26:case 5:Ji(t,a),e===null&&n&4&&GM(a),n&512&&Ru(a,a.return);break;case 12:Ji(t,a);break;case 31:Ji(t,a),n&4&&ZM(t,a);break;case 13:Ji(t,a),n&4&&KM(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=uE.bind(null,a),AE(t,a))));break;case 22:if(n=a.memoizedState!==null||$i,!n){e=e!==null&&e.memoizedState!==null||va,i=$i;var s=va;$i=n,(va=e)&&!s?Qi(t,a,(a.subtreeFlags&8772)!==0):Ji(t,a),$i=i,va=s}break;case 30:break;default:Ji(t,a)}}function XM(t){var e=t.alternate;e!==null&&(t.alternate=null,XM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&E0(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var jt=null,mn=!1;function Ki(t,e,a){for(a=a.child;a!==null;)YM(t,e,a),a=a.sibling}function YM(t,e,a){if(Pn&&typeof Pn.onCommitFiberUnmount=="function")try{Pn.onCommitFiberUnmount(Qu,a)}catch{}switch(a.tag){case 26:va||wi(a,e),Ki(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:va||wi(a,e);var n=jt,i=mn;nr(a.type)&&(jt=a.stateNode,mn=!1),Ki(t,e,a),Uu(a.stateNode),jt=n,mn=i;break;case 5:va||wi(a,e);case 6:if(n=jt,i=mn,jt=null,Ki(t,e,a),jt=n,mn=i,jt!==null)if(mn)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode)}catch(s){wt(a,e,s)}else try{jt.removeChild(a.stateNode)}catch(s){wt(a,e,s)}break;case 18:jt!==null&&(mn?(t=jt,Fy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),sl(t)):Fy(jt,a.stateNode));break;case 4:n=jt,i=mn,jt=a.stateNode.containerInfo,mn=!0,Ki(t,e,a),jt=n,mn=i;break;case 0:case 11:case 14:case 15:er(2,a,e),va||er(4,a,e),Ki(t,e,a);break;case 1:va||(wi(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&HM(a,e,n)),Ki(t,e,a);break;case 21:Ki(t,e,a);break;case 22:va=(n=va)||a.memoizedState!==null,Ki(t,e,a),va=n;break;default:Ki(t,e,a)}}function ZM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{sl(t)}catch(a){wt(e,e.return,a)}}}function KM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{sl(t)}catch(a){wt(e,e.return,a)}}function tE(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new by),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new by),e;default:throw Error(ie(435,t.tag))}}function nf(t,e){var a=tE(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=cE.bind(null,t,n);n.then(i,i)}})}function hn(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(nr(o.type)){jt=o.stateNode,mn=!1;break e}break;case 5:jt=o.stateNode,mn=!1;break e;case 3:case 4:jt=o.stateNode.containerInfo,mn=!0;break e}o=o.return}if(jt===null)throw Error(ie(160));YM(s,r,i),jt=null,mn=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)JM(e,t),e=e.sibling}var xi=null;function JM(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:hn(e,t),pn(t),n&4&&(er(3,t,t.return),ic(3,t),er(5,t,t.return));break;case 1:hn(e,t),pn(t),n&512&&(va||a===null||wi(a,a.return)),n&64&&$i&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=xi;if(hn(e,t),pn(t),n&512&&(va||a===null||wi(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[ec]||s[Ga]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),Wa(s,n,a),s[Ga]=t,Ua(s),n=s;break e;case"link":var r=Wy("link","href",i).get(n+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break t}}s=i.createElement(n),Wa(s,n,a),i.head.appendChild(s);break;case"meta":if(r=Wy("meta","content",i).get(n+(a.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break t}}s=i.createElement(n),Wa(s,n,a),i.head.appendChild(s);break;default:throw Error(ie(468,n))}s[Ga]=t,Ua(s),n=s}t.stateNode=n}else Xy(i,t.type,t.stateNode);else t.stateNode=qy(i,n,t.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?Xy(i,t.type,t.stateNode):qy(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&vg(t,t.memoizedProps,a.memoizedProps)}break;case 27:hn(e,t),pn(t),n&512&&(va||a===null||wi(a,a.return)),a!==null&&n&4&&vg(t,t.memoizedProps,a.memoizedProps);break;case 5:if(hn(e,t),pn(t),n&512&&(va||a===null||wi(a,a.return)),t.flags&32){i=t.stateNode;try{Qo(i,"")}catch(g){wt(t,t.return,g)}}n&4&&t.stateNode!=null&&(i=t.memoizedProps,vg(t,i,a!==null?a.memoizedProps:i)),n&1024&&(yg=!0);break;case 6:if(hn(e,t),pn(t),n&4){if(t.stateNode===null)throw Error(ie(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(g){wt(t,t.return,g)}}break;case 3:if(Mf=null,i=xi,xi=Kf(e.containerInfo),hn(e,t),xi=i,pn(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{sl(e.containerInfo)}catch(g){wt(t,t.return,g)}yg&&(yg=!1,QM(t));break;case 4:n=xi,xi=Kf(t.stateNode.containerInfo),hn(e,t),pn(t),xi=n;break;case 12:hn(e,t),pn(t);break;case 31:hn(e,t),pn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nf(t,n)));break;case 13:hn(e,t),pn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(dh=Dn()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nf(t,n)));break;case 22:i=t.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=$i,c=va;if($i=u||i,va=c||l,hn(e,t),va=c,$i=u,pn(t),n&8192)e:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(a===null||l||$i||va||Ur(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){l=a=e;try{if(s=l.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,f=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(g){wt(l,l.return,g)}}}else if(e.tag===6){if(a===null){l=e;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(g){wt(l,l.return,g)}}}else if(e.tag===18){if(a===null){l=e;try{var h=l.stateNode;i?ky(h,!0):ky(l.stateNode,!1)}catch(g){wt(l,l.return,g)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,nf(t,a))));break;case 19:hn(e,t),pn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nf(t,n)));break;case 30:break;case 21:break;default:hn(e,t),pn(t)}}function pn(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(VM(n)){a=n;break}n=n.return}if(a==null)throw Error(ie(160));switch(a.tag){case 27:var i=a.stateNode,s=Sg(t);Hf(t,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(Qo(r,""),a.flags&=-33);var o=Sg(t);Hf(t,o,r);break;case 3:case 4:var l=a.stateNode.containerInfo,u=Sg(t);o0(t,u,l);break;default:throw Error(ie(161))}}catch(c){wt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function QM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;QM(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ji(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)WM(t,e.alternate,e),e=e.sibling}function Ur(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:er(4,e,e.return),Ur(e);break;case 1:wi(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&HM(e,e.return,a),Ur(e);break;case 27:Uu(e.stateNode);case 26:case 5:wi(e,e.return),Ur(e);break;case 22:e.memoizedState===null&&Ur(e);break;case 30:Ur(e);break;default:Ur(e)}t=t.sibling}}function Qi(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Qi(i,s,a),ic(4,s);break;case 1:if(Qi(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){wt(n,n.return,u)}if(n=s,i=n.updateQueue,i!==null){var o=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Z_(l[i],o)}catch(u){wt(n,n.return,u)}}a&&r&64&&zM(s),Ru(s,s.return);break;case 27:qM(s);case 26:case 5:Qi(i,s,a),a&&n===null&&r&4&&GM(s),Ru(s,s.return);break;case 12:Qi(i,s,a);break;case 31:Qi(i,s,a),a&&r&4&&ZM(i,s);break;case 13:Qi(i,s,a),a&&r&4&&KM(i,s);break;case 22:s.memoizedState===null&&Qi(i,s,a),Ru(s,s.return);break;case 30:break;default:Qi(i,s,a)}e=e.sibling}}function rx(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ac(a))}function ox(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ac(t))}function gi(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jM(t,e,a,n),e=e.sibling}function jM(t,e,a,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:gi(t,e,a,n),i&2048&&ic(9,e);break;case 1:gi(t,e,a,n);break;case 3:gi(t,e,a,n),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ac(t)));break;case 12:if(i&2048){gi(t,e,a,n),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){wt(e,e.return,l)}}else gi(t,e,a,n);break;case 31:gi(t,e,a,n);break;case 13:gi(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?gi(t,e,a,n):Du(t,e):s._visibility&2?gi(t,e,a,n):(s._visibility|=2,Eo(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&rx(r,e);break;case 24:gi(t,e,a,n),i&2048&&ox(e.alternate,e);break;default:gi(t,e,a,n)}}function Eo(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Eo(s,r,o,l,i),ic(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?Eo(s,r,o,l,i):Du(s,r):(c._visibility|=2,Eo(s,r,o,l,i)),i&&u&2048&&rx(r.alternate,r);break;case 24:Eo(s,r,o,l,i),i&&u&2048&&ox(r.alternate,r);break;default:Eo(s,r,o,l,i)}e=e.sibling}}function Du(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Du(a,n),i&2048&&rx(n.alternate,n);break;case 24:Du(a,n),i&2048&&ox(n.alternate,n);break;default:Du(a,n)}e=e.sibling}}var Mu=8192;function Ao(t,e,a){if(t.subtreeFlags&Mu)for(t=t.child;t!==null;)$M(t,e,a),t=t.sibling}function $M(t,e,a){switch(t.tag){case 26:Ao(t,e,a),t.flags&Mu&&t.memoizedState!==null&&kE(a,xi,t.memoizedState,t.memoizedProps);break;case 5:Ao(t,e,a);break;case 3:case 4:var n=xi;xi=Kf(t.stateNode.containerInfo),Ao(t,e,a),xi=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Mu,Mu=16777216,Ao(t,e,a),Mu=n):Ao(t,e,a));break;default:Ao(t,e,a)}}function eb(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function mu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Na=n,ab(n,t)}eb(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tb(t),t=t.sibling}function tb(t){switch(t.tag){case 0:case 11:case 15:mu(t),t.flags&2048&&er(9,t,t.return);break;case 3:mu(t);break;case 12:mu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,yf(t)):mu(t);break;default:mu(t)}}function yf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Na=n,ab(n,t)}eb(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:er(8,e,e.return),yf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,yf(e));break;default:yf(e)}t=t.sibling}}function ab(t,e){for(;Na!==null;){var a=Na;switch(a.tag){case 0:case 11:case 15:er(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ac(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Na=n;else e:for(a=t;Na!==null;){n=Na;var i=n.sibling,s=n.return;if(XM(n),n===a){Na=null;break e}if(i!==null){i.return=s,Na=i;break e}Na=s}}}var aE={getCacheForType:function(t){var e=qa(Sa),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return qa(Sa).controller.signal}},nE=typeof WeakMap=="function"?WeakMap:Map,Ct=0,Ut=null,ht=null,pt=0,It=0,En=null,zs=!1,cl=!1,lx=!1,cs=0,ra=0,tr=0,zr=0,ux=0,Rn=0,tl=0,Pu=null,gn=null,l0=!1,dh=0,nb=0,Gf=1/0,Vf=null,Ys=null,Ta=0,Zs=null,al=null,ss=0,u0=0,c0=null,ib=null,Nu=0,d0=null;function Un(){return(Ct&2)!==0&&pt!==0?pt&-pt:Je.T!==null?dx():h_()}function sb(){if(Rn===0)if((pt&536870912)===0||gt){var t=Yd;Yd<<=1,(Yd&3932160)===0&&(Yd=262144),Rn=t}else Rn=536870912;return t=On.current,t!==null&&(t.flags|=32),Rn}function xn(t,e,a){(t===Ut&&(It===2||It===9)||t.cancelPendingCommit!==null)&&(nl(t,0),Hs(t,pt,Rn,!1)),$u(t,a),((Ct&2)===0||t!==Ut)&&(t===Ut&&((Ct&2)===0&&(zr|=a),ra===4&&Hs(t,pt,Rn,!1)),Pi(t))}function rb(t,e,a){if((Ct&6)!==0)throw Error(ie(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||ju(t,e),i=n?rE(t,e):_g(t,e,!0),s=n;do{if(i===0){cl&&!n&&Hs(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!iE(a)){i=_g(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Pu;var l=o.current.memoizedState.isDehydrated;if(l&&(nl(o,r).flags|=256),r=_g(o,r,!1),r!==2){if(lx&&!l){o.errorRecoveryDisabledLanes|=s,zr|=s,i=4;break e}s=gn,gn=i,s!==null&&(gn===null?gn=s:gn.push.apply(gn,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){nl(t,0),Hs(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(ie(345));case 4:if((e&4194048)!==e)break;case 6:Hs(n,e,Rn,!zs);break e;case 2:gn=null;break;case 3:case 5:break;default:throw Error(ie(329))}if((e&62914560)===e&&(i=dh+300-Dn(),10<i)){if(Hs(n,e,Rn,!zs),eh(n,0,!0)!==0)break e;ss=e,n.timeoutHandle=Tb(Ly.bind(null,n,a,gn,Vf,l0,e,Rn,zr,tl,zs,s,"Throttled",-0,0),i);break e}Ly(n,a,gn,Vf,l0,e,Rn,zr,tl,zs,s,null,-0,0)}}break}while(!0);Pi(t)}function Ly(t,e,a,n,i,s,r,o,l,u,c,p,f,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ts},$M(e,s,p);var g=(s&62914560)===s?dh-Dn():(s&4194048)===s?nb-Dn():0;if(g=zE(p,g),g!==null){ss=s,t.cancelPendingCommit=g(Ty.bind(null,t,e,s,a,n,i,r,o,l,c,p,null,f,h)),Hs(t,s,r,!u);return}}Ty(t,e,s,a,n,i,r,o,l)}function iE(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Bn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Hs(t,e,a,n){e&=~ux,e&=~zr,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Nn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&c_(t,a,e)}function fh(){return(Ct&6)===0?(sc(0,!1),!1):!0}function cx(){if(ht!==null){if(It===0)var t=ht.return;else t=ht,as=Jr=null,K0(t),Xo=null,Gu=0,t=ht;for(;t!==null;)kM(t.alternate,t),t=t.return;ht=null}}function nl(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,ME(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ss=0,cx(),Ut=t,ht=a=ns(t.current,null),pt=e,It=0,En=null,zs=!1,cl=ju(t,e),lx=!1,tl=Rn=ux=zr=tr=ra=0,gn=Pu=null,l0=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-Nn(n),s=1<<i;e|=t[i],n&=~s}return cs=e,ih(),a}function ob(t,e){at=null,Je.H=qu,e===ul||e===rh?(e=ay(),It=3):e===G0?(e=ay(),It=4):It=e===ix?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,En=e,ht===null&&(ra=1,kf(t,ai(e,t.current)))}function lb(){var t=On.current;return t===null?!0:(pt&4194048)===pt?ii===null:(pt&62914560)===pt||(pt&536870912)!==0?t===ii:!1}function ub(){var t=Je.H;return Je.H=qu,t===null?qu:t}function cb(){var t=Je.A;return Je.A=aE,t}function qf(){ra=4,zs||(pt&4194048)!==pt&&On.current!==null||(cl=!0),(tr&134217727)===0&&(zr&134217727)===0||Ut===null||Hs(Ut,pt,Rn,!1)}function _g(t,e,a){var n=Ct;Ct|=2;var i=ub(),s=cb();(Ut!==t||pt!==e)&&(Vf=null,nl(t,e)),e=!1;var r=ra;e:do try{if(It!==0&&ht!==null){var o=ht,l=En;switch(It){case 8:cx(),r=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(e=!0);var u=It;if(It=0,En=null,Ho(t,o,l,u),a&&cl){r=0;break e}break;default:u=It,It=0,En=null,Ho(t,o,l,u)}}sE(),r=ra;break}catch(c){ob(t,c)}while(!0);return e&&t.shellSuspendCounter++,as=Jr=null,Ct=n,Je.H=i,Je.A=s,ht===null&&(Ut=null,pt=0,ih()),r}function sE(){for(;ht!==null;)db(ht)}function rE(t,e){var a=Ct;Ct|=2;var n=ub(),i=cb();Ut!==t||pt!==e?(Vf=null,Gf=Dn()+500,nl(t,e)):cl=ju(t,e);e:do try{if(It!==0&&ht!==null){e=ht;var s=En;t:switch(It){case 1:It=0,En=null,Ho(t,e,s,1);break;case 2:case 9:if(ty(s)){It=0,En=null,Cy(e);break}e=function(){It!==2&&It!==9||Ut!==t||(It=7),Pi(t)},s.then(e,e);break e;case 3:It=7;break e;case 4:It=5;break e;case 7:ty(s)?(It=0,En=null,Cy(e)):(It=0,En=null,Ho(t,e,s,7));break;case 5:var r=null;switch(ht.tag){case 26:r=ht.memoizedState;case 5:case 27:var o=ht;if(r?Rb(r):o.stateNode.complete){It=0,En=null;var l=o.sibling;if(l!==null)ht=l;else{var u=o.return;u!==null?(ht=u,hh(u)):ht=null}break t}}It=0,En=null,Ho(t,e,s,5);break;case 6:It=0,En=null,Ho(t,e,s,6);break;case 8:cx(),ra=6;break e;default:throw Error(ie(462))}}oE();break}catch(c){ob(t,c)}while(!0);return as=Jr=null,Je.H=n,Je.A=i,Ct=a,ht!==null?0:(Ut=null,pt=0,ih(),ra)}function oE(){for(;ht!==null&&!wT();)db(ht)}function db(t){var e=FM(t.alternate,t,cs);t.memoizedProps=t.pendingProps,e===null?hh(t):ht=e}function Cy(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=vy(a,e,e.pendingProps,e.type,void 0,pt);break;case 11:e=vy(a,e,e.pendingProps,e.type.render,e.ref,pt);break;case 5:K0(e);default:kM(a,e),e=ht=k_(e,cs),e=FM(a,e,cs)}t.memoizedProps=t.pendingProps,e===null?hh(t):ht=e}function Ho(t,e,a,n){as=Jr=null,K0(e),Xo=null,Gu=0;var i=e.return;try{if(KA(t,i,e,a,pt)){ra=1,kf(t,ai(a,t.current)),ht=null;return}}catch(s){if(i!==null)throw ht=i,s;ra=1,kf(t,ai(a,t.current)),ht=null;return}e.flags&32768?(gt||n===1?t=!0:cl||(pt&536870912)!==0?t=!1:(zs=t=!0,(n===2||n===9||n===3||n===6)&&(n=On.current,n!==null&&n.tag===13&&(n.flags|=16384))),fb(e,t)):hh(e)}function hh(t){var e=t;do{if((e.flags&32768)!==0){fb(e,zs);return}t=e.return;var a=jA(e.alternate,e,cs);if(a!==null){ht=a;return}if(e=e.sibling,e!==null){ht=e;return}ht=e=t}while(e!==null);ra===0&&(ra=5)}function fb(t,e){do{var a=$A(t.alternate,t);if(a!==null){a.flags&=32767,ht=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ht=t;return}ht=t=a}while(t!==null);ra=6,ht=null}function Ty(t,e,a,n,i,s,r,o,l){t.cancelPendingCommit=null;do ph();while(Ta!==0);if((Ct&6)!==0)throw Error(ie(327));if(e!==null){if(e===t.current)throw Error(ie(177));if(s=e.lanes|e.childLanes,s|=U0,zT(t,a,s,r,o,l),t===Ut&&(ht=Ut=null,pt=0),al=e,Zs=t,ss=a,u0=s,c0=i,ib=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,dE(Ef,function(){return xb(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Je.T,Je.T=null,i=Tt.p,Tt.p=2,r=Ct,Ct|=4;try{eE(t,e,a)}finally{Ct=r,Tt.p=i,Je.T=n}}Ta=1,hb(),pb(),mb()}}function hb(){if(Ta===1){Ta=0;var t=Zs,e=al,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=Je.T,Je.T=null;var n=Tt.p;Tt.p=2;var i=Ct;Ct|=4;try{JM(e,t);var s=m0,r=R_(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&w_(o.ownerDocument.documentElement,o)){if(l!==null&&N0(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var h=f.getSelection(),g=o.textContent.length,S=Math.min(l.start,g),x=l.end===void 0?S:Math.min(l.end,g);!h.extend&&S>x&&(r=x,x=S,S=r);var d=ZS(o,S),m=ZS(o,x);if(d&&m&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var _=p.createRange();_.setStart(d.node,d.offset),h.removeAllRanges(),S>x?(h.addRange(_),h.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),h.addRange(_))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}jf=!!p0,m0=p0=null}finally{Ct=i,Tt.p=n,Je.T=a}}t.current=e,Ta=2}}function pb(){if(Ta===2){Ta=0;var t=Zs,e=al,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Je.T,Je.T=null;var n=Tt.p;Tt.p=2;var i=Ct;Ct|=4;try{WM(t,e.alternate,e)}finally{Ct=i,Tt.p=n,Je.T=a}}Ta=3}}function mb(){if(Ta===4||Ta===3){Ta=0,RT();var t=Zs,e=al,a=ss,n=ib;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ta=5:(Ta=0,al=Zs=null,gb(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(Ys=null),A0(a),e=e.stateNode,Pn&&typeof Pn.onCommitFiberRoot=="function")try{Pn.onCommitFiberRoot(Qu,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=Je.T,i=Tt.p,Tt.p=2,Je.T=null;try{for(var s=t.onRecoverableError,r=0;r<n.length;r++){var o=n[r];s(o.value,{componentStack:o.stack})}}finally{Je.T=e,Tt.p=i}}(ss&3)!==0&&ph(),Pi(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===d0?Nu++:(Nu=0,d0=t):Nu=0,sc(0,!1)}}function gb(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ac(e)))}function ph(){return hb(),pb(),mb(),xb()}function xb(){if(Ta!==5)return!1;var t=Zs,e=u0;u0=0;var a=A0(ss),n=Je.T,i=Tt.p;try{Tt.p=32>a?32:a,Je.T=null,a=c0,c0=null;var s=Zs,r=ss;if(Ta=0,al=Zs=null,ss=0,(Ct&6)!==0)throw Error(ie(331));var o=Ct;if(Ct|=4,tb(s.current),jM(s,s.current,r,a),Ct=o,sc(0,!1),Pn&&typeof Pn.onPostCommitFiberRoot=="function")try{Pn.onPostCommitFiberRoot(Qu,s)}catch{}return!0}finally{Tt.p=i,Je.T=n,gb(t,e)}}function Ay(t,e,a){e=ai(a,e),e=i0(t.stateNode,e,2),t=Xs(t,e,2),t!==null&&($u(t,2),Pi(t))}function wt(t,e,a){if(t.tag===3)Ay(t,t,a);else for(;e!==null;){if(e.tag===3){Ay(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ys===null||!Ys.has(n))){t=ai(a,t),a=DM(2),n=Xs(e,a,2),n!==null&&(PM(a,n,e,t),$u(n,2),Pi(n));break}}e=e.return}}function Mg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new nE;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(lx=!0,i.add(a),t=lE.bind(null,t,e,a),e.then(t,t))}function lE(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ut===t&&(pt&a)===a&&(ra===4||ra===3&&(pt&62914560)===pt&&300>Dn()-dh?(Ct&2)===0&&nl(t,0):ux|=a,tl===pt&&(tl=0)),Pi(t)}function vb(t,e){e===0&&(e=u_()),t=Kr(t,e),t!==null&&($u(t,e),Pi(t))}function uE(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),vb(t,a)}function cE(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(ie(314))}n!==null&&n.delete(e),vb(t,a)}function dE(t,e){return C0(t,e)}var Wf=null,Io=null,f0=!1,Xf=!1,bg=!1,Gs=0;function Pi(t){t!==Io&&t.next===null&&(Io===null?Wf=Io=t:Io=Io.next=t),Xf=!0,f0||(f0=!0,hE())}function sc(t,e){if(!bg&&Xf){bg=!0;do for(var a=!1,n=Wf;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Nn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,Ey(n,s))}else s=pt,s=eh(n,n===Ut?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||ju(n,s)||(a=!0,Ey(n,s));n=n.next}while(a);bg=!1}}function fE(){Sb()}function Sb(){Xf=f0=!1;var t=0;Gs!==0&&_E()&&(t=Gs);for(var e=Dn(),a=null,n=Wf;n!==null;){var i=n.next,s=yb(n,e);s===0?(n.next=null,a===null?Wf=i:a.next=i,i===null&&(Io=a)):(a=n,(t!==0||(s&3)!==0)&&(Xf=!0)),n=i}Ta!==0&&Ta!==5||sc(t,!1),Gs!==0&&(Gs=0)}function yb(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Nn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=kT(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Ut,a=pt,a=eh(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(It===2||It===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&jm(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ju(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&jm(n),A0(a)){case 2:case 8:a=o_;break;case 32:a=Ef;break;case 268435456:a=l_;break;default:a=Ef}return n=_b.bind(null,t),a=C0(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&jm(n),t.callbackPriority=2,t.callbackNode=null,2}function _b(t,e){if(Ta!==0&&Ta!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ph()&&t.callbackNode!==a)return null;var n=pt;return n=eh(t,t===Ut?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(rb(t,n,e),yb(t,Dn()),t.callbackNode!=null&&t.callbackNode===a?_b.bind(null,t):null)}function Ey(t,e){if(ph())return null;rb(t,e,!0)}function hE(){bE(function(){(Ct&6)!==0?C0(r_,fE):Sb()})}function dx(){if(Gs===0){var t=jo;t===0&&(t=Xd,Xd<<=1,(Xd&261888)===0&&(Xd=256)),Gs=t}return Gs}function Iy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:df(""+t)}function wy(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function pE(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=Iy((i[vn]||null).action),r=n.submitter;r&&(e=(e=r[vn]||null)?Iy(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new th("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Gs!==0){var l=r?wy(i,r):new FormData(i);a0(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?wy(i,r):new FormData(i),a0(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(sf=0;sf<qg.length;sf++)rf=qg[sf],Ry=rf.toLowerCase(),Dy=rf[0].toUpperCase()+rf.slice(1),vi(Ry,"on"+Dy);var rf,Ry,Dy,sf;vi(P_,"onAnimationEnd");vi(N_,"onAnimationIteration");vi(U_,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(DA,"onTransitionRun");vi(PA,"onTransitionStart");vi(NA,"onTransitionCancel");vi(B_,"onTransitionEnd");Jo("onMouseEnter",["mouseout","mouseover"]);Jo("onMouseLeave",["mouseout","mouseover"]);Jo("onPointerEnter",["pointerout","pointerover"]);Jo("onPointerLeave",["pointerout","pointerover"]);Xr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Xr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Xr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Xr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Xr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Xr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wu));function Mb(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){wf(c)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){wf(c)}i.currentTarget=null,s=l}}}}function ft(t,e){var a=e[Bg];a===void 0&&(a=e[Bg]=new Set);var n=t+"__bubble";a.has(n)||(bb(e,t,2,!1),a.add(n))}function Lg(t,e,a){var n=0;e&&(n|=4),bb(a,t,n,e)}var of="_reactListening"+Math.random().toString(36).slice(2);function fx(t){if(!t[of]){t[of]=!0,p_.forEach(function(a){a!=="selectionchange"&&(mE.has(a)||Lg(a,!1,t),Lg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[of]||(e[of]=!0,Lg("selectionchange",!1,e))}}function bb(t,e,a,n){switch(Bb(e)){case 2:var i=VE;break;case 8:i=qE;break;default:i=gx}a=i.bind(null,e,a,t),i=void 0,!Hg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Cg(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Do(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}M_(function(){var u=s,c=w0(a),p=[];e:{var f=O_.get(t);if(f!==void 0){var h=th,g=t;switch(t){case"keypress":if(hf(a)===0)break e;case"keydown":case"keyup":h=cA;break;case"focusin":g="focus",h=ng;break;case"focusout":g="blur",h=ng;break;case"beforeblur":case"afterblur":h=ng;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=kS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=jT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=hA;break;case P_:case N_:case U_:h=tA;break;case B_:h=mA;break;case"scroll":case"scrollend":h=JT;break;case"wheel":h=xA;break;case"copy":case"cut":case"paste":h=nA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=HS;break;case"toggle":case"beforetoggle":h=SA}var S=(e&4)!==0,x=!S&&(t==="scroll"||t==="scrollend"),d=S?f!==null?f+"Capture":null:f;S=[];for(var m=u,_;m!==null;){var y=m;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||d===null||(y=Ou(m,d),y!=null&&S.push(Xu(m,y,_))),x)break;m=m.return}0<S.length&&(f=new h(f,g,null,a,c),p.push({event:f,listeners:S}))}}if((e&7)===0){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&a!==zg&&(g=a.relatedTarget||a.fromElement)&&(Do(g)||g[rl]))break e;if((h||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,h?(g=a.relatedTarget||a.toElement,h=u,g=g?Do(g):null,g!==null&&(x=Ju(g),S=g.tag,g!==x||S!==5&&S!==27&&S!==6)&&(g=null)):(h=null,g=u),h!==g)){if(S=kS,y="onMouseLeave",d="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=HS,y="onPointerLeave",d="onPointerEnter",m="pointer"),x=h==null?f:yu(h),_=g==null?f:yu(g),f=new S(y,m+"leave",h,a,c),f.target=x,f.relatedTarget=_,y=null,Do(c)===u&&(S=new S(d,m+"enter",g,a,c),S.target=_,S.relatedTarget=x,y=S),x=y,h&&g)t:{for(S=gE,d=h,m=g,_=0,y=d;y;y=S(y))_++;y=0;for(var T=m;T;T=S(T))y++;for(;0<_-y;)d=S(d),_--;for(;0<y-_;)m=S(m),y--;for(;_--;){if(d===m||m!==null&&d===m.alternate){S=d;break t}d=S(d),m=S(m)}S=null}else S=null;h!==null&&Py(p,f,h,S,!1),g!==null&&x!==null&&Py(p,x,g,S,!0)}}e:{if(f=u?yu(u):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var E=WS;else if(qS(f))if(E_)E=IA;else{E=AA;var v=TA}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&I0(u.elementType)&&(E=WS):E=EA;if(E&&(E=E(t,u))){A_(p,E,a,c);break e}v&&v(t,f,u),t==="focusout"&&u&&f.type==="number"&&u.memoizedProps.value!=null&&kg(f,"number",f.value)}switch(v=u?yu(u):window,t){case"focusin":(qS(v)||v.contentEditable==="true")&&(Uo=v,Gg=u,Cu=null);break;case"focusout":Cu=Gg=Uo=null;break;case"mousedown":Vg=!0;break;case"contextmenu":case"mouseup":case"dragend":Vg=!1,KS(p,a,c);break;case"selectionchange":if(RA)break;case"keydown":case"keyup":KS(p,a,c)}var C;if(P0)e:{switch(t){case"compositionstart":var U="onCompositionStart";break e;case"compositionend":U="onCompositionEnd";break e;case"compositionupdate":U="onCompositionUpdate";break e}U=void 0}else No?C_(t,a)&&(U="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(U="onCompositionStart");U&&(L_&&a.locale!=="ko"&&(No||U!=="onCompositionStart"?U==="onCompositionEnd"&&No&&(C=b_()):(ks=c,R0="value"in ks?ks.value:ks.textContent,No=!0)),v=Yf(u,U),0<v.length&&(U=new zS(U,t,null,a,c),p.push({event:U,listeners:v}),C?U.data=C:(C=T_(a),C!==null&&(U.data=C)))),(C=_A?MA(t,a):bA(t,a))&&(U=Yf(u,"onBeforeInput"),0<U.length&&(v=new zS("onBeforeInput","beforeinput",null,a,c),p.push({event:v,listeners:U}),v.data=C)),pE(p,t,u,a,c)}Mb(p,e)})}function Xu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Yf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Ou(t,a),i!=null&&n.unshift(Xu(t,i,s)),i=Ou(t,e),i!=null&&n.push(Xu(t,i,s))),t.tag===3)return n;t=t.return}return[]}function gE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Py(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Ou(a,s),u!=null&&r.unshift(Xu(a,u,l))):i||(u=Ou(a,s),u!=null&&r.push(Xu(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var xE=/\r\n?/g,vE=/\u0000|\uFFFD/g;function Ny(t){return(typeof t=="string"?t:""+t).replace(xE,`
`).replace(vE,"")}function Lb(t,e){return e=Ny(e),Ny(t)===e}function Rt(t,e,a,n,i,s){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Qo(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Qo(t,""+n);break;case"className":Kd(t,"class",n);break;case"tabIndex":Kd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Kd(t,a,n);break;case"style":__(t,n,s);break;case"data":if(e!=="object"){Kd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=df(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&Rt(t,e,"name",i.name,i,null),Rt(t,e,"formEncType",i.formEncType,i,null),Rt(t,e,"formMethod",i.formMethod,i,null),Rt(t,e,"formTarget",i.formTarget,i,null)):(Rt(t,e,"encType",i.encType,i,null),Rt(t,e,"method",i.method,i,null),Rt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=df(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ts);break;case"onScroll":n!=null&&ft("scroll",t);break;case"onScrollEnd":n!=null&&ft("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ie(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ie(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=df(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":ft("beforetoggle",t),ft("toggle",t),cf(t,"popover",n);break;case"xlinkActuate":Yi(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Yi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Yi(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Yi(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Yi(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Yi(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Yi(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Yi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Yi(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":cf(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ZT.get(a)||a,cf(t,a,n))}}function h0(t,e,a,n,i,s){switch(a){case"style":__(t,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(ie(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(ie(60));t.innerHTML=a}}break;case"children":typeof n=="string"?Qo(t,n):(typeof n=="number"||typeof n=="bigint")&&Qo(t,""+n);break;case"onScroll":n!=null&&ft("scroll",t);break;case"onScrollEnd":n!=null&&ft("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ts);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!m_.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),e=a.slice(2,i?a.length-7:void 0),s=t[vn]||null,s=s!=null?s[a]:null,typeof s=="function"&&t.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,i);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):cf(t,a,n)}}}function Wa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ft("error",t),ft("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ie(137,e));default:Rt(t,e,s,r,a,null)}}i&&Rt(t,e,"srcSet",a.srcSet,a,null),n&&Rt(t,e,"src",a.src,a,null);return;case"input":ft("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case"name":i=c;break;case"type":r=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":s=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(ie(137,e));break;default:Rt(t,e,n,c,a,null)}}v_(t,s,o,l,u,r,i,!1);return;case"select":ft("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:Rt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?Vo(t,!!n,e,!1):a!=null&&Vo(t,!!n,a,!0);return;case"textarea":ft("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ie(91));break;default:Rt(t,e,r,o,a,null)}y_(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Rt(t,e,l,n,a,null));return;case"dialog":ft("beforetoggle",t),ft("toggle",t),ft("cancel",t),ft("close",t);break;case"iframe":case"object":ft("load",t);break;case"video":case"audio":for(n=0;n<Wu.length;n++)ft(Wu[n],t);break;case"image":ft("error",t),ft("load",t);break;case"details":ft("toggle",t);break;case"embed":case"source":case"link":ft("error",t),ft("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(ie(137,e));default:Rt(t,e,u,n,a,null)}return;default:if(I0(e)){for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!==void 0&&h0(t,e,c,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Rt(t,e,o,n,a,null))}function SE(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,c=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||Rt(t,e,h,null,n,p)}}for(var f in n){var h=n[f];if(p=a[f],n.hasOwnProperty(f)&&(h!=null||p!=null))switch(f){case"type":s=h;break;case"name":i=h;break;case"checked":u=h;break;case"defaultChecked":c=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ie(137,e));break;default:h!==p&&Rt(t,e,f,h,n,p)}}Fg(t,r,o,l,u,c,s,i);return;case"select":h=r=o=f=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||Rt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":f=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&Rt(t,e,i,s,n,l)}e=o,a=r,n=h,f!=null?Vo(t,!!a,f,!1):!!n!=!!a&&(e!=null?Vo(t,!!a,e,!0):Vo(t,!!a,a?[]:"",!1));return;case"textarea":h=f=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Rt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":f=i;break;case"defaultValue":h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(ie(91));break;default:i!==s&&Rt(t,e,r,i,n,s)}S_(t,f,h);return;case"option":for(var g in a)f=a[g],a.hasOwnProperty(g)&&f!=null&&!n.hasOwnProperty(g)&&(g==="selected"?t.selected=!1:Rt(t,e,g,null,n,f));for(l in n)f=n[l],h=a[l],n.hasOwnProperty(l)&&f!==h&&(f!=null||h!=null)&&(l==="selected"?t.selected=f&&typeof f!="function"&&typeof f!="symbol":Rt(t,e,l,f,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)f=a[S],a.hasOwnProperty(S)&&f!=null&&!n.hasOwnProperty(S)&&Rt(t,e,S,null,n,f);for(u in n)if(f=n[u],h=a[u],n.hasOwnProperty(u)&&f!==h&&(f!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ie(137,e));break;default:Rt(t,e,u,f,n,h)}return;default:if(I0(e)){for(var x in a)f=a[x],a.hasOwnProperty(x)&&f!==void 0&&!n.hasOwnProperty(x)&&h0(t,e,x,void 0,n,f);for(c in n)f=n[c],h=a[c],!n.hasOwnProperty(c)||f===h||f===void 0&&h===void 0||h0(t,e,c,f,n,h);return}}for(var d in a)f=a[d],a.hasOwnProperty(d)&&f!=null&&!n.hasOwnProperty(d)&&Rt(t,e,d,null,n,f);for(p in n)f=n[p],h=a[p],!n.hasOwnProperty(p)||f===h||f==null&&h==null||Rt(t,e,p,f,n,h)}function Uy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Uy(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var c=l.transferSize,p=l.initiatorType;c&&Uy(p)&&(l=l.responseEnd,r+=c*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var p0=null,m0=null;function Zf(t){return t.nodeType===9?t:t.ownerDocument}function By(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cb(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function g0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Tg=null;function _E(){var t=window.event;return t&&t.type==="popstate"?t===Tg?!1:(Tg=t,!0):(Tg=null,!1)}var Tb=typeof setTimeout=="function"?setTimeout:void 0,ME=typeof clearTimeout=="function"?clearTimeout:void 0,Oy=typeof Promise=="function"?Promise:void 0,bE=typeof queueMicrotask=="function"?queueMicrotask:typeof Oy<"u"?function(t){return Oy.resolve(null).then(t).catch(LE)}:Tb;function LE(t){setTimeout(function(){throw t})}function nr(t){return t==="head"}function Fy(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),sl(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Uu(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Uu(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[ec]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Uu(t.ownerDocument.body);a=i}while(a);sl(e)}function ky(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function x0(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":x0(a),E0(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function CE(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[ec])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=si(t.nextSibling),t===null)break}return null}function TE(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=si(t.nextSibling),t===null))return null;return t}function Ab(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=si(t.nextSibling),t===null))return null;return t}function v0(t){return t.data==="$?"||t.data==="$~"}function S0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function AE(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function si(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var y0=null;function zy(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return si(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Hy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Eb(t,e,a){switch(e=Zf(a),t){case"html":if(t=e.documentElement,!t)throw Error(ie(452));return t;case"head":if(t=e.head,!t)throw Error(ie(453));return t;case"body":if(t=e.body,!t)throw Error(ie(454));return t;default:throw Error(ie(451))}}function Uu(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);E0(t)}var ri=new Map,Gy=new Set;function Kf(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ds=Tt.d;Tt.d={f:EE,r:IE,D:wE,C:RE,L:DE,m:PE,X:UE,S:NE,M:BE};function EE(){var t=ds.f(),e=fh();return t||e}function IE(t){var e=ol(t);e!==null&&e.tag===5&&e.type==="form"?_M(e):ds.r(t)}var dl=typeof document>"u"?null:document;function Ib(t,e,a){var n=dl;if(n&&typeof e=="string"&&e){var i=ti(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Gy.has(i)||(Gy.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Wa(e,"link",t),Ua(e),n.head.appendChild(e)))}}function wE(t){ds.D(t),Ib("dns-prefetch",t,null)}function RE(t,e){ds.C(t,e),Ib("preconnect",t,e)}function DE(t,e,a){ds.L(t,e,a);var n=dl;if(n&&t&&e){var i='link[rel="preload"][as="'+ti(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+ti(a.imageSizes)+'"]')):i+='[href="'+ti(t)+'"]';var s=i;switch(e){case"style":s=il(t);break;case"script":s=fl(t)}ri.has(s)||(t=Xt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ri.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(rc(s))||e==="script"&&n.querySelector(oc(s))||(e=n.createElement("link"),Wa(e,"link",t),Ua(e),n.head.appendChild(e)))}}function PE(t,e){ds.m(t,e);var a=dl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+ti(n)+'"][href="'+ti(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=fl(t)}if(!ri.has(s)&&(t=Xt({rel:"modulepreload",href:t},e),ri.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(oc(s)))return}n=a.createElement("link"),Wa(n,"link",t),Ua(n),a.head.appendChild(n)}}}function NE(t,e,a){ds.S(t,e,a);var n=dl;if(n&&t){var i=Go(n).hoistableStyles,s=il(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(rc(s)))o.loading=5;else{t=Xt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ri.get(s))&&hx(t,a);var l=r=n.createElement("link");Ua(l),Wa(l,"link",t),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,_f(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function UE(t,e){ds.X(t,e);var a=dl;if(a&&t){var n=Go(a).hoistableScripts,i=fl(t),s=n.get(i);s||(s=a.querySelector(oc(i)),s||(t=Xt({src:t,async:!0},e),(e=ri.get(i))&&px(t,e),s=a.createElement("script"),Ua(s),Wa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function BE(t,e){ds.M(t,e);var a=dl;if(a&&t){var n=Go(a).hoistableScripts,i=fl(t),s=n.get(i);s||(s=a.querySelector(oc(i)),s||(t=Xt({src:t,async:!0,type:"module"},e),(e=ri.get(i))&&px(t,e),s=a.createElement("script"),Ua(s),Wa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Vy(t,e,a,n){var i=(i=Vs.current)?Kf(i):null;if(!i)throw Error(ie(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=il(a.href),a=Go(i).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=il(a.href);var s=Go(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(rc(t)))&&!s._p&&(r.instance=s,r.state.loading=5),ri.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ri.set(t,a),s||OE(i,t,a,r.state))),e&&n===null)throw Error(ie(528,""));return r}if(e&&n!==null)throw Error(ie(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=fl(a),a=Go(i).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(ie(444,t))}}function il(t){return'href="'+ti(t)+'"'}function rc(t){return'link[rel="stylesheet"]['+t+"]"}function wb(t){return Xt({},t,{"data-precedence":t.precedence,precedence:null})}function OE(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Wa(e,"link",a),Ua(e),t.head.appendChild(e))}function fl(t){return'[src="'+ti(t)+'"]'}function oc(t){return"script[async]"+t}function qy(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+ti(a.href)+'"]');if(n)return e.instance=n,Ua(n),n;var i=Xt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Ua(n),Wa(n,"style",i),_f(n,a.precedence,t),e.instance=n;case"stylesheet":i=il(a.href);var s=t.querySelector(rc(i));if(s)return e.state.loading|=4,e.instance=s,Ua(s),s;n=wb(a),(i=ri.get(i))&&hx(n,i),s=(t.ownerDocument||t).createElement("link"),Ua(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Wa(s,"link",n),e.state.loading|=4,_f(s,a.precedence,t),e.instance=s;case"script":return s=fl(a.src),(i=t.querySelector(oc(s)))?(e.instance=i,Ua(i),i):(n=a,(i=ri.get(s))&&(n=Xt({},a),px(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),Ua(i),Wa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(ie(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,_f(n,a.precedence,t));return e.instance}function _f(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function hx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function px(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Mf=null;function Wy(t,e,a){if(Mf===null){var n=new Map,i=Mf=new Map;i.set(a,n)}else i=Mf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[ec]||s[Ga]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function Xy(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function FE(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Rb(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function kE(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=il(n.href),s=e.querySelector(rc(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Jf.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,Ua(s);return}s=e.ownerDocument||e,n=wb(n),(i=ri.get(i))&&hx(n,i),s=s.createElement("link"),Ua(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Wa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Jf.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Ag=0;function zE(t,e){return t.stylesheets&&t.count===0&&bf(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&bf(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Ag===0&&(Ag=62500*yE());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&bf(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Ag?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)bf(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Qf=null;function bf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qf=new Map,e.forEach(HE,t),Qf=null,Jf.call(t))}function HE(t,e){if(!(e.state.loading&4)){var a=Qf.get(t);if(a)var n=a.get(null);else{a=new Map,Qf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Jf.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Yu={$$typeof:es,Provider:null,Consumer:null,_currentValue:Br,_currentValue2:Br,_threadCount:0};function GE(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=$m(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$m(0),this.hiddenUpdates=$m(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function Db(t,e,a,n,i,s,r,o,l,u,c,p){return t=new GE(t,e,a,r,l,u,c,p,o),e=1,s===!0&&(e|=24),s=wn(3,null,null,e),t.current=s,s.stateNode=t,e=z0(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},V0(s),t}function Pb(t){return t?(t=Fo,t):Fo}function Nb(t,e,a,n,i,s){i=Pb(i),n.context===null?n.context=i:n.pendingContext=i,n=Ws(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Xs(t,n,e),a!==null&&(xn(a,t,e),Au(a,t,e))}function Yy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function mx(t,e){Yy(t,e),(t=t.alternate)&&Yy(t,e)}function Ub(t){if(t.tag===13||t.tag===31){var e=Kr(t,67108864);e!==null&&xn(e,t,67108864),mx(t,67108864)}}function Zy(t){if(t.tag===13||t.tag===31){var e=Un();e=T0(e);var a=Kr(t,e);a!==null&&xn(a,t,e),mx(t,e)}}var jf=!0;function VE(t,e,a,n){var i=Je.T;Je.T=null;var s=Tt.p;try{Tt.p=2,gx(t,e,a,n)}finally{Tt.p=s,Je.T=i}}function qE(t,e,a,n){var i=Je.T;Je.T=null;var s=Tt.p;try{Tt.p=8,gx(t,e,a,n)}finally{Tt.p=s,Je.T=i}}function gx(t,e,a,n){if(jf){var i=_0(n);if(i===null)Cg(t,e,n,$f,a),Ky(t,n);else if(XE(i,t,e,a,n))n.stopPropagation();else if(Ky(t,n),e&4&&-1<WE.indexOf(t)){for(;i!==null;){var s=ol(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Pr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Nn(r);o.entanglements[1]|=l,r&=~l}Pi(s),(Ct&6)===0&&(Gf=Dn()+500,sc(0,!1))}}break;case 31:case 13:o=Kr(s,2),o!==null&&xn(o,s,2),fh(),mx(s,2)}if(s=_0(n),s===null&&Cg(t,e,n,$f,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Cg(t,e,n,null,a)}}function _0(t){return t=w0(t),xx(t)}var $f=null;function xx(t){if($f=null,t=Do(t),t!==null){var e=Ju(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=t_(e),t!==null)return t;t=null}else if(a===31){if(t=a_(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return $f=t,null}function Bb(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(DT()){case r_:return 2;case o_:return 8;case Ef:case PT:return 32;case l_:return 268435456;default:return 32}default:return 32}}var M0=!1,Ks=null,Js=null,Qs=null,Zu=new Map,Ku=new Map,Os=[],WE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ky(t,e){switch(t){case"focusin":case"focusout":Ks=null;break;case"dragenter":case"dragleave":Js=null;break;case"mouseover":case"mouseout":Qs=null;break;case"pointerover":case"pointerout":Zu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ku.delete(e.pointerId)}}function gu(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=ol(e),e!==null&&Ub(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function XE(t,e,a,n,i){switch(e){case"focusin":return Ks=gu(Ks,t,e,a,n,i),!0;case"dragenter":return Js=gu(Js,t,e,a,n,i),!0;case"mouseover":return Qs=gu(Qs,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Zu.set(s,gu(Zu.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Ku.set(s,gu(Ku.get(s)||null,t,e,a,n,i)),!0}return!1}function Ob(t){var e=Do(t.target);if(e!==null){var a=Ju(e);if(a!==null){if(e=a.tag,e===13){if(e=t_(a),e!==null){t.blockedOn=e,DS(t.priority,function(){Zy(a)});return}}else if(e===31){if(e=a_(a),e!==null){t.blockedOn=e,DS(t.priority,function(){Zy(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Lf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=_0(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);zg=n,a.target.dispatchEvent(n),zg=null}else return e=ol(a),e!==null&&Ub(e),t.blockedOn=a,!1;e.shift()}return!0}function Jy(t,e,a){Lf(t)&&a.delete(e)}function YE(){M0=!1,Ks!==null&&Lf(Ks)&&(Ks=null),Js!==null&&Lf(Js)&&(Js=null),Qs!==null&&Lf(Qs)&&(Qs=null),Zu.forEach(Jy),Ku.forEach(Jy)}function lf(t,e){t.blockedOn===e&&(t.blockedOn=null,M0||(M0=!0,Aa.unstable_scheduleCallback(Aa.unstable_NormalPriority,YE)))}var uf=null;function Qy(t){uf!==t&&(uf=t,Aa.unstable_scheduleCallback(Aa.unstable_NormalPriority,function(){uf===t&&(uf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(xx(n||a)===null)continue;break}var s=ol(a);s!==null&&(t.splice(e,3),e-=3,a0(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function sl(t){function e(l){return lf(l,t)}Ks!==null&&lf(Ks,t),Js!==null&&lf(Js,t),Qs!==null&&lf(Qs,t),Zu.forEach(e),Ku.forEach(e);for(var a=0;a<Os.length;a++){var n=Os[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Os.length&&(a=Os[0],a.blockedOn===null);)Ob(a),a.blockedOn===null&&Os.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[vn]||null;if(typeof s=="function")r||Qy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[vn]||null)o=r.formAction;else if(xx(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Qy(a)}}}function Fb(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function vx(t){this._internalRoot=t}mh.prototype.render=vx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));var a=e.current,n=Un();Nb(a,n,t,e,null,null)};mh.prototype.unmount=vx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Nb(t.current,2,null,t,null,null),fh(),e[rl]=null}};function mh(t){this._internalRoot=t}mh.prototype.unstable_scheduleHydration=function(t){if(t){var e=h_();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Os.length&&e!==0&&e<Os[a].priority;a++);Os.splice(a,0,t),a===0&&Ob(t)}};var jy=$y.version;if(jy!=="19.2.6")throw Error(ie(527,jy,"19.2.6"));Tt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=CT(e),t=t!==null?n_(t):null,t=t===null?null:t.stateNode,t};var ZE={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:Je,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(xu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xu.isDisabled&&xu.supportsFiber))try{Qu=xu.inject(ZE),Pn=xu}catch{}var xu;gh.createRoot=function(t,e){if(!e_(t))throw Error(ie(299));var a=!1,n="",i=IM,s=wM,r=RM;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Db(t,1,!1,null,null,a,n,null,i,s,r,Fb),t[rl]=e.current,fx(t),new vx(e)};gh.hydrateRoot=function(t,e,a){if(!e_(t))throw Error(ie(299));var n=!1,i="",s=IM,r=wM,o=RM,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=Db(t,1,!0,e,a??null,n,i,l,s,r,o,Fb),e.context=Pb(null),a=e.current,n=Un(),n=T0(n),i=Ws(n),i.callback=null,Xs(a,i,n),a=n,e.current.lanes=a,$u(e,a),Pi(e),t[rl]=e.current,fx(t),new mh(e)};gh.version="19.2.6"});var Gb=Ti((eP,Hb)=>{"use strict";function zb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zb)}catch(t){console.error(t)}}zb(),Hb.exports=kb()});var L1=Ti(vm=>{"use strict";var N3=Symbol.for("react.transitional.element"),U3=Symbol.for("react.fragment");function b1(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:N3,type:t,key:n,ref:e!==void 0?e:null,props:a}}vm.Fragment=U3;vm.jsx=b1;vm.jsxs=b1});var Vn=Ti((hF,C1)=>{"use strict";C1.exports=L1()});var K1=Ca(Gb(),1);var Ze=Ca(Xi(),1);var LL=0,Qx=1,CL=2;var Jc=1,bp=2,Xl=3,mr=0,wa=1,_n=2,_s=0,Yl=1,Qc=2,jx=3,$x=4,TL=5;var ro=100,AL=101,EL=102,IL=103,wL=104,RL=200,DL=201,PL=202,NL=203,ev=204,tv=205,UL=206,BL=207,OL=208,FL=209,kL=210,zL=211,HL=212,GL=213,VL=214,Yh=0,Zh=1,Kh=2,Dl=3,Jh=4,Qh=5,jh=6,$h=7,Lp=0,qL=1,WL=2,Hi=0,jc=1,$c=2,ed=3,oo=4,td=5,ad=6,nd=7;var av=300,lo=301,Zl=302,Cp=303,Tp=304,ln=1e3,Ui=1001,ep=1002,ka=1003,XL=1004;var id=1005;var un=1006,Ap=1007;var Ms=1008;var Mn=1009,nv=1010,iv=1011,Kl=1012,Ep=1013,bi=1014,di=1015,Xa=1016,Ip=1017,wp=1018,uo=1020,sv=35902,rv=35899,ov=1021,lv=1022,Li=1023,Ss=1026,bs=1027,Rp=1028,Dp=1029,gr=1030,Pp=1031;var Np=1033,sd=33776,rd=33777,od=33778,ld=33779,Up=35840,Bp=35841,Op=35842,Fp=35843,kp=36196,zp=37492,Hp=37496,Gp=37488,Vp=37489,ud=37490,qp=37491,Wp=37808,Xp=37809,Yp=37810,Zp=37811,Kp=37812,Jp=37813,Qp=37814,jp=37815,$p=37816,em=37817,tm=37818,am=37819,nm=37820,im=37821,sm=36492,rm=36494,om=36495,lm=36283,um=36284,cd=36285,cm=36286;var _c=2300,tp=2301,Wh=2302,Hx=2303,Gx=2400,Vx=2401,qx=2402;var YL=3200;var dd=0,ZL=1,Ls="",fa="srgb",Mc="srgb-linear",bc="linear",_t="srgb";var Xh=7680;var KL=519,JL=512,QL=513,jL=514,uv=515,$L=516,eC=517,cv=518,dv=519,fv=35044;var hv="300 es",li=2e3,Pl=2001;function KE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function JE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Lc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tC(){let t=Lc("canvas");return t.style.display="block",t}var Vb={},Nl=null;function Cc(...t){let e="THREE."+t.shift();Nl?Nl("log",e,...t):console.log(e,...t)}function aC(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=aC(t);let e="THREE."+t.shift();if(Nl)Nl("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function Ye(...t){t=aC(t);let e="THREE."+t.shift();if(Nl)Nl("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function vc(...t){let e=t.join(" ");e in Vb||(Vb[e]=!0,qe(...t))}function nC(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var iC={[Yh]:Yh,[Kh]:jh,[Jh]:Jh,[Dl]:Qh,[Zh]:Zh,[jh]:Kh,[$h]:$h,[Qh]:Dl},Bi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Qa=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qb=1234567,Sc=Math.PI/180,Ul=180/Math.PI;function xr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qa[t&255]+Qa[t>>8&255]+Qa[t>>16&255]+Qa[t>>24&255]+"-"+Qa[e&255]+Qa[e>>8&255]+"-"+Qa[e>>16&15|64]+Qa[e>>24&255]+"-"+Qa[a&63|128]+Qa[a>>8&255]+"-"+Qa[a>>16&255]+Qa[a>>24&255]+Qa[n&255]+Qa[n>>8&255]+Qa[n>>16&255]+Qa[n>>24&255]).toLowerCase()}function mt(t,e,a){return Math.max(e,Math.min(a,t))}function pv(t,e){return(t%e+e)%e}function QE(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function jE(t,e,a){return t!==e?(a-t)/(e-t):0}function yc(t,e,a){return(1-a)*t+a*e}function $E(t,e,a,n){return yc(t,e,1-Math.exp(-a*n))}function eI(t,e=1){return e-Math.abs(pv(t,e*2)-e)}function tI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function aI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function nI(t,e){return t+Math.floor(Math.random()*(e-t+1))}function iI(t,e){return t+Math.random()*(e-t)}function sI(t){return t*(.5-Math.random())}function rI(t){t!==void 0&&(qb=t);let e=qb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oI(t){return t*Sc}function lI(t){return t*Ul}function uI(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function cI(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function mv(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function dI(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),c=r((e+n)/2),p=s((e-n)/2),f=r((e-n)/2),h=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":t.set(o*c,l*p,l*f,o*u);break;case"YZY":t.set(l*f,o*c,l*p,o*u);break;case"ZXZ":t.set(l*p,l*f,o*c,o*u);break;case"XZX":t.set(o*c,l*g,l*h,o*u);break;case"YXY":t.set(l*h,o*c,l*g,o*u);break;case"ZYZ":t.set(l*g,l*h,o*c,o*u);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gv(t,e){if(e.constructor===Float32Array)return t;let a=dm(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function xv(t,e){if(e.constructor===Float32Array)return t;let a=dm(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}var fi={DEG2RAD:Sc,RAD2DEG:Ul,generateUUID:xr,clamp:mt,euclideanModulo:pv,mapLinear:QE,inverseLerp:jE,lerp:yc,damp:$E,pingpong:eI,smoothstep:tI,smootherstep:aI,randInt:nI,randFloat:iI,randFloatSpread:sI,seededRandom:rI,degToRad:oI,radToDeg:lI,isPowerOfTwo:uI,ceilPowerOfTwo:cI,floorPowerOfTwo:mv,setQuaternionFromProperEuler:dI,normalize:xv,denormalize:gv},Mv=class Mv{constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mv.prototype.isVector2=!0;var ze=Mv,Oi=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],c=n[i+2],p=n[i+3],f=s[r+0],h=s[r+1],g=s[r+2],S=s[r+3];if(p!==S||l!==f||u!==h||c!==g){let x=l*f+u*h+c*g+p*S;x<0&&(f=-f,h=-h,g=-g,S=-S,x=-x);let d=1-o;if(x<.9995){let m=Math.acos(x),_=Math.sin(m);d=Math.sin(d*m)/_,o=Math.sin(o*m)/_,l=l*d+f*o,u=u*d+h*o,c=c*d+g*o,p=p*d+S*o}else{l=l*d+f*o,u=u*d+h*o,c=c*d+g*o,p=p*d+S*o;let m=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=m,u*=m,c*=m,p*=m}}e[a]=l,e[a+1]=u,e[a+2]=c,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],c=n[i+3],p=s[r],f=s[r+1],h=s[r+2],g=s[r+3];return e[a]=o*g+c*p+l*h-u*f,e[a+1]=l*g+c*f+u*p-o*h,e[a+2]=u*g+c*h+o*f-l*p,e[a+3]=c*g-o*p-l*f-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(i/2),p=o(s/2),f=l(n/2),h=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=f*c*p+u*h*g,this._y=u*h*p-f*c*g,this._z=u*c*g+f*h*p,this._w=u*c*p-f*h*g;break;case"YXZ":this._x=f*c*p+u*h*g,this._y=u*h*p-f*c*g,this._z=u*c*g-f*h*p,this._w=u*c*p+f*h*g;break;case"ZXY":this._x=f*c*p-u*h*g,this._y=u*h*p+f*c*g,this._z=u*c*g+f*h*p,this._w=u*c*p-f*h*g;break;case"ZYX":this._x=f*c*p-u*h*g,this._y=u*h*p+f*c*g,this._z=u*c*g-f*h*p,this._w=u*c*p+f*h*g;break;case"YZX":this._x=f*c*p+u*h*g,this._y=u*h*p+f*c*g,this._z=u*c*g-f*h*p,this._w=u*c*p-f*h*g;break;case"XZY":this._x=f*c*p-u*h*g,this._y=u*h*p-f*c*g,this._z=u*c*g+f*h*p,this._w=u*c*p+f*h*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],c=a[6],p=a[10],f=n+o+p;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(c-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,c=a._w;return this._x=n*c+r*o+i*u-s*l,this._y=i*c+r*l+s*o-n*u,this._z=s*c+r*u+n*l-i*o,this._w=r*c-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,a=Math.sin(a*u)/c,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bv=class bv{constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(Wb.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(Wb.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),c=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*c,this.y=n+l*c+o*u-s*p,this.z=i+l*p+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sx.copy(this).projectOnVector(e),this.sub(Sx)}reflect(e){return this.sub(Sx.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bv.prototype.isVector3=!0;var H=bv,Sx=new H,Wb=new Oi,Lv=class Lv{constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=a,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],c=n[4],p=n[7],f=n[2],h=n[5],g=n[8],S=i[0],x=i[3],d=i[6],m=i[1],_=i[4],y=i[7],T=i[2],E=i[5],v=i[8];return s[0]=r*S+o*m+l*T,s[3]=r*x+o*_+l*E,s[6]=r*d+o*y+l*v,s[1]=u*S+c*m+p*T,s[4]=u*x+c*_+p*E,s[7]=u*d+c*y+p*v,s[2]=f*S+h*m+g*T,s[5]=f*x+h*_+g*E,s[8]=f*d+h*y+g*v,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return a*r*c-a*o*u-n*s*c+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=c*r-o*u,f=o*l-c*s,h=u*s-r*l,g=a*p+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(i*u-c*n)*S,e[2]=(o*n-i*r)*S,e[3]=f*S,e[4]=(c*a-i*l)*S,e[5]=(i*s-o*a)*S,e[6]=h*S,e[7]=(n*l-u*a)*S,e[8]=(r*a-n*s)*S,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return vc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yx.makeScale(e,a)),this}rotate(e){return vc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yx.makeRotation(-e)),this}translate(e,a){return vc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yx.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lv.prototype.isMatrix3=!0;var $e=Lv,yx=new $e,Xb=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yb=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fI(){let t={enabled:!0,workingColorSpace:Mc,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===_t&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_t&&(i.r=Rl(i.r),i.g=Rl(i.g),i.b=Rl(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ls?bc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[Mc]:{primaries:e,whitePoint:n,transfer:bc,toXYZ:Xb,fromXYZ:Yb,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:fa},outputColorSpaceConfig:{drawingBufferColorSpace:fa}},[fa]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Xb,fromXYZ:Yb,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:fa}}}),t}var ut=fI();function vs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Rl(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var hl,ap=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hl===void 0&&(hl=Lc("canvas")),hl.width=e.width,hl.height=e.height;let i=hl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hl}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Lc("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=vs(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(vs(a[n]/255)*255):a[n]=vs(a[n]);return{data:a,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hI=0,Bl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hI++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(_x(i[r].image)):s.push(_x(i[r]))}else s=_x(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function _x(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ap.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var pI=0,Mx=new H,cn=class t extends Bi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Ui,i=Ui,s=un,r=Ms,o=Li,l=Mn,u=t.DEFAULT_ANISOTROPY,c=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pI++}),this.uuid=xr(),this.name="",this.source=new Bl(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mx).x}get height(){return this.source.getSize(Mx).y}get depth(){return this.source.getSize(Mx).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){qe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){qe(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case ep:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case ep:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=av;cn.DEFAULT_ANISOTROPY=1;var Cv=class Cv{constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],c=l[4],p=l[8],f=l[1],h=l[5],g=l[9],S=l[2],x=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(p-S)<.01&&Math.abs(g-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+S)<.1&&Math.abs(g+x)<.1&&Math.abs(u+h+d-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let _=(u+1)/2,y=(h+1)/2,T=(d+1)/2,E=(c+f)/4,v=(p+S)/4,C=(g+x)/4;return _>y&&_>T?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=v/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=v/s,i=C/s),this.set(n,i,s,a),this}let m=Math.sqrt((x-g)*(x-g)+(p-S)*(p-S)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(x-g)/m,this.y=(p-S)/m,this.z=(f-c)/m,this.w=Math.acos((u+h+d-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this.w=mt(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this.w=mt(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cv.prototype.isVector4=!0;var $t=Cv,np=class extends Bi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new $t(0,0,e,a),this.scissorTest=!1,this.viewport=new $t(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new cn({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Bl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class extends np{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Tc=class extends cn{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=ka,this.minFilter=ka,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ip=class extends cn{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=ka,this.minFilter=ka,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mp=class Mp{constructor(e,a,n,i,s,r,o,l,u,c,p,f,h,g,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,c,p,f,h,g,S,x)}set(e,a,n,i,s,r,o,l,u,c,p,f,h,g,S,x){let d=this.elements;return d[0]=e,d[4]=a,d[8]=n,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=p,d[14]=f,d[3]=h,d[7]=g,d[11]=S,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mp().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/pl.setFromMatrixColumn(e,0).length(),s=1/pl.setFromMatrixColumn(e,1).length(),r=1/pl.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let f=r*c,h=r*p,g=o*c,S=o*p;a[0]=l*c,a[4]=-l*p,a[8]=u,a[1]=h+g*u,a[5]=f-S*u,a[9]=-o*l,a[2]=S-f*u,a[6]=g+h*u,a[10]=r*l}else if(e.order==="YXZ"){let f=l*c,h=l*p,g=u*c,S=u*p;a[0]=f+S*o,a[4]=g*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*c,a[9]=-o,a[2]=h*o-g,a[6]=S+f*o,a[10]=r*l}else if(e.order==="ZXY"){let f=l*c,h=l*p,g=u*c,S=u*p;a[0]=f-S*o,a[4]=-r*p,a[8]=g+h*o,a[1]=h+g*o,a[5]=r*c,a[9]=S-f*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let f=r*c,h=r*p,g=o*c,S=o*p;a[0]=l*c,a[4]=g*u-h,a[8]=f*u+S,a[1]=l*p,a[5]=S*u+f,a[9]=h*u-g,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let f=r*l,h=r*u,g=o*l,S=o*u;a[0]=l*c,a[4]=S-f*p,a[8]=g*p+h,a[1]=p,a[5]=r*c,a[9]=-o*c,a[2]=-u*c,a[6]=h*p+g,a[10]=f-S*p}else if(e.order==="XZY"){let f=r*l,h=r*u,g=o*l,S=o*u;a[0]=l*c,a[4]=-p,a[8]=u*c,a[1]=f*p+S,a[5]=r*c,a[9]=h*p-g,a[2]=g*p-h,a[6]=o*c,a[10]=S*p+f}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mI,e,gI)}lookAt(e,a,n){let i=this.elements;return Fn.subVectors(e,a),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ir.crossVectors(n,Fn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ir.crossVectors(n,Fn)),ir.normalize(),xh.crossVectors(Fn,ir),i[0]=ir.x,i[4]=xh.x,i[8]=Fn.x,i[1]=ir.y,i[5]=xh.y,i[9]=Fn.y,i[2]=ir.z,i[6]=xh.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],c=n[1],p=n[5],f=n[9],h=n[13],g=n[2],S=n[6],x=n[10],d=n[14],m=n[3],_=n[7],y=n[11],T=n[15],E=i[0],v=i[4],C=i[8],U=i[12],D=i[1],B=i[5],G=i[9],K=i[13],N=i[2],V=i[6],j=i[10],X=i[14],oe=i[3],Y=i[7],ae=i[11],le=i[15];return s[0]=r*E+o*D+l*N+u*oe,s[4]=r*v+o*B+l*V+u*Y,s[8]=r*C+o*G+l*j+u*ae,s[12]=r*U+o*K+l*X+u*le,s[1]=c*E+p*D+f*N+h*oe,s[5]=c*v+p*B+f*V+h*Y,s[9]=c*C+p*G+f*j+h*ae,s[13]=c*U+p*K+f*X+h*le,s[2]=g*E+S*D+x*N+d*oe,s[6]=g*v+S*B+x*V+d*Y,s[10]=g*C+S*G+x*j+d*ae,s[14]=g*U+S*K+x*X+d*le,s[3]=m*E+_*D+y*N+T*oe,s[7]=m*v+_*B+y*V+T*Y,s[11]=m*C+_*G+y*j+T*ae,s[15]=m*U+_*K+y*X+T*le,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],p=e[6],f=e[10],h=e[14],g=e[3],S=e[7],x=e[11],d=e[15],m=l*h-u*f,_=o*h-u*p,y=o*f-l*p,T=r*h-u*c,E=r*f-l*c,v=r*p-o*c;return a*(S*m-x*_+d*y)-n*(g*m-x*T+d*E)+i*(g*_-S*T+d*v)-s*(g*y-S*E+x*v)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return a*(r*c-o*u)-n*(s*c-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=e[9],f=e[10],h=e[11],g=e[12],S=e[13],x=e[14],d=e[15],m=a*o-n*r,_=a*l-i*r,y=a*u-s*r,T=n*l-i*o,E=n*u-s*o,v=i*u-s*l,C=c*S-p*g,U=c*x-f*g,D=c*d-h*g,B=p*x-f*S,G=p*d-h*S,K=f*d-h*x,N=m*K-_*G+y*B+T*D-E*U+v*C;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return e[0]=(o*K-l*G+u*B)*V,e[1]=(i*G-n*K-s*B)*V,e[2]=(S*v-x*E+d*T)*V,e[3]=(f*E-p*v-h*T)*V,e[4]=(l*D-r*K-u*U)*V,e[5]=(a*K-i*D+s*U)*V,e[6]=(x*y-g*v-d*_)*V,e[7]=(c*v-f*y+h*_)*V,e[8]=(r*G-o*D+u*C)*V,e[9]=(n*D-a*G-s*C)*V,e[10]=(g*E-S*y+d*m)*V,e[11]=(p*y-c*E-h*m)*V,e[12]=(o*U-r*B-l*C)*V,e[13]=(a*B-n*U+i*C)*V,e[14]=(S*_-g*T-x*m)*V,e[15]=(c*T-p*_+f*m)*V,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,c*o+n,c*l-i*r,0,u*l-i*o,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,c=r+r,p=o+o,f=s*u,h=s*c,g=s*p,S=r*c,x=r*p,d=o*p,m=l*u,_=l*c,y=l*p,T=n.x,E=n.y,v=n.z;return i[0]=(1-(S+d))*T,i[1]=(h+y)*T,i[2]=(g-_)*T,i[3]=0,i[4]=(h-y)*E,i[5]=(1-(f+d))*E,i[6]=(x+m)*E,i[7]=0,i[8]=(g+_)*v,i[9]=(x-m)*v,i[10]=(1-(f+S))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=pl.set(i[0],i[1],i[2]).length(),o=pl.set(i[4],i[5],i[6]).length(),l=pl.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Si.copy(this);let u=1/r,c=1/o,p=1/l;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=p,Si.elements[9]*=p,Si.elements[10]*=p,a.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=li,l=!1){let u=this.elements,c=2*s/(a-e),p=2*s/(n-i),f=(a+e)/(a-e),h=(n+i)/(n-i),g,S;if(l)g=s/(r-s),S=r*s/(r-s);else if(o===li)g=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===Pl)g=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=li,l=!1){let u=this.elements,c=2/(a-e),p=2/(n-i),f=-(a+e)/(a-e),h=-(n+i)/(n-i),g,S;if(l)g=1/(r-s),S=r/(r-s);else if(o===li)g=-2/(r-s),S=-(r+s)/(r-s);else if(o===Pl)g=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}};Mp.prototype.isMatrix4=!0;var At=Mp,pl=new H,Si=new At,mI=new H(0,0,0),gI=new H(1,1,1),ir=new H,xh=new H,Fn=new H,Zb=new At,Kb=new Oi,Fi=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],c=i[9],p=i[2],f=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-mt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return Zb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zb,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Kb.setFromEuler(this),this.setFromQuaternion(Kb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xI=0,Jb=new H,ml=new Oi,fs=new At,vh=new H,lc=new H,vI=new H,SI=new Oi,Qb=new H(1,0,0),jb=new H(0,1,0),$b=new H(0,0,1),eL={type:"added"},yI={type:"removed"},gl={type:"childadded",child:null},bx={type:"childremoved",child:null},ha=class t extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xI++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new H,a=new Fi,n=new Oi,i=new H(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new $e}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return ml.setFromAxisAngle(e,a),this.quaternion.multiply(ml),this}rotateOnWorldAxis(e,a){return ml.setFromAxisAngle(e,a),this.quaternion.premultiply(ml),this}rotateX(e){return this.rotateOnAxis(Qb,e)}rotateY(e){return this.rotateOnAxis(jb,e)}rotateZ(e){return this.rotateOnAxis($b,e)}translateOnAxis(e,a){return Jb.copy(e).applyQuaternion(this.quaternion),this.position.add(Jb.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Qb,e)}translateY(e){return this.translateOnAxis(jb,e)}translateZ(e){return this.translateOnAxis($b,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?vh.copy(e):vh.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),lc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(lc,vh,this.up):fs.lookAt(vh,lc,this.up),this.quaternion.setFromRotationMatrix(fs),i&&(fs.extractRotation(i.matrixWorld),ml.setFromRotationMatrix(fs),this.quaternion.premultiply(ml.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eL),gl.child=e,this.dispatchEvent(gl),gl.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(yI),bx.child=e,this.dispatchEvent(bx),bx.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eL),gl.child=e,this.dispatchEvent(gl),gl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,e,vI),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,SI,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),p=r(e.shapes),f=r(e.skeletons),h=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ha.DEFAULT_UP=new H(0,1,0);ha.DEFAULT_MATRIX_AUTO_UPDATE=!0;ha.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fa=class extends ha{constructor(){super(),this.isGroup=!0,this.type="Group"}},_I={type:"move"},Fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let S of e.hand.values()){let x=a.getJointPose(S,n),d=this._getHandJoint(u,S);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=c.position.distanceTo(p.position),h=.02,g=.005;u.inputState.pinching&&f>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_I)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Fa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},sC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Sh={h:0,s:0,l:0};function Lx(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Ve=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=fa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=ut.workingColorSpace){return this.r=e,this.g=a,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=ut.workingColorSpace){if(e=pv(e,1),a=mt(a,0,1),n=mt(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Lx(r,s,e+1/3),this.g=Lx(r,s,e),this.b=Lx(r,s,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,a=fa){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=fa){let n=sC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Rl(e.r),this.g=Rl(e.g),this.b=Rl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fa){return ut.workingToColorSpace(ja.copy(this),e),Math.round(mt(ja.r*255,0,255))*65536+Math.round(mt(ja.g*255,0,255))*256+Math.round(mt(ja.b*255,0,255))}getHexString(e=fa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=ut.workingColorSpace){ut.workingToColorSpace(ja.copy(this),a);let n=ja.r,i=ja.g,s=ja.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=c<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,a=ut.workingColorSpace){return ut.workingToColorSpace(ja.copy(this),a),e.r=ja.r,e.g=ja.g,e.b=ja.b,e}getStyle(e=fa){ut.workingToColorSpace(ja.copy(this),e);let a=ja.r,n=ja.g,i=ja.b;return e!==fa?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+a,sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(sr),e.getHSL(Sh);let n=yc(sr.h,Sh.h,a),i=yc(sr.s,Sh.s,a),s=yc(sr.l,Sh.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ja=new Ve;Ve.NAMES=sC;var Ac=class t{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=a}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends ha{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},yi=new H,hs=new H,Cx=new H,ps=new H,xl=new H,vl=new H,tL=new H,Tx=new H,Ax=new H,Ex=new H,Ix=new $t,wx=new $t,Rx=new $t,xs=class t{constructor(e=new H,a=new H,n=new H){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),yi.subVectors(e,a),i.cross(yi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){yi.subVectors(i,a),hs.subVectors(n,a),Cx.subVectors(e,a);let r=yi.dot(yi),o=yi.dot(hs),l=yi.dot(Cx),u=hs.dot(hs),c=hs.dot(Cx),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let f=1/p,h=(u*l-o*c)*f,g=(r*c-o*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ps.x),l.addScaledVector(r,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Ix.setScalar(0),wx.setScalar(0),Rx.setScalar(0),Ix.fromBufferAttribute(e,a),wx.fromBufferAttribute(e,n),Rx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ix,s.x),r.addScaledVector(wx,s.y),r.addScaledVector(Rx,s.z),r}static isFrontFacing(e,a,n,i){return yi.subVectors(n,a),hs.subVectors(e,a),yi.cross(hs).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),yi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;xl.subVectors(i,n),vl.subVectors(s,n),Tx.subVectors(e,n);let l=xl.dot(Tx),u=vl.dot(Tx);if(l<=0&&u<=0)return a.copy(n);Ax.subVectors(e,i);let c=xl.dot(Ax),p=vl.dot(Ax);if(c>=0&&p<=c)return a.copy(i);let f=l*p-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),a.copy(n).addScaledVector(xl,r);Ex.subVectors(e,s);let h=xl.dot(Ex),g=vl.dot(Ex);if(g>=0&&h<=g)return a.copy(s);let S=h*u-l*g;if(S<=0&&u>=0&&g<=0)return o=u/(u-g),a.copy(n).addScaledVector(vl,o);let x=c*g-h*p;if(x<=0&&p-c>=0&&h-g>=0)return tL.subVectors(s,i),o=(p-c)/(p-c+(h-g)),a.copy(i).addScaledVector(tL,o);let d=1/(x+S+f);return r=S*d,o=f*d,a.copy(n).addScaledVector(xl,r).addScaledVector(vl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new H(1/0,1/0,1/0),a=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(_i.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(_i.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=_i.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_i):_i.fromBufferAttribute(s,r),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yh.copy(n.boundingBox)),yh.applyMatrix4(e.matrixWorld),this.union(yh)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uc),_h.subVectors(this.max,uc),Sl.subVectors(e.a,uc),yl.subVectors(e.b,uc),_l.subVectors(e.c,uc),rr.subVectors(yl,Sl),or.subVectors(_l,yl),Qr.subVectors(Sl,_l);let a=[0,-rr.z,rr.y,0,-or.z,or.y,0,-Qr.z,Qr.y,rr.z,0,-rr.x,or.z,0,-or.x,Qr.z,0,-Qr.x,-rr.y,rr.x,0,-or.y,or.x,0,-Qr.y,Qr.x,0];return!Dx(a,Sl,yl,_l,_h)||(a=[1,0,0,0,1,0,0,0,1],!Dx(a,Sl,yl,_l,_h))?!1:(Mh.crossVectors(rr,or),a=[Mh.x,Mh.y,Mh.z],Dx(a,Sl,yl,_l,_h))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new H,new H,new H,new H,new H,new H,new H,new H],_i=new H,yh=new ki,Sl=new H,yl=new H,_l=new H,rr=new H,or=new H,Qr=new H,uc=new H,_h=new H,Mh=new H,jr=new H;function Dx(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){jr.fromArray(t,s);let o=i.x*Math.abs(jr.x)+i.y*Math.abs(jr.y)+i.z*Math.abs(jr.z),l=e.dot(jr),u=a.dot(jr),c=n.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var _a=new H,bh=new ze,MI=0,yn=class extends Bi{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MI++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=fv,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?dm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)bh.fromBufferAttribute(this,a),bh.applyMatrix3(e),this.setXY(a,bh.x,bh.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)_a.fromBufferAttribute(this,a),_a.applyMatrix3(e),this.setXYZ(a,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)_a.fromBufferAttribute(this,a),_a.applyMatrix4(e),this.setXYZ(a,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)_a.fromBufferAttribute(this,a),_a.applyNormalMatrix(e),this.setXYZ(a,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)_a.fromBufferAttribute(this,a),_a.transformDirection(e),this.setXYZ(a,_a.x,_a.y,_a.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):gv(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):xv(e,this.array)}};var Ec=class extends yn{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var Ic=class extends yn{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var Zt=class extends yn{constructor(e,a,n){super(new Float32Array(e),a,n)}},bI=new ki,cc=new H,Px=new H,zi=class{constructor(e=new H,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):bI.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cc.subVectors(e,this.center);let a=cc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(cc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Px.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cc.copy(e.center).add(Px)),this.expandByPoint(cc.copy(e.center).sub(Px))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},LI=0,oi=new At,Nx=new ha,Ml=new H,kn=new ki,dc=new ki,Oa=new H,Ia=class t extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LI++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(KE(e)?Ic:Ec)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,a,n){return oi.makeTranslation(e,a,n),this.applyMatrix4(oi),this}scale(e,a,n){return oi.makeScale(e,a,n),this.applyMatrix4(oi),this}lookAt(e){return Nx.lookAt(e),Nx.updateMatrix(),this.applyMatrix4(Nx.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ml).negate(),this.translate(Ml.x,Ml.y,Ml.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(Oa.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Oa),Oa.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];dc.setFromBufferAttribute(o),this.morphTargetsRelative?(Oa.addVectors(kn.min,dc.min),kn.expandByPoint(Oa),Oa.addVectors(kn.max,dc.max),kn.expandByPoint(Oa)):(kn.expandByPoint(dc.min),kn.expandByPoint(dc.max))}kn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Oa.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Oa));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Oa.fromBufferAttribute(o,u),l&&(Ml.fromBufferAttribute(e,u),Oa.add(Ml)),i=Math.max(i,n.distanceToSquared(Oa))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new H,l[U]=new H;let c=new H,p=new H,f=new H,h=new ze,g=new ze,S=new ze,x=new H,d=new H;function m(U,D,B){u[U]=u[D]=u[B]=1,c.fromBufferAttribute(n,U),p.fromBufferAttribute(n,D),f.fromBufferAttribute(n,B),h.fromBufferAttribute(s,U),g.fromBufferAttribute(s,D),S.fromBufferAttribute(s,B),p.sub(c),f.sub(c),g.sub(h),S.sub(h);let G=1/(g.x*S.y-S.x*g.y);isFinite(G)&&(x.copy(p).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(G),d.copy(f).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(G),o[U].add(x),o[D].add(x),o[B].add(x),l[U].add(d),l[D].add(d),l[B].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,D=_.length;U<D;++U){let B=_[U],G=B.start,K=B.count;for(let N=G,V=G+K;N<V;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new H,T=new H,E=new H,v=new H;function C(U){E.fromBufferAttribute(i,U),v.copy(E);let D=o[U];y.copy(D),y.sub(E.multiplyScalar(E.dot(D))).normalize(),T.crossVectors(v,D);let G=T.dot(l[U])<0?-1:1;r.setXYZW(U,y.x,y.y,y.z,G)}for(let U=0,D=n.count;U<D;++U)u[U]&&C(U);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new yn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new H,s=new H,r=new H,o=new H,l=new H,u=new H,c=new H,p=new H;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),S=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(a,g),s.fromBufferAttribute(a,S),r.fromBufferAttribute(a,x),c.subVectors(r,s),p.subVectors(i,s),c.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),o.add(c),l.add(c),u.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,h=a.count;f<h;f+=3)i.fromBufferAttribute(a,f+0),s.fromBufferAttribute(a,f+1),r.fromBufferAttribute(a,f+2),c.subVectors(r,s),p.subVectors(i,s),c.cross(p),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Oa.fromBufferAttribute(e,a),Oa.normalize(),e.setXYZ(a,Oa.x,Oa.y,Oa.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,p=o.normalized,f=new u.constructor(l.length*c),h=0,g=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?h=l[S]*o.data.stride+o.offset:h=l[S]*c;for(let d=0;d<c;d++)f[g++]=u[h++]}return new yn(f,c,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,p=u.length;c<p;c++){let f=u[c],h=e(f,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,f=u.length;p<f;p++){let h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(a))}let s=e.morphAttributes;for(let u in s){let c=[],p=s[u];for(let f=0,h=p.length;f<h;f++)c.push(p[f].clone(a));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sp=class{constructor(e,a){this.isInterleavedBuffer=!0,this.array=e,this.stride=a,this.count=e!==void 0?e.length/a:0,this.usage=fv,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,a,n){e*=this.stride,n*=a.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=a.array[n+i];return this}set(e,a=0){return this.array.set(e,a),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=aL(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[a]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=aL(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:a,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function aL(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=xr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var on=new H,wc=class t{constructor(e,a,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=a,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?dm(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let a=0,n=this.data.count;a<n;a++)on.fromBufferAttribute(this,a),on.applyMatrix4(e),this.setXYZ(a,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)on.fromBufferAttribute(this,a),on.applyNormalMatrix(e),this.setXYZ(a,on.x,on.y,on.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)on.fromBufferAttribute(this,a),on.transformDirection(e),this.setXYZ(a,on.x,on.y,on.z);return this}getComponent(e,a){let n=this.array[e*this.data.stride+this.offset+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+a]=n,this}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset]=a,this}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+1]=a,this}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+2]=a,this}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+3]=a,this}getX(e){let a=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(a=this._denormalize(a)),a}getY(e){let a=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(a=this._denormalize(a)),a}getZ(e){let a=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(a=this._denormalize(a)),a}getW(e){let a=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(a=this._denormalize(a)),a}setXY(e,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.data.array[e+0]=a,this.data.array[e+1]=n,this}setXYZ(e,a,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Cc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return new yn(new this.array.constructor(a),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):gv(e,this.data.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):xv(e,this.data.array)}},Ux=new H,CI=new H,TI=new $e,Mi=class{constructor(e=new H(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Ux.subVectors(n,a).cross(CI.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(Ux),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||TI.getNormalMatrix(e),i=this.coplanarPoint(Ux).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},AI=0,ui=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AI++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Yl,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ev,this.blendDst=tv,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=KL,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xh,this.stencilZFail=Xh,this.stencilZPass=Xh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){qe(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){qe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ao=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bl,fc=new H,Ll=new H,Cl=new H,Tl=new ze,hc=new ze,rC=new At,Lh=new H,pc=new H,Ch=new H,nL=new ze,Bx=new ze,iL=new ze,kl=class extends ha{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",bl===void 0){bl=new Ia;let a=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sp(a,5);bl.setIndex([0,1,2,0,2,3]),bl.setAttribute("position",new wc(n,3,0,!1)),bl.setAttribute("uv",new wc(n,2,3,!1))}this.geometry=bl,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,a){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ll.setFromMatrixScale(this.matrixWorld),rC.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ll.multiplyScalar(-Cl.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let r=this.center;Th(Lh.set(-.5,-.5,0),Cl,r,Ll,i,s),Th(pc.set(.5,-.5,0),Cl,r,Ll,i,s),Th(Ch.set(.5,.5,0),Cl,r,Ll,i,s),nL.set(0,0),Bx.set(1,0),iL.set(1,1);let o=e.ray.intersectTriangle(Lh,pc,Ch,!1,fc);if(o===null&&(Th(pc.set(-.5,.5,0),Cl,r,Ll,i,s),Bx.set(0,1),o=e.ray.intersectTriangle(Lh,Ch,pc,!1,fc),o===null))return;let l=e.ray.origin.distanceTo(fc);l<e.near||l>e.far||a.push({distance:l,point:fc.clone(),uv:xs.getInterpolation(fc,Lh,pc,Ch,nL,Bx,iL,new ze),face:null,object:this})}copy(e,a){return super.copy(e,a),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let a=super.toJSON(e);return a.object.center=this.center.toArray(),a}};function Th(t,e,a,n,i,s){Tl.subVectors(t,a).addScalar(.5).multiply(n),i!==void 0?(hc.x=s*Tl.x-i*Tl.y,hc.y=i*Tl.x+s*Tl.y):hc.copy(Tl),t.copy(e),t.x+=hc.x,t.y+=hc.y,t.applyMatrix4(rC)}var gs=new H,Ox=new H,Ah=new H,Eh=new H,no=class{constructor(e=new H,a=new H(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=gs.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,a),gs.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Ox.copy(e).add(a).multiplyScalar(.5),Ah.copy(a).sub(e).normalize(),Eh.copy(this.origin).sub(Ox);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Ah),o=Eh.dot(this.direction),l=-Eh.dot(Ah),u=Eh.lengthSq(),c=Math.abs(1-r*r),p,f,h,g;if(c>0)if(p=r*l-o,f=r*o-l,g=s*c,p>=0)if(f>=-g)if(f<=g){let S=1/c;p*=S,f*=S,h=p*(p+r*f+2*o)+f*(r*p+f+2*l)+u}else f=s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;else f<=-g?(p=Math.max(0,-(-r*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+u):f<=g?(p=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+u):(p=Math.max(0,-(r*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+u);else f=r>0?-s:s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Ox).addScaledVector(Ah,f),h}intersectSphere(e,a){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),i=gs.dot(gs)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,p=e.x-r.x,f=e.y-r.y,h=e.z-r.z,g=a.x-r.x,S=a.y-r.y,x=a.z-r.z,d=n.x-r.x,m=n.y-r.y,_=n.z-r.z,y=Math.abs(l),T=Math.abs(u),E=Math.abs(c),v,C,U,D,B,G,K,N,V,j,X,oe;if(y>=T&&y>=E?(U=l,G=p,V=g,oe=d,l>=0?(v=u,C=c,D=f,B=h,K=S,N=x,j=m,X=_):(v=c,C=u,D=h,B=f,K=x,N=S,j=_,X=m)):T>=E?(U=u,G=f,V=S,oe=m,u>=0?(v=c,C=l,D=h,B=p,K=x,N=g,j=_,X=d):(v=l,C=c,D=p,B=h,K=g,N=x,j=d,X=_)):(U=c,G=h,V=x,oe=_,c>=0?(v=l,C=u,D=p,B=f,K=g,N=S,j=d,X=m):(v=u,C=l,D=f,B=p,K=S,N=g,j=m,X=d)),U===0)return null;let Y=v/U,ae=C/U,le=1/U,Pe=D-Y*G,Xe=B-ae*G,te=K-Y*V,Me=N-ae*V,Ee=j-Y*oe,He=X-ae*oe,be=Ee*Me-He*te,Le=Pe*He-Xe*Ee,ke=te*Xe-Me*Pe;if(i){if(be<0||Le<0||ke<0)return null}else if((be<0||Le<0||ke<0)&&(be>0||Le>0||ke>0))return null;let Ne=be+Le+ke;if(Ne===0)return null;let xt=le*(be*G+Le*V+ke*oe);return(Ne>0?xt<0:xt>0)?null:this.at(xt/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sL=new At,$r=new no,Ih=new zi,rL=new H,wh=new H,Rh=new H,Dh=new H,Fx=new H,Ph=new H,oL=new H,Nh=new H,Et=class extends ha{constructor(e=new Ia,a=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ph.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=o[l],p=s[l];c!==0&&(Fx.fromBufferAttribute(p,e),r?Ph.addScaledVector(Fx,c):Ph.addScaledVector(Fx.sub(a),c))}a.add(Ph)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ih.copy(n.boundingSphere),Ih.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(Ih.containsPoint($r.origin)===!1&&($r.intersectSphere(Ih,rL)===null||$r.origin.distanceToSquared(rL)>(e.far-e.near)**2))&&(sL.copy(s).invert(),$r.copy(e.ray).applyMatrix4(sL),!(n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,$r)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,p=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,S=f.length;g<S;g++){let x=f[g],d=r[x.materialIndex],m=Math.max(x.start,h.start),_=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let y=m,T=_;y<T;y+=3){let E=o.getX(y),v=o.getX(y+1),C=o.getX(y+2);i=Uh(this,d,e,n,u,c,p,E,v,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,a.push(i))}}else{let g=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let x=g,d=S;x<d;x+=3){let m=o.getX(x),_=o.getX(x+1),y=o.getX(x+2);i=Uh(this,r,e,n,u,c,p,m,_,y),i&&(i.faceIndex=Math.floor(x/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,S=f.length;g<S;g++){let x=f[g],d=r[x.materialIndex],m=Math.max(x.start,h.start),_=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let y=m,T=_;y<T;y+=3){let E=y,v=y+1,C=y+2;i=Uh(this,d,e,n,u,c,p,E,v,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,a.push(i))}}else{let g=Math.max(0,h.start),S=Math.min(l.count,h.start+h.count);for(let x=g,d=S;x<d;x+=3){let m=x,_=x+1,y=x+2;i=Uh(this,r,e,n,u,c,p,m,_,y),i&&(i.faceIndex=Math.floor(x/3),a.push(i))}}}};function EI(t,e,a,n,i,s,r,o){let l;if(e.side===wa?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===mr,o),l===null)return null;Nh.copy(o),Nh.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Nh);return u<a.near||u>a.far?null:{distance:u,point:Nh.clone(),object:t}}function Uh(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,wh),t.getVertexPosition(l,Rh),t.getVertexPosition(u,Dh);let c=EI(t,e,a,n,wh,Rh,Dh,oL);if(c){let p=new H;xs.getBarycoord(oL,wh,Rh,Dh,p),i&&(c.uv=xs.getInterpolatedAttribute(i,o,l,u,p,new ze)),s&&(c.uv1=xs.getInterpolatedAttribute(s,o,l,u,p,new ze)),r&&(c.normal=xs.getInterpolatedAttribute(r,o,l,u,p,new H),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new H,materialIndex:0};xs.getNormal(wh,Rh,Dh,f.normal),c.face=f,c.barycoord=p}return c}var Rc=class extends cn{constructor(e=null,a=1,n=1,i,s,r,o,l,u=ka,c=ka,p,f){super(null,r,o,l,u,c,i,s,p,f),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dc=class extends yn{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Al=new At,lL=new At,Bh=[],uL=new ki,II=new At,mc=new Et,gc=new zi,Pc=class extends Et{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,II)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Al),uL.copy(e.boundingBox).applyMatrix4(Al),this.boundingBox.union(uL)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Al),gc.copy(e.boundingSphere).applyMatrix4(Al),this.boundingSphere.union(gc)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,a){return this.instanceColor===null?a.setRGB(1,1,1):a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){return a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(mc.geometry=this.geometry,mc.material=this.material,mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(n),e.ray.intersectsSphere(gc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Al),lL.multiplyMatrices(n,Al),mc.matrixWorld=lL,mc.raycast(e,Bh);for(let r=0,o=Bh.length;r<o;r++){let l=Bh[r];l.instanceId=s,l.object=this,a.push(l)}Bh.length=0}}setColorAt(e,a){return this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,a){return a.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(i*this.count),i,this.count,Rp,di));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eo=new zi,wI=new ze(.5,.5),Oh=new H,ur=class{constructor(e=new Mi,a=new Mi,n=new Mi,i=new Mi,s=new Mi,r=new Mi){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=li,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],p=s[5],f=s[6],h=s[7],g=s[8],S=s[9],x=s[10],d=s[11],m=s[12],_=s[13],y=s[14],T=s[15];if(i[0].setComponents(u-r,h-c,d-g,T-m).normalize(),i[1].setComponents(u+r,h+c,d+g,T+m).normalize(),i[2].setComponents(u+o,h+p,d+S,T+_).normalize(),i[3].setComponents(u-o,h-p,d-S,T-_).normalize(),n)i[4].setComponents(l,f,x,y).normalize(),i[5].setComponents(u-l,h-f,d-x,T-y).normalize();else if(i[4].setComponents(u-l,h-f,d-x,T-y).normalize(),a===li)i[5].setComponents(u+l,h+f,d+x,T+y).normalize();else if(a===Pl)i[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),eo.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){eo.center.set(0,0,0);let a=wI.distanceTo(e.center);return eo.radius=.7071067811865476+a,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Oh.x=i.normal.x>0?e.max.x:e.min.x,Oh.y=i.normal.y>0?e.max.y:e.min.y,Oh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oh)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cL=new At,rp=class t{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];cL.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ur),n[i].setFromProjectionMatrix(cL,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new ur),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}};var zl=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},op=new H,lp=new H,dL=new At,xc=new no,Fh=new zi,kx=new H,fL=new H,Nc=class extends ha{constructor(e=new Ia,a=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)op.fromBufferAttribute(a,i-1),lp.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=op.distanceTo(lp);e.setAttribute("lineDistance",new Zt(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fh.copy(n.boundingSphere),Fh.applyMatrix4(i),Fh.radius+=s,e.ray.intersectsSphere(Fh)===!1)return;dL.copy(i).invert(),xc.copy(e.ray).applyMatrix4(dL);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let S=h,x=g-1;S<x;S+=u){let d=c.getX(S),m=c.getX(S+1),_=kh(this,e,xc,l,d,m,S);_&&a.push(_)}if(this.isLineLoop){let S=c.getX(g-1),x=c.getX(h),d=kh(this,e,xc,l,S,x,g-1);d&&a.push(d)}}else{let h=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let S=h,x=g-1;S<x;S+=u){let d=kh(this,e,xc,l,S,S+1,S);d&&a.push(d)}if(this.isLineLoop){let S=kh(this,e,xc,l,g-1,h,g-1);S&&a.push(S)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function kh(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(op.fromBufferAttribute(o,i),lp.fromBufferAttribute(o,s),a.distanceSqToSegment(op,lp,kx,fL)>n)return;kx.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(kx);if(!(u<e.near||u>e.far))return{distance:u,point:fL.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var Hl=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hL=new At,Wx=new no,zh=new zi,Hh=new H,Uc=class extends ha{constructor(e=new Ia,a=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(i),zh.radius+=s,e.ray.intersectsSphere(zh)===!1)return;hL.copy(i).invert(),Wx.copy(e.ray).applyMatrix4(hL);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let f=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let g=f,S=h;g<S;g++){let x=u.getX(g);Hh.fromBufferAttribute(p,x),pL(Hh,x,l,i,e,a,this)}}else{let f=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let g=f,S=h;g<S;g++)Hh.fromBufferAttribute(p,g),pL(Hh,g,l,i,e,a,this)}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function pL(t,e,a,n,i,s,r){let o=Wx.distanceSqToPoint(t);if(o<a){let l=new H;Wx.closestPointToPoint(t,l),l.applyMatrix4(n);let u=i.ray.origin.distanceTo(l);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Bc=class extends cn{constructor(e=[],a=lo,n,i,s,r,o,l,u,c){super(e,a,n,i,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends cn{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends cn{constructor(e,a,n=bi,i,s,r,o=ka,l=ka,u,c=Ss,p=1){if(c!==Ss&&c!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:a,depth:p};super(f,i,s,r,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},Oc=class extends ys{constructor(e,a=bi,n=lo,i,s,r=ka,o=ka,l,u=Ss){let c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fc=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hn=class t extends Ia{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],p=[],f=0,h=0;g("z","y","x",-1,-1,n,a,e,r,s,0),g("z","y","x",1,-1,n,a,-e,r,s,1),g("x","z","y",1,1,e,n,a,i,r,2),g("x","z","y",1,-1,e,n,-a,i,r,3),g("x","y","z",1,-1,e,a,n,i,s,4),g("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(p,2));function g(S,x,d,m,_,y,T,E,v,C,U){let D=y/v,B=T/C,G=y/2,K=T/2,N=E/2,V=v+1,j=C+1,X=0,oe=0,Y=new H;for(let ae=0;ae<j;ae++){let le=ae*B-K;for(let Pe=0;Pe<V;Pe++){let Xe=Pe*D-G;Y[S]=Xe*m,Y[x]=le*_,Y[d]=N,u.push(Y.x,Y.y,Y.z),Y[S]=0,Y[x]=0,Y[d]=E>0?1:-1,c.push(Y.x,Y.y,Y.z),p.push(Pe/v),p.push(1-ae/C),X+=1}}for(let ae=0;ae<C;ae++)for(let le=0;le<v;le++){let Pe=f+le+V*ae,Xe=f+le+V*(ae+1),te=f+(le+1)+V*(ae+1),Me=f+(le+1)+V*ae;l.push(Pe,Xe,Me),l.push(Xe,te,Me),oe+=6}o.addGroup(h,oe,U),h+=oe,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gl=class t extends Ia{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let c=[],p=[],f=[],h=[],g=0,S=[],x=n/2,d=0;m(),r===!1&&(e>0&&_(!0),a>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2));function m(){let y=new H,T=new H,E=0,v=(a-e)/n;for(let C=0;C<=s;C++){let U=[],D=C/s,B=D*(a-e)+e;for(let G=0;G<=i;G++){let K=G/i,N=K*l+o,V=Math.sin(N),j=Math.cos(N);T.x=B*V,T.y=-D*n+x,T.z=B*j,p.push(T.x,T.y,T.z),y.set(V,v,j).normalize(),f.push(y.x,y.y,y.z),h.push(K,1-D),U.push(g++)}S.push(U)}for(let C=0;C<i;C++)for(let U=0;U<s;U++){let D=S[U][C],B=S[U+1][C],G=S[U+1][C+1],K=S[U][C+1];(e>0||U!==0)&&(c.push(D,B,K),E+=3),(a>0||U!==s-1)&&(c.push(B,G,K),E+=3)}u.addGroup(d,E,0),d+=E}function _(y){let T=g,E=new ze,v=new H,C=0,U=y===!0?e:a,D=y===!0?1:-1;for(let G=1;G<=i;G++)p.push(0,x*D,0),f.push(0,D,0),h.push(.5,.5),g++;let B=g;for(let G=0;G<=i;G++){let N=G/i*l+o,V=Math.cos(N),j=Math.sin(N);v.x=U*j,v.y=x*D,v.z=U*V,p.push(v.x,v.y,v.z),f.push(0,D,0),E.x=V*.5+.5,E.y=j*.5*D+.5,h.push(E.x,E.y),g++}for(let G=0;G<i;G++){let K=T+G,N=B+G;y===!0?c.push(N,N+1,K):c.push(N+1,N,K),C+=3}u.addGroup(d,C,y===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kc=class t extends Ia{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,c=l+1,p=e/o,f=a/l,h=[],g=[],S=[],x=[];for(let d=0;d<c;d++){let m=d*f-r;for(let _=0;_<u;_++){let y=_*p-s;g.push(y,-m,0),S.push(0,0,1),x.push(_/o),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let _=m+u*d,y=m+u*(d+1),T=m+1+u*(d+1),E=m+1+u*d;h.push(_,y,E),h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(S,3)),this.setAttribute("uv",new Zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class t extends Ia{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],c=[],p=e,f=(a-e)/i,h=new H,g=new ze;for(let S=0;S<=i;S++){for(let x=0;x<=n;x++){let d=s+x/n*r;h.x=p*Math.cos(d),h.y=p*Math.sin(d),l.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/a+1)/2,g.y=(h.y/a+1)/2,c.push(g.x,g.y)}p+=f}for(let S=0;S<i;S++){let x=S*(n+1);for(let d=0;d<n;d++){let m=d+x,_=m,y=m+n+1,T=m+n+2,E=m+1;o.push(_,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zc=class t extends Ia{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,c=[],p=new H,f=new H,h=[],g=[],S=[],x=[];for(let d=0;d<=n;d++){let m=[],_=d/n,y=r+_*o,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),v=0;d===0&&r===0?v=.5/a:d===n&&l===Math.PI&&(v=-.5/a);for(let C=0;C<=a;C++){let U=C/a,D=i+U*s;p.x=-E*Math.cos(D),p.y=T,p.z=E*Math.sin(D),g.push(p.x,p.y,p.z),f.copy(p).normalize(),S.push(f.x,f.y,f.z),x.push(U+v,1-_),m.push(u++)}c.push(m)}for(let d=0;d<n;d++)for(let m=0;m<a;m++){let _=c[d][m+1],y=c[d][m],T=c[d+1][m],E=c[d+1][m+1];(d!==0||r>0)&&h.push(_,y,E),(d!==n-1||l<Math.PI)&&h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(S,3)),this.setAttribute("uv",new Zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function co(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(mL(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(mL(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function en(t){let e={};for(let a=0;a<t.length;a++){let n=co(t[a]);for(let i in n)e[i]=n[i]}return e}function mL(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function RI(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function vv(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Cs={clone:co,merge:en},DI=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PI=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ma=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DI,this.fragmentShader=PI,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=RI(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new At().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vl=class extends Ma{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cr=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dd,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hc=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dd,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Lp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},up=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=YL,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cp=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function El(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Gh(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var dr=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dp=class extends dr{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gx,endingEnd:Gx}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Vx:s=e,o=2*a-n;break;case qx:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vx:r=e,l=2*n-a;break;case qx:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,c=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-a)/(i-a),S=g*g,x=S*g,d=-f*x+2*f*S-f*g,m=(1+f)*x+(-1.5-2*f)*S+(-.5+f)*g+1,_=(-1-h)*x+(1.5+h)*S+.5*g,y=h*x-h*S;for(let T=0;T!==o;++T)s[T]=d*r[c+T]+m*r[u+T]+_*r[l+T]+y*r[p+T];return s}},fp=class extends dr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-a)/(i-a),p=1-c;for(let f=0;f!==o;++f)s[f]=r[u+f]*p+r[l+f]*c;return s}},hp=class extends dr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pp=class extends dr{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let g=(n-a)/(i-a),S=1-g;for(let x=0;x!==o;++x)s[x]=r[u+x]*S+r[l+x]*g;return s}let f=o*2,h=e-1;for(let g=0;g!==o;++g){let S=r[u+g],x=r[l+g],d=h*f+g*2,m=p[d],_=p[d+1],y=e*f+g*2,T=c[y],E=c[y+1],v=UI(n,a,m,T,i);s[g]=oC(v,S,_,E,x)}return s}};function oC(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function NI(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function UI(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=oC(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=NI(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Gn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=El(a,this.TimeBufferType),this.values=El(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:El(e.times,Array),values:El(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Gh(e.settings)&&(n.settings={inTangents:El(e.settings.inTangents,Array),outTangents:El(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new pp(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case _c:a=this.InterpolantFactoryMethodDiscrete;break;case tp:a=this.InterpolantFactoryMethodLinear;break;case Wh:a=this.InterpolantFactoryMethodSmooth;break;case Hx:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _c;case this.InterpolantFactoryMethodLinear:return tp;case this.InterpolantFactoryMethodSmooth:return Wh;case this.InterpolantFactoryMethodBezier:return Hx}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;Gh(this.settings)&&(gL(this.settings.inTangents,e),gL(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;Gh(this.settings)&&(xL(this.settings.inTangents,e),xL(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&JE(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Ye("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wh,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,f=p-n,h=p+n;for(let g=0;g!==n;++g){let S=a[p+g];if(S!==a[f+g]||S!==a[h+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,f=r*n;for(let h=0;h!==n;++h)a[f+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,Gh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gL(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function xL(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=tp;var fr=class extends Gn{constructor(e,a,n){super(e,a,n)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=_c;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends Gn{constructor(e,a,n,i){super(e,a,n,i)}};mp.prototype.ValueTypeName="color";var gp=class extends Gn{constructor(e,a,n,i){super(e,a,n,i)}};gp.prototype.ValueTypeName="number";var xp=class extends dr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let c=u+o;u!==c;u+=4)Oi.slerpFlat(s,0,r,u-o,r,u,l);return s}},Gc=class extends Gn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}};Gc.prototype.ValueTypeName="quaternion";Gc.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Gn{constructor(e,a,n){super(e,a,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=_c;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends Gn{constructor(e,a,n,i){super(e,a,n,i)}};vp.prototype.ValueTypeName="vector";var Sp=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=u.length;p<f;p+=2){let h=u[p],g=u[p+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lC=new Sp,yp=class{constructor(e){this.manager=e!==void 0?e:lC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yp.DEFAULT_MATERIAL_NAME="__DEFAULT";var ql=class extends ha{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},Vc=class extends ql{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}toJSON(e){let a=super.toJSON(e);return a.object.groundColor=this.groundColor.getHex(),a}},zx=new At,vL=new H,SL=new H,qc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;vL.setFromMatrixPosition(e.matrixWorld),a.position.copy(vL),SL.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(SL),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){zx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zx,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===Pl||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(zx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vh=new H,qh=new Oi,Ni=new H,Wc=class extends ha{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vh,qh,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,qh,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){super.updateWorldMatrix(e,a,n),this.matrixWorld.decompose(Vh,qh,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,qh,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new H,yL=new ze,_L=new ze,$a=class extends Wc{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Ul*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,a){return this.getViewBounds(e,yL,_L),a.subVectors(_L,yL)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}};var Xx=class extends qc{constructor(){super(new $a(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends ql{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}},so=class extends Wc{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},Yx=class extends qc{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xc=class extends ql{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.target=new ha,this.shadow=new Yx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}};var Il=-90,wl=1,Wl=class extends ha{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $a(Il,wl,e,a);i.layers=this.layers,this.add(i);let s=new $a(Il,wl,e,a);s.layers=this.layers,this.add(s);let r=new $a(Il,wl,e,a);r.layers=this.layers,this.add(r);let o=new $a(Il,wl,e,a);o.layers=this.layers,this.add(o);let l=new $a(Il,wl,e,a);l.layers=this.layers,this.add(l);let u=new $a(Il,wl,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(a,c),e.setRenderTarget(p,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_p=class extends $a{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Yc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=BI.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function BI(){this._document.hidden===!1&&this.reset()}var Sv="\\[\\]\\.:\\/",OI=new RegExp("["+Sv+"]","g"),yv="[^"+Sv+"]",FI="[^"+Sv.replace("\\.","")+"]",kI=/((?:WC+[\/:])*)/.source.replace("WC",yv),zI=/(WCOD+)?/.source.replace("WCOD",FI),HI=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yv),GI=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yv),VI=new RegExp("^"+kI+zI+HI+GI+"$"),qI=["material","materials","bones","map"],Zx=class{constructor(e,a,n){let i=n||Yt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Yt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(OI,"")}static parseTrackName(e){let a=VI.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);qI.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;Ye("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Zx;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tP=new Float32Array(1);var ML=new At,Zc=class{constructor(e,a,n=0,i=1/0){this.ray=new no(e,a),this.near=n,this.far=i,this.camera=null,this.layers=new Ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,a){this.ray.set(e,a)}setFromCamera(e,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,a.projectionMatrix.elements[14]).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):Ye("Raycaster: Unsupported camera type: "+a.type)}setFromXRController(e){return ML.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ML),this}intersectObject(e,a=!0,n=[]){return Kx(e,this,n,a),n.sort(bL),n}intersectObjects(e,a=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Kx(e[i],this,n,a);return n.sort(bL),n}};function bL(t,e){return t.distance-e.distance}function Kx(t,e,a,n){let i=!0;if(t.layers.test(e.layers)&&t.raycast(e,a)===!1&&(i=!1),i===!0&&n===!0){let s=t.children;for(let r=0,o=s.length;r<o;r++)Kx(s[r],e,a,!0)}}var Kc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let a=performance.now();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}};var Tv=class Tv{constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}};Tv.prototype.isMatrix2=!0;var Jx=Tv;function _v(t,e,a,n){let i=WI(n);switch(a){case ov:return t*e;case Rp:return t*e/i.components*i.byteLength;case Dp:return t*e/i.components*i.byteLength;case gr:return t*e*2/i.components*i.byteLength;case Pp:return t*e*2/i.components*i.byteLength;case lv:return t*e*3/i.components*i.byteLength;case Li:return t*e*4/i.components*i.byteLength;case Np:return t*e*4/i.components*i.byteLength;case sd:case rd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case od:case ld:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bp:case Fp:return Math.max(t,16)*Math.max(e,8)/4;case Up:case Op:return Math.max(t,8)*Math.max(e,8)/2;case kp:case zp:case Gp:case Vp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Hp:case ud:case qp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Yp:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Zp:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case jp:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case $p:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case em:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case tm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case am:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case nm:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case im:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case sm:case rm:case om:return Math.ceil(t/4)*Math.ceil(e/4)*16;case lm:case um:return Math.ceil(t/4)*Math.ceil(e/4)*8;case cd:case cm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function WI(t){switch(t){case Mn:case nv:return{byteLength:1,components:1};case Kl:case iv:case Xa:return{byteLength:2,components:1};case Ip:case wp:return{byteLength:2,components:4};case bi:case Ep:case di:return{byteLength:4,components:1};case sv:case rv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wC(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function YI(t){let e=new WeakMap;function a(o,l){let u=o.array,c=o.usage,p=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let c=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,c);else{p.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<p.length;h++){let g=p[f],S=p[h];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,p[f]=S)}p.length=f+1;for(let h=0,g=p.length;h<g;h++){let S=p[h];t.bufferSubData(u,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var ZI=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KI=`#ifdef USE_ALPHAHASH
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
#endif`,JI=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QI=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jI=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$I=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ew=`#ifdef USE_AOMAP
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
#endif`,tw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aw=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ow=`#ifdef USE_IRIDESCENCE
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
#endif`,lw=`#ifdef USE_BUMPMAP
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
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xw=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,vw=`vec3 transformedNormal = objectNormal;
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
#endif`,Sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_w=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Aw=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ww=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nw=`#ifdef USE_GRADIENTMAP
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
}`,Uw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fw=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,kw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ww=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$w=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nR=`#if defined( USE_POINTS_UV )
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
#endif`,iR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oR=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uR=`#ifdef USE_MORPHTARGETS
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
#endif`,cR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gR=`#ifdef USE_NORMALMAP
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
#endif`,xR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_R=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ER=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,RR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,DR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,PR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NR=`#ifdef USE_SKINNING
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
#endif`,UR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BR=`#ifdef USE_SKINNING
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
#endif`,OR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HR=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GR=`#ifdef USE_TRANSMISSION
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
#endif`,VR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,qR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,WR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,XR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZR=`uniform sampler2D t2D;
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
}`,KR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$R=`#include <common>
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
}`,e2=`#if DEPTH_PACKING == 3200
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
}`,t2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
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
}`,r2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,l2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,d2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,h2=`#define NORMAL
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
}`,p2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m2=`#define PHONG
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
}`,g2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,x2=`#define STANDARD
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
}`,v2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,S2=`#define TOON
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
}`,y2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,_2=`uniform float size;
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
}`,M2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,L2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,C2=`uniform float rotation;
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
}`,T2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:ZI,alphahash_pars_fragment:KI,alphamap_fragment:JI,alphamap_pars_fragment:QI,alphatest_fragment:jI,alphatest_pars_fragment:$I,aomap_fragment:ew,aomap_pars_fragment:tw,batching_pars_vertex:aw,batching_vertex:nw,begin_vertex:iw,beginnormal_vertex:sw,bsdfs:rw,iridescence_fragment:ow,bumpmap_pars_fragment:lw,clipping_planes_fragment:uw,clipping_planes_pars_fragment:cw,clipping_planes_pars_vertex:dw,clipping_planes_vertex:fw,color_fragment:hw,color_pars_fragment:pw,color_pars_vertex:mw,color_vertex:gw,common:xw,defaultnormal_vertex:vw,displacementmap_pars_vertex:Sw,displacementmap_vertex:yw,emissivemap_fragment:_w,emissivemap_pars_fragment:Mw,colorspace_fragment:bw,colorspace_pars_fragment:Lw,envmap_fragment:Cw,envmap_common_pars_fragment:Tw,envmap_pars_fragment:Aw,envmap_pars_vertex:Ew,envmap_physical_pars_fragment:kw,envmap_vertex:Iw,fog_vertex:ww,fog_pars_vertex:Rw,fog_fragment:Dw,fog_pars_fragment:Pw,gradientmap_pars_fragment:Nw,lightmap_pars_fragment:Uw,lights_lambert_fragment:Bw,lights_lambert_pars_fragment:Ow,lights_pars_begin:Fw,lights_toon_fragment:zw,lights_toon_pars_fragment:Hw,lights_phong_fragment:Gw,lights_phong_pars_fragment:Vw,lights_physical_fragment:qw,lights_physical_pars_fragment:Ww,lights_fragment_begin:Xw,lights_fragment_maps:Yw,lights_fragment_end:Zw,lightprobes_pars_fragment:Kw,logdepthbuf_fragment:Jw,logdepthbuf_pars_fragment:Qw,logdepthbuf_pars_vertex:jw,logdepthbuf_vertex:$w,map_fragment:eR,map_pars_fragment:tR,map_particle_fragment:aR,map_particle_pars_fragment:nR,metalnessmap_fragment:iR,metalnessmap_pars_fragment:sR,morphinstance_vertex:rR,morphcolor_vertex:oR,morphnormal_vertex:lR,morphtarget_pars_vertex:uR,morphtarget_vertex:cR,normal_fragment_begin:dR,normal_fragment_maps:fR,normal_pars_fragment:hR,normal_pars_vertex:pR,normal_vertex:mR,normalmap_pars_fragment:gR,clearcoat_normal_fragment_begin:xR,clearcoat_normal_fragment_maps:vR,clearcoat_pars_fragment:SR,iridescence_pars_fragment:yR,opaque_fragment:_R,packing:MR,premultiplied_alpha_fragment:bR,project_vertex:LR,dithering_fragment:CR,dithering_pars_fragment:TR,roughnessmap_fragment:AR,roughnessmap_pars_fragment:ER,shadowmap_pars_fragment:IR,shadowmap_pars_vertex:wR,shadowmap_vertex:RR,shadowmask_pars_fragment:DR,skinbase_vertex:PR,skinning_pars_vertex:NR,skinning_vertex:UR,skinnormal_vertex:BR,specularmap_fragment:OR,specularmap_pars_fragment:FR,tonemapping_fragment:kR,tonemapping_pars_fragment:zR,transmission_fragment:HR,transmission_pars_fragment:GR,uv_pars_fragment:VR,uv_pars_vertex:qR,uv_vertex:WR,worldpos_vertex:XR,background_vert:YR,background_frag:ZR,backgroundCube_vert:KR,backgroundCube_frag:JR,cube_vert:QR,cube_frag:jR,depth_vert:$R,depth_frag:e2,distance_vert:t2,distance_frag:a2,equirect_vert:n2,equirect_frag:i2,linedashed_vert:s2,linedashed_frag:r2,meshbasic_vert:o2,meshbasic_frag:l2,meshlambert_vert:u2,meshlambert_frag:c2,meshmatcap_vert:d2,meshmatcap_frag:f2,meshnormal_vert:h2,meshnormal_frag:p2,meshphong_vert:m2,meshphong_frag:g2,meshphysical_vert:x2,meshphysical_frag:v2,meshtoon_vert:S2,meshtoon_frag:y2,points_vert:_2,points_frag:M2,shadow_vert:b2,shadow_frag:L2,sprite_vert:C2,sprite_frag:T2},Ae={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Vi={basic:{uniforms:en([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:en([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:en([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:en([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:en([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:en([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:en([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:en([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:en([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:en([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:en([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:en([Ae.common,Ae.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:en([Ae.lights,Ae.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vi.physical={uniforms:en([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var fm={r:0,b:0,g:0},A2=new At,RC=new $e;RC.set(-1,0,0,0,1,0,0,0,1);function E2(t,e,a,n,i,s){let r=new Ve(0),o=i===!0?0:1,l,u,c=null,p=0,f=null;function h(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let y=m.backgroundBlurriness>0;_=e.get(_,y)}return _}function g(m){let _=!1,y=h(m);y===null?x(r,o):y&&y.isColor&&(x(y,1),_=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?a.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(m,_){let y=h(_);y&&y.isCubeTexture?(u===void 0&&(u=new Et(new Hn(1,1,1),new Ma({name:"BackgroundCubeMaterial",uniforms:co(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A2.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(RC),u.material.toneMapped=ut.getTransfer(y.colorSpace)!==_t,(c!==y||p!==y.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,c=y,p=y.version,f=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Et(new kc(2,2),new Ma({name:"BackgroundMaterial",uniforms:co(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||p!==y.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,p=y.version,f=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,_){m.getRGB(fm,vv(t)),a.buffers.color.setClear(fm.r,fm.g,fm.b,_,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,x(r,o)},render:g,addToRenderList:S,dispose:d}}function I2(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,r=!1;function o(B,G,K,N,V){let j=!1,X=p(B,N,K,G);s!==X&&(s=X,u(s.object)),j=h(B,N,K,V),j&&g(B,N,K,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(B,G,K,N),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(B){return t.bindVertexArray(B)}function c(B){return t.deleteVertexArray(B)}function p(B,G,K,N){let V=N.wireframe===!0,j=n[G.id];j===void 0&&(j={},n[G.id]=j);let X=B.isInstancedMesh===!0?B.id:0,oe=j[X];oe===void 0&&(oe={},j[X]=oe);let Y=oe[K.id];Y===void 0&&(Y={},oe[K.id]=Y);let ae=Y[V];return ae===void 0&&(ae=f(l()),Y[V]=ae),ae}function f(B){let G=[],K=[],N=[];for(let V=0;V<a;V++)G[V]=0,K[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:K,attributeDivisors:N,object:B,attributes:{},index:null}}function h(B,G,K,N){let V=s.attributes,j=G.attributes,X=0,oe=K.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let le=V[Y],Pe=j[Y];if(Pe===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Pe=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Pe=B.instanceColor)),le===void 0||le.attribute!==Pe||Pe&&le.data!==Pe.data)return!0;X++}return s.attributesNum!==X||s.index!==N}function g(B,G,K,N){let V={},j=G.attributes,X=0,oe=K.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let le=j[Y];le===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(le=B.instanceColor));let Pe={};Pe.attribute=le,le&&le.data&&(Pe.data=le.data),V[Y]=Pe,X++}s.attributes=V,s.attributesNum=X,s.index=N}function S(){let B=s.newAttributes;for(let G=0,K=B.length;G<K;G++)B[G]=0}function x(B){d(B,0)}function d(B,G){let K=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;K[B]=1,N[B]===0&&(t.enableVertexAttribArray(B),N[B]=1),V[B]!==G&&(t.vertexAttribDivisor(B,G),V[B]=G)}function m(){let B=s.newAttributes,G=s.enabledAttributes;for(let K=0,N=G.length;K<N;K++)G[K]!==B[K]&&(t.disableVertexAttribArray(K),G[K]=0)}function _(B,G,K,N,V,j,X){X===!0?t.vertexAttribIPointer(B,G,K,V,j):t.vertexAttribPointer(B,G,K,N,V,j)}function y(B,G,K,N){S();let V=N.attributes,j=K.getAttributes(),X=G.defaultAttributeValues;for(let oe in j){let Y=j[oe];if(Y.location>=0){let ae=V[oe];if(ae===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ae!==void 0){let le=ae.normalized,Pe=ae.itemSize,Xe=e.get(ae);if(Xe===void 0)continue;let te=Xe.buffer,Me=Xe.type,Ee=Xe.bytesPerElement,He=Me===t.INT||Me===t.UNSIGNED_INT||ae.gpuType===Ep;if(ae.isInterleavedBufferAttribute){let be=ae.data,Le=be.isInterleavedBuffer===!0?be.stride:be.itemSize,ke=ae.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ne=0;Ne<Y.locationSize;Ne++)d(Y.location+Ne,be.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ne=0;Ne<Y.locationSize;Ne++)x(Y.location+Ne);t.bindBuffer(t.ARRAY_BUFFER,te);for(let Ne=0;Ne<Y.locationSize;Ne++)_(Y.location+Ne,Pe/Y.locationSize,Me,le,Le*Ee,(ke+Pe/Y.locationSize*Ne)*Ee,He)}else{if(ae.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)d(Y.location+be,ae.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let be=0;be<Y.locationSize;be++)x(Y.location+be);t.bindBuffer(t.ARRAY_BUFFER,te);for(let be=0;be<Y.locationSize;be++)_(Y.location+be,Pe/Y.locationSize,Me,le,Pe*Ee,Pe/Y.locationSize*be*Ee,He)}}else if(X!==void 0){let le=X[oe];if(le!==void 0)switch(le.length){case 2:t.vertexAttrib2fv(Y.location,le);break;case 3:t.vertexAttrib3fv(Y.location,le);break;case 4:t.vertexAttrib4fv(Y.location,le);break;default:t.vertexAttrib1fv(Y.location,le)}}}}m()}function T(){U();for(let B in n){let G=n[B];for(let K in G){let N=G[K];for(let V in N){let j=N[V];for(let X in j)c(j[X].object),delete j[X];delete N[V]}}delete n[B]}}function E(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let K in G){let N=G[K];for(let V in N){let j=N[V];for(let X in j)c(j[X].object),delete j[X];delete N[V]}}delete n[B.id]}function v(B){for(let G in n){let K=n[G];for(let N in K){let V=K[N];if(V[B.id]===void 0)continue;let j=V[B.id];for(let X in j)c(j[X].object),delete j[X];delete V[B.id]}}}function C(B){for(let G in n){let K=n[G],N=B.isInstancedMesh===!0?B.id:0,V=K[N];if(V!==void 0){for(let j in V){let X=V[j];for(let oe in X)c(X[oe].object),delete X[oe];delete V[j]}delete K[N],Object.keys(K).length===0&&delete n[G]}}}function U(){D(),r=!0,s!==i&&(s=i,u(s.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:x,disableUnusedAttributes:m}}function w2(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,c){c!==0&&(t.drawArraysInstanced(n,l,u,c),a.update(u,n,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let f=0;for(let h=0;h<c;h++)f+=u[h];a.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function R2(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(v){return!(v!==Li&&n.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let C=v===Xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mn&&v!==di&&!C&&n.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",c=l(u);c!==u&&(qe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:E}}function D2(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Mi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let h=p.length!==0||f||n!==0||i;return i=f,n=p.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){a=c(p,f,0)},this.setState=function(p,f,h){let g=p.clippingPlanes,S=p.clipIntersection,x=p.clipShadows,d=t.get(p);if(!i||g===null||g.length===0||s&&!x)s?c(null):u();else{let m=s?0:n,_=m*4,y=d.clippingState||null;l.value=y,y=c(g,f,_,h);for(let T=0;T!==_;++T)y[T]=a[T];d.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(p,f,h,g){let S=p!==null?p.length:0,x=null;if(S!==0){if(x=l.value,g!==!0||x===null){let d=h+S*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(x===null||x.length<d)&&(x=new Float32Array(d));for(let _=0,y=h;_!==S;++_,y+=4)r.copy(p[_]).applyMatrix4(m,o),r.normal.toArray(x,y),x[y+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}var pd=class extends Ea{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bc(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),s=new Ma({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wa,blending:_s});s.uniforms.tEquirect.value=a;let r=new Et(i,s),o=a.minFilter;return a.minFilter===Ms&&(a.minFilter=un),new Wl(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},uC=256,P2=3,N2=20,DC=256,PC=16,U2=3,B2=new H,O2=new Ve,Ql=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wl(1,10,null),this._boxMesh=new Et(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=B2}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),c=this._getSourceTarget(!0);a>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(O2));let x=new Wl(n,i,c);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=g,e.background=S,a>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(uC,mv(e))}_fromTexture(e,a){e.mapping===lo||e.mapping===Zl?this._setSize(e.image.length===0?uC:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=cC(e,!1,!1),n=Math.log2(e)-P2;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cC(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===lo||e.mapping===Zl?(this._cubemapMaterial===null&&(this._cubemapMaterial=fC()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dC()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F2(),this._integrationMaterial=k2());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/PC);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-U2)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(DC*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=z2());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function cC(t,e,a){return new pd(t,{minFilter:Ms,generateMipmaps:e,type:Xa,colorSpace:Mc,depthBuffer:a})}function md(t,e,a){return new Ma({name:t,uniforms:e,vertexShader:it.cube_vert,fragmentShader:a,side:wa,blending:_s,depthTest:!1,depthWrite:!1})}function F2(){return md("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${DC}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k2(){return md("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:PC}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z2(){return md("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dC(){return md("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fC(){return md("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H2(t){let e=new WeakMap,a=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?r(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===Cp||h===Tp)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new pd(g.height);return S.fromEquirectangularTexture(t,f),e.set(f,S),f.addEventListener("dispose",u),o(S.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,g=h===Cp||h===Tp,S=h===lo||h===Zl;if(g||S){let x=a.get(f),d=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Ql(t)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,a.set(f,x),x.texture;if(x!==void 0)return x.texture;{let m=f.image;return g&&m&&m.height>0||S&&m&&l(m)?(n===null&&(n=new Ql(t)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,a.set(f,x),f.addEventListener("dispose",c),x.texture):null}}}return f}function o(f,h){return h===Cp?f.mapping=lo:h===Tp&&(f.mapping=Zl),f}function l(f){let h=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&h++;return h===g}function u(f){let h=f.target;h.removeEventListener("dispose",u);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(f){let h=f.target;h.removeEventListener("dispose",c);let g=a.get(h);g!==void 0&&(a.delete(h),g.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function G2(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&vc("WebGLRenderer: "+n+" extension not supported."),i}}}function V2(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete i[g.id],r.unregister(g);let S=s.get(g);S&&(e.remove(S),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,a.memory.geometries--}function u(g,S){return i[S.id]!==void 0||(S.addEventListener("dispose",o),i[S.id]=new WeakRef(S),r.register(S,S.id,S),a.memory.geometries++),S}function c(g){let S=g.attributes;for(let x in S)e.update(S[x],t.ARRAY_BUFFER)}function p(g){let S=g.index,x=g.attributes.position,d=0;if(x===void 0)return;let m=S!==null?S.array.length:x.array.length/3-1,_=x.count>=65535?Ic:Ec,y=new _(Math.ceil(m/3)*6,1),T=y.array;if(S!==null){let v=S.array;d=S.version;for(let C=0,U=0;C<m;C+=3){let D=v[C+0],B=v[C+1],G=v[C+2];T[U++]=D,T[U++]=B,T[U++]=B,T[U++]=G,T[U++]=G,T[U++]=D}}else{d=x.version;for(let v=0,C=0;v<m;v+=3){let U=v+0,D=v+1,B=v+2;T[C++]=U,T[C++]=D,T[C++]=D,T[C++]=B,T[C++]=B,T[C++]=U}}y.version=d;let E=s.get(g);E&&e.remove(E),s.set(g,y)}function f(g){let S=s.get(g);if(S){let x=g.index;x!==null&&S.version<x.version&&p(g)}else p(g);return s.get(g)}function h(){for(let g in i){let S=i[g].deref();S!==void 0&&l(S)}}return{get:u,update:c,getWireframeAttribute:f,dispose:h}}function q2(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,f){t.drawElements(n,f,s,p*r),a.update(f,n,1)}function u(p,f,h){h!==0&&(t.drawElementsInstanced(n,f,s,p*r,h),a.update(f,n,h))}function c(p,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,h);let S=0;for(let x=0;x<h;x++)S+=f[x];a.update(S,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function W2(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function X2(t,e,a){let n=new WeakMap,i=new $t;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==p){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),S===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*p),v=new Tc(E,y,T,p);v.type=di,v.needsUpdate=!0;let C=_*4;for(let D=0;D<p;D++){let B=x[D],G=d[D],K=m[D],N=y*T*4*D;for(let V=0;V<B.count;V++){let j=V*C;h===!0&&(i.fromBufferAttribute(B,V),E[N+j+0]=i.x,E[N+j+1]=i.y,E[N+j+2]=i.z,E[N+j+3]=0),g===!0&&(i.fromBufferAttribute(G,V),E[N+j+4]=i.x,E[N+j+5]=i.y,E[N+j+6]=i.z,E[N+j+7]=0),S===!0&&(i.fromBufferAttribute(K,V),E[N+j+8]=i.x,E[N+j+9]=i.y,E[N+j+10]=i.z,E[N+j+11]=K.itemSize===4?i.w:1)}}f={count:p,texture:v,size:new ze(y,T)},n.set(o,f),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let S=0;S<u.length;S++)h+=u[S];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function Y2(t,e,a,n,i){let s=new WeakMap;function r(u){let c=i.render.frame,p=u.geometry,f=e.get(u,p);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),a.remove(c.instanceMatrix),c.instanceColor!==null&&a.remove(c.instanceColor)}return{update:r,dispose:o}}var Z2={[jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function K2(t,e,a,n,i,s){let r=new Ea(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Ia;c.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let p=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Et(c,p),h=new so(-1,1,1,-1,0,1),g=null,S=null,x=!1,d,m=null,_=[],y=!1;this.setSize=function(T,E){r.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<_.length;v++){let C=_[v];C.setSize&&C.setSize(T,E)}},this.setEffects=function(T){_=T,y=_.length>0&&_[0].isRenderPass===!0;let E=r.width,v=r.height;_.length>0&&o===null&&(o=new Ea(E,v,{type:Xa,depthBuffer:!1,stencilBuffer:!1}),l=new Ea(E,v,{type:Xa,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&_.some(U=>U.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&u===null&&(u=new ys(E,v),s===!0&&(u.format=bs,u.type=uo)),r.dispose(),r.depthTexture=C?u:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let U=0;U<_.length;U++){let D=_[U];D.setSize&&D.setSize(E,v),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(u)}},this.begin=function(T,E){if(x||T.toneMapping===Hi&&_.length===0)return!1;if(m=E,E!==null){let v=E.width,C=E.height;(r.width!==v||r.height!==C)&&this.setSize(v,C)}return y===!1&&T.setRenderTarget(r),d=T.toneMapping,T.toneMapping=Hi,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=d,x=!0;let v=r,C=o;for(let U=0;U<_.length;U++){let D=_[U];D.enabled!==!1&&(D.render(T,C,v,E),D.needsSwap!==!1&&(v=C,C=C===o?l:o))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,p.defines={},ut.getTransfer(g)===_t&&(p.defines.SRGB_TRANSFER="");let U=Z2[S];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(f,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}var NC=new cn,UC=new ys(1,1),BC=new Oc(1),OC=new Tc,FC=new ip,kC=new Bc,hC=[],pC=[],mC=new Float32Array(16),gC=new Float32Array(9),xC=new Float32Array(4);function jl(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=hC[i];if(s===void 0&&(s=new Float32Array(i),hC[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function Ra(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Da(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function mm(t,e){let a=pC[e];a===void 0&&(a=new Int32Array(e),pC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function J2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function Q2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Ra(a,e))return;t.uniform2fv(this.addr,e),Da(a,e)}}function j2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(Ra(a,e))return;t.uniform3fv(this.addr,e),Da(a,e)}}function $2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Ra(a,e))return;t.uniform4fv(this.addr,e),Da(a,e)}}function eD(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Ra(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Da(a,e)}else{if(Ra(a,n))return;xC.set(n),t.uniformMatrix2fv(this.addr,!1,xC),Da(a,n)}}function tD(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Ra(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Da(a,e)}else{if(Ra(a,n))return;gC.set(n),t.uniformMatrix3fv(this.addr,!1,gC),Da(a,n)}}function aD(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Ra(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Da(a,e)}else{if(Ra(a,n))return;mC.set(n),t.uniformMatrix4fv(this.addr,!1,mC),Da(a,n)}}function nD(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function iD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Ra(a,e))return;t.uniform2iv(this.addr,e),Da(a,e)}}function sD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Ra(a,e))return;t.uniform3iv(this.addr,e),Da(a,e)}}function rD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Ra(a,e))return;t.uniform4iv(this.addr,e),Da(a,e)}}function oD(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function lD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Ra(a,e))return;t.uniform2uiv(this.addr,e),Da(a,e)}}function uD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Ra(a,e))return;t.uniform3uiv(this.addr,e),Da(a,e)}}function cD(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Ra(a,e))return;t.uniform4uiv(this.addr,e),Da(a,e)}}function gm(t){return t.version===0&&(t.compareFunction=dv,t.needsUpdate=!0),t}function dD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=gm(UC):s=NC,a.setTexture2D(e||s,i)}function fD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||FC,i)}function hD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=gm(BC):s=kC,a.setTextureCube(e||s,i)}function pD(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||OC,i)}function mD(t){switch(t){case 5126:return J2;case 35664:return Q2;case 35665:return j2;case 35666:return $2;case 35674:return eD;case 35675:return tD;case 35676:return aD;case 5124:case 35670:return nD;case 35667:case 35671:return iD;case 35668:case 35672:return sD;case 35669:case 35673:return rD;case 5125:return oD;case 36294:return lD;case 36295:return uD;case 36296:return cD;case 35678:case 36198:case 36298:case 36306:case 35682:return dD;case 35679:case 36299:case 36307:return fD;case 35680:case 36300:case 36308:case 36293:return hD;case 36289:case 36303:case 36311:case 36292:return pD}}function gD(t,e){t.uniform1fv(this.addr,e)}function xD(t,e){let a=jl(e,this.size,2);t.uniform2fv(this.addr,a)}function vD(t,e){let a=jl(e,this.size,3);t.uniform3fv(this.addr,a)}function SD(t,e){let a=jl(e,this.size,4);t.uniform4fv(this.addr,a)}function yD(t,e){let a=jl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function _D(t,e){let a=jl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function MD(t,e){let a=jl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function bD(t,e){t.uniform1iv(this.addr,e)}function LD(t,e){t.uniform2iv(this.addr,e)}function CD(t,e){t.uniform3iv(this.addr,e)}function TD(t,e){t.uniform4iv(this.addr,e)}function AD(t,e){t.uniform1uiv(this.addr,e)}function ED(t,e){t.uniform2uiv(this.addr,e)}function ID(t,e){t.uniform3uiv(this.addr,e)}function wD(t,e){t.uniform4uiv(this.addr,e)}function RD(t,e,a){let n=this.cache,i=e.length,s=mm(a,i);Ra(n,s)||(t.uniform1iv(this.addr,s),Da(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=gm(UC):r=NC;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function DD(t,e,a){let n=this.cache,i=e.length,s=mm(a,i);Ra(n,s)||(t.uniform1iv(this.addr,s),Da(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||FC,s[r])}function PD(t,e,a){let n=this.cache,i=e.length,s=mm(a,i);Ra(n,s)||(t.uniform1iv(this.addr,s),Da(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=gm(BC):r=kC;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function ND(t,e,a){let n=this.cache,i=e.length,s=mm(a,i);Ra(n,s)||(t.uniform1iv(this.addr,s),Da(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||OC,s[r])}function UD(t){switch(t){case 5126:return gD;case 35664:return xD;case 35665:return vD;case 35666:return SD;case 35674:return yD;case 35675:return _D;case 35676:return MD;case 5124:case 35670:return bD;case 35667:case 35671:return LD;case 35668:case 35672:return CD;case 35669:case 35673:return TD;case 5125:return AD;case 36294:return ED;case 36295:return ID;case 36296:return wD;case 35678:case 36198:case 36298:case 36306:case 35682:return RD;case 35679:case 36299:case 36307:return DD;case 35680:case 36300:case 36308:case 36293:return PD;case 36289:case 36303:case 36311:case 36292:return ND}}var Iv=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=mD(a.type)}},wv=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=UD(a.type)}},Rv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Av=/(\w+)(\])?(\[|\.)?/g;function vC(t,e){t.seq.push(e),t.map[e.id]=e}function BD(t,e,a){let n=t.name,i=n.length;for(Av.lastIndex=0;;){let s=Av.exec(n),r=Av.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){vC(a,u===void 0?new Iv(o,t,e):new wv(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new Rv(o),vC(a,p)),a=p}}}var Jl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);BD(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function SC(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var OD=37297,FD=0;function kD(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var yC=new $e;function zD(t){ut._getMatrix(yC,ut.workingColorSpace,t);let e=`mat3( ${yC.elements.map(a=>a.toFixed(4))} )`;switch(ut.getTransfer(t)){case bc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _C(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+kD(t.getShaderSource(e),o)}else return s}function HD(t,e){let a=zD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GD={[jc]:"Linear",[$c]:"Reinhard",[ed]:"Cineon",[oo]:"ACESFilmic",[ad]:"AgX",[nd]:"Neutral",[td]:"Custom"};function VD(t,e){let a=GD[e];return a===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var hm=new H;function qD(){ut.getLuminanceCoefficients(hm);let t=hm.x.toFixed(4),e=hm.y.toFixed(4),a=hm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hd).join(`
`)}function XD(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function YD(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function hd(t){return t!==""}function MC(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bC(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dv(t){return t.replace(ZD,KD)}function KD(t,e){let a=it[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dv(a)}var JD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function LC(t){return t.replace(JD,QD)}function QD(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function CC(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jD={[Jc]:"SHADOWMAP_TYPE_PCF",[Xl]:"SHADOWMAP_TYPE_VSM"};function $D(t){return jD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e3={[Zl]:"ENVMAP_MODE_REFRACTION"};function t3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":e3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a3={[Lp]:"ENVMAP_BLENDING_MULTIPLY",[qL]:"ENVMAP_BLENDING_MIX",[WL]:"ENVMAP_BLENDING_ADD"};function n3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":a3[t.combine]||"ENVMAP_BLENDING_NONE"}function i3(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=$D(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=t3(a),p=n3(a),f=WD(a),h=XD(s),g=i.createProgram(),S,x,d=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(hd).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(hd).join(`
`),x.length>0&&(x+=`
`)):(S=[CC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hd).join(`
`),x=[CC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+c:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Hi?"#define TONE_MAPPING":"",a.toneMapping!==Hi?it.tonemapping_pars_fragment:"",a.toneMapping!==Hi?VD("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,HD("linearToOutputTexel",a.outputColorSpace),qD(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(hd).join(`
`)),r=Dv(r),r=MC(r,a),r=bC(r,a),o=Dv(o),o=MC(o,a),o=bC(o,a),r=LC(r),o=LC(o),a.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",a.glslVersion===hv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===hv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let m=d+S+r,_=d+x+o,y=SC(i,i.VERTEX_SHADER,m),T=SC(i,i.FRAGMENT_SHADER,_);i.attachShader(g,y),i.attachShader(g,T),a.index0AttributeName!==void 0?i.bindAttribLocation(g,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(D){if(t.debug.checkShaderErrors){let B=i.getProgramInfoLog(g)||"",G=i.getShaderInfoLog(y)||"",K=i.getShaderInfoLog(T)||"",N=B.trim(),V=G.trim(),j=K.trim(),X=!0,oe=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,g,y,T);else{let Y=_C(i,y,"vertex"),ae=_C(i,T,"fragment");Ye("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+Y+`
`+ae)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(V===""||j==="")&&(oe=!1);oe&&(D.diagnostics={runnable:X,programLog:N,vertexShader:{log:V,prefix:S},fragmentShader:{log:j,prefix:x}})}i.deleteShader(y),i.deleteShader(T),v=new Jl(i,g),C=YD(i,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let U=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(g,OD)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=FD++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var s3=0,Pv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new Nv(e),a.set(e,n)),n}},Nv=class{constructor(e){this.id=s3++,this.code=e,this.usedTimes=0}};function r3(t){return t===gr||t===ud||t===cd}function o3(t,e,a,n,i,s){let r=new Ol,o=new Pv,l=new Set,u=[],c=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,C,U,D,B,G){let K=D.fog,N=B.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||V,j),oe=f[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=ae!==void 0?ae.length:0,Pe=0;N.morphAttributes.position!==void 0&&(Pe=1),N.morphAttributes.normal!==void 0&&(Pe=2),N.morphAttributes.color!==void 0&&(Pe=3);let Xe,te,Me,Ee;if(oe){let ge=Vi[oe];Xe=ge.vertexShader,te=ge.fragmentShader}else{Xe=v.vertexShader,te=v.fragmentShader;let ge=o.getVertexShaderStage(v),st=o.getFragmentShaderStage(v);o.update(v,ge,st),Me=ge.id,Ee=st.id}let He=t.getRenderTarget(),be=t.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,ke=B.isBatchedMesh===!0,Ne=!!v.map,xt=!!v.matcap,rt=!!X,Qe=rt&&X.isPMREMTexture===!0,Bt=!!v.aoMap,Ot=!!v.lightMap,ea=!!v.bumpMap&&v.wireframe===!1,ot=!!v.normalMap,za=!!v.displacementMap,Pt=!!v.emissiveMap,ba=!!v.metalnessMap,Nt=!!v.roughnessMap,oa=v.anisotropy>0,F=v.clearcoat>0,Ya=v.diffuseRoughness>0,ct=v.dispersion>0,Mt=v.retroreflectivity>0,Se=v.iridescence>0,ye=v.sheen>0,ee=v.transmission>0,Ie=oa&&!!v.anisotropyMap,I=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,O=F&&!!v.clearcoatRoughnessMap,re=Ya&&!!v.diffuseRoughnessMap,W=Se&&!!v.iridescenceMap,k=Se&&!!v.iridescenceThicknessMap,he=ye&&!!v.sheenColorMap,Q=ye&&!!v.sheenRoughnessMap,$=!!v.specularMap,ue=!!v.specularColorMap,P=!!v.specularIntensityMap,Z=ee&&!!v.transmissionMap,q=ee&&!!v.thicknessMap,pe=!!v.gradientMap,fe=!!v.alphaMap,me=v.alphaTest>0,Ue=!!v.alphaHash,Ke=!!v.extensions,ce=Hi;v.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ce=t.toneMapping);let Be=Qe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Te={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Xe,fragmentShader:te,defines:v.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:ke,batchingColor:ke&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,outputColorSpace:He===null?t.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:xt,envMap:rt,envMapMode:rt&&X.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Be.length-1:null,envMapSize:Qe?Be[0].width:null,aoMap:Bt,lightMap:Ot,bumpMap:ea,normalMap:ot,displacementMap:za,emissiveMap:Pt,normalMapObjectSpace:ot&&v.normalMapType===ZL,normalMapTangentSpace:ot&&v.normalMapType===dd,packedNormalMap:ot&&v.normalMapType===dd&&r3(v.normalMap.format),metalnessMap:ba,roughnessMap:Nt,anisotropy:oa,anisotropyMap:Ie,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:Ya,diffuseRoughnessMap:re,dispersion:ct,retroreflection:Mt,iridescence:Se,iridescenceMap:W,iridescenceThicknessMap:k,sheen:ye,sheenColorMap:he,sheenRoughnessMap:Q,specularMap:$,specularColorMap:ue,specularIntensityMap:P,transmission:ee,transmissionMap:Z,thicknessMap:q,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Yl&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:me,alphaHash:Ue,combine:v.combine,mapUv:Ne&&h(v.map.channel),aoMapUv:Bt&&h(v.aoMap.channel),lightMapUv:Ot&&h(v.lightMap.channel),bumpMapUv:ea&&h(v.bumpMap.channel),normalMapUv:ot&&h(v.normalMap.channel),displacementMapUv:za&&h(v.displacementMap.channel),emissiveMapUv:Pt&&h(v.emissiveMap.channel),metalnessMapUv:ba&&h(v.metalnessMap.channel),roughnessMapUv:Nt&&h(v.roughnessMap.channel),anisotropyMapUv:Ie&&h(v.anisotropyMap.channel),clearcoatMapUv:I&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:W&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:k&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(v.sheenRoughnessMap.channel),specularMapUv:$&&h(v.specularMap.channel),specularColorMapUv:ue&&h(v.specularColorMap.channel),specularIntensityMapUv:P&&h(v.specularIntensityMap.channel),transmissionMapUv:Z&&h(v.transmissionMap.channel),thicknessMapUv:q&&h(v.thicknessMap.channel),alphaMapUv:fe&&h(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ot||oa),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(Ne||fe),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:be,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Pe,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:G.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===wa,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||ke)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function S(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)C.push(U),C.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(C,v),d(C,v),C.push(t.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function x(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function d(v,C){r.disableAll(),C.instancing&&r.enable(0),C.instancingColor&&r.enable(1),C.instancingMorph&&r.enable(2),C.matcap&&r.enable(3),C.envMap&&r.enable(4),C.normalMapObjectSpace&&r.enable(5),C.normalMapTangentSpace&&r.enable(6),C.clearcoat&&r.enable(7),C.iridescence&&r.enable(8),C.alphaTest&&r.enable(9),C.vertexColors&&r.enable(10),C.vertexAlphas&&r.enable(11),C.vertexUv1s&&r.enable(12),C.vertexUv2s&&r.enable(13),C.vertexUv3s&&r.enable(14),C.vertexTangents&&r.enable(15),C.anisotropy&&r.enable(16),C.alphaHash&&r.enable(17),C.batching&&r.enable(18),C.dispersion&&r.enable(19),C.retroreflection&&r.enable(24),C.diffuseRoughness&&r.enable(25),C.batchingColor&&r.enable(20),C.gradientMap&&r.enable(21),C.packedNormalMap&&r.enable(22),C.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),C.fog&&r.enable(0),C.useFog&&r.enable(1),C.flatShading&&r.enable(2),C.logarithmicDepthBuffer&&r.enable(3),C.reversedDepthBuffer&&r.enable(4),C.skinning&&r.enable(5),C.morphTargets&&r.enable(6),C.morphNormals&&r.enable(7),C.morphColors&&r.enable(8),C.premultipliedAlpha&&r.enable(9),C.shadowMapEnabled&&r.enable(10),C.doubleSided&&r.enable(11),C.flipSided&&r.enable(12),C.useDepthPacking&&r.enable(13),C.dithering&&r.enable(14),C.transmission&&r.enable(15),C.sheen&&r.enable(16),C.opaque&&r.enable(17),C.pointsUvs&&r.enable(18),C.decodeVideoTexture&&r.enable(19),C.decodeVideoTextureEmissive&&r.enable(20),C.alphaToCoverage&&r.enable(21),C.numLightProbeGrids>0&&r.enable(22),C.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let C=f[v.type],U;if(C){let D=Vi[C];U=Cs.clone(D.uniforms)}else U=v.uniforms;return U}function _(v,C){let U=c.get(C);return U!==void 0?++U.usedTimes:(U=new i3(t,C,v,i),u.push(U),c.set(C,U)),U}function y(v){if(--v.usedTimes===0){let C=u.indexOf(v);u[C]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:u,dispose:E}}function l3(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function u3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function TC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function AC(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,g,S,x,d){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:g,materialVariant:r(f),groupOrder:S,renderOrder:f.renderOrder,z:x,group:d},t[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=g,m.materialVariant=r(f),m.groupOrder=S,m.renderOrder=f.renderOrder,m.z=x,m.group=d),e++,m}function l(f,h,g,S,x,d,m){m.reversedDepth===!0&&(x=-x);let _=o(f,h,g,S,x,d);g.transmission>0?n.push(_):g.transparent===!0?i.push(_):a.push(_)}function u(f,h,g,S,x,d){let m=o(f,h,g,S,x,d);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):a.unshift(m)}function c(f,h){a.length>1&&a.sort(f||u3),n.length>1&&n.sort(h||TC),i.length>1&&i.sort(h||TC)}function p(){for(let f=e,h=t.length;f<h;f++){let g=t[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:c}}function c3(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new AC,t.set(n,[r])):i>=s.length?(r=new AC,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function d3(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new H,color:new Ve};break;case"SpotLight":a={position:new H,direction:new H,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new H,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":a={direction:new H,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":a={color:new Ve,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=a,a}}}function f3(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var h3=0;function p3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function m3(t){let e=new d3,a=f3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let i=new H,s=new At,r=new At;function o(u){let c=0,p=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let h=0,g=0,S=0,x=0,d=0,m=0,_=0,y=0,T=0,E=0,v=0,C=0,U=0,D=0;u.sort(p3);for(let G=0,K=u.length;G<K;G++){let N=u[G],V=N.color,j=N.intensity,X=N.distance,oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===gr?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=V.r*j,p+=V.g*j,f+=V.b*j;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],j);D++}else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,le=a.get(N);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=oe;let Pe=ae.getViewportCount();for(let Xe=0;Xe<Pe;Xe++)n.sunShadowMatrix[S+Xe]=ae.getMatrix(Xe),n.sunShadowCascade[S+Xe]=ae._cascadeData[Xe];S+=Pe,g++}n.sun[h]=Y,h++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,le=a.get(N);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.directionalShadow[x]=le,n.directionalShadowMap[x]=oe,n.directionalShadowMatrix[x]=N.shadow.matrix,T++}n.directional[x]=Y,x++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(V).multiplyScalar(j),Y.distance=X,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[m]=Y;let ae=N.shadow;if(N.map&&(n.spotLightMap[C]=N.map,C++,ae.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[m]=ae.matrix,N.castShadow){let le=a.get(N);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.spotShadow[m]=le,n.spotShadowMap[m]=oe,v++}m++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(V).multiplyScalar(j),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=Y,_++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let ae=N.shadow,le=a.get(N);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,le.shadowCameraNear=ae.camera.near,le.shadowCameraFar=ae.camera.far,n.pointShadow[d]=le,n.pointShadowMap[d]=oe,n.pointShadowMatrix[d]=N.shadow.matrix,E++}n.point[d]=Y,d++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(j),Y.groundColor.copy(N.groundColor).multiplyScalar(j),n.hemi[y]=Y,y++}}_>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=f;let B=n.hash;(B.sunLength!==h||B.directionalLength!==x||B.pointLength!==d||B.spotLength!==m||B.rectAreaLength!==_||B.hemiLength!==y||B.numSunShadows!==g||B.numDirectionalShadows!==T||B.numPointShadows!==E||B.numSpotShadows!==v||B.numSpotMaps!==C||B.numLightProbes!==D)&&(n.sun.length=h,n.directional.length=x,n.spot.length=m,n.rectArea.length=_,n.point.length=d,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-U,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=D,B.sunLength=h,B.directionalLength=x,B.pointLength=d,B.spotLength=m,B.rectAreaLength=_,B.hemiLength=y,B.numSunShadows=g,B.numDirectionalShadows=T,B.numPointShadows=E,B.numSpotShadows=v,B.numSpotMaps=C,B.numLightProbes=D,n.version=h3++)}function l(u,c){let p=0,f=0,h=0,g=0,S=0,x=0,d=c.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){let y=u[m];if(y.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),p++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(d),f++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),r.identity(),s.copy(y.matrixWorld),s.premultiply(d),r.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),h++}else if(y.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),x++}}}return{setup:o,setupView:l,state:n}}function EC(t){let e=new m3(t),a=[],n=[],i=[];function s(p){c.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(a,p)}let c={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function g3(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new EC(t),e.set(i,[o])):s>=r.length?(o=new EC(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var x3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S3=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],y3=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],IC=new At,fd=new H,Ev=new H;function _3(t,e,a){let n=new ur,i=new ze,s=new ze,r=new $t,o=new up,l=new cp,u={},c=a.maxTextureSize,p={[mr]:wa,[wa]:mr,[_n]:_n},f=new Ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:x3,fragmentShader:v3}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ia;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Et(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let d=this.type;this.render=function(E,v,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===bp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jc);let U=t.getRenderTarget(),D=t.getActiveCubeFace(),B=t.getActiveMipmapLevel(),G=t.state;G.setBlending(_s),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let K=d!==this.type;K&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=E.length;N<V;N++){let j=E[N],X=j.shadow;if(X===void 0){qe("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let oe=X.getFrameExtents();i.multiply(oe),s.copy(X.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/oe.x),i.x=s.x*oe.x,X.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/oe.y),i.y=s.y*oe.y,X.mapSize.y=s.y));let Y=t.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||K===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Xl){if(j.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ea(i.x,i.y,{format:gr,type:Xa,minFilter:un,magFilter:un,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new ys(i.x,i.y,di),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Ss,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ka,X.map.depthTexture.magFilter=ka}else j.isPointLight?(X.map=new pd(i.x),X.map.depthTexture=new Oc(i.x,bi)):(X.map=new Ea(i.x,i.y),X.map.depthTexture=new ys(i.x,i.y,bi)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Ss,this.type===Jc?(X.map.depthTexture.compareFunction=Y?cv:uv,X.map.depthTexture.minFilter=un,X.map.depthTexture.magFilter=un):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ka,X.map.depthTexture.magFilter=ka);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let ae=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,C);let le=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:C.layers;for(let Pe=0;Pe<ae;Pe++){let Xe=X.getCamera(Pe);if(j.isPointLight){let te=X.camera,Me=X.matrix,Ee=j.distance||te.far;Ee!==te.far&&(te.far=Ee,te.updateProjectionMatrix()),fd.setFromMatrixPosition(j.matrixWorld),te.position.copy(fd),Ev.copy(te.position),Ev.add(S3[Pe]),te.up.copy(y3[Pe]),te.lookAt(Ev),te.updateMatrixWorld(),Me.makeTranslation(-fd.x,-fd.y,-fd.z),IC.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(IC,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)t.setRenderTarget(X.map,Pe),t.clear();else{Pe===0&&(t.setRenderTarget(X.map),t.clear());let te=X.getViewport(Pe);r.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),G.viewport(r)}n=X.getFrustum(Pe),y(v,C,Xe,j,le,this.type)}X.isPointLightShadow!==!0&&this.type===Xl&&m(X,C),X.needsUpdate=!1}d=this.type,x.needsUpdate=!1,t.setRenderTarget(U,D,B)};function m(E,v){let C=e.update(S);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ea(i.x,i.y,{format:gr,type:Xa}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(v,null,C,f,S,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(v,null,C,h,S,null)}function _(E,v,C,U){let D=null,B=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)D=B;else if(D=C.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=D.uuid,K=v.uuid,N=u[G];N===void 0&&(N={},u[G]=N);let V=N[K];V===void 0&&(V=D.clone(),N[K]=V,v.addEventListener("dispose",T)),D=V}if(D.visible=v.visible,D.wireframe=v.wireframe,U===Xl?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:p[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let G=t.properties.get(D);G.light=C}return D}function y(E,v,C,U,D,B){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Xl)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let N=e.update(E),V=E.material;if(Array.isArray(V)){let j=N.groups;for(let X=0,oe=j.length;X<oe;X++){let Y=j[X],ae=V[Y.materialIndex];if(ae&&ae.visible){let le=_(E,ae,U,B);E.onBeforeShadow(t,E,v,C,N,le,Y),t.renderBufferDirect(C,null,N,le,E,Y),E.onAfterShadow(t,E,v,C,N,le,Y)}}}else if(V.visible){let j=_(E,V,U,B);E.onBeforeShadow(t,E,v,C,N,j,null),t.renderBufferDirect(C,null,N,j,E,null),E.onAfterShadow(t,E,v,C,N,j,null)}}let K=E.children;for(let N=0,V=K.length;N<V;N++)y(K[N],v,C,U,D,B)}function T(E){E.target.removeEventListener("dispose",T);for(let C in u){let U=u[C],D=E.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function M3(t,e){function a(){let P=!1,Z=new $t,q=null,pe=new $t(0,0,0,0);return{setMask:function(fe){q!==fe&&!P&&(t.colorMask(fe,fe,fe,fe),q=fe)},setLocked:function(fe){P=fe},setClear:function(fe,me,Ue,Ke,ce){ce===!0&&(fe*=Ke,me*=Ke,Ue*=Ke),Z.set(fe,me,Ue,Ke),pe.equals(Z)===!1&&(t.clearColor(fe,me,Ue,Ke),pe.copy(Z))},reset:function(){P=!1,q=null,pe.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,q=null,pe=null,fe=null;return{setReversed:function(me){if(Z!==me){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Z=me;let Ke=fe;fe=null,this.setClear(Ke)}},getReversed:function(){return Z},setTest:function(me){me?be(t.DEPTH_TEST):Le(t.DEPTH_TEST)},setMask:function(me){q!==me&&!P&&(t.depthMask(me),q=me)},setFunc:function(me){if(Z&&(me=iC[me]),pe!==me){switch(me){case Yh:t.depthFunc(t.NEVER);break;case Zh:t.depthFunc(t.ALWAYS);break;case Kh:t.depthFunc(t.LESS);break;case Dl:t.depthFunc(t.LEQUAL);break;case Jh:t.depthFunc(t.EQUAL);break;case Qh:t.depthFunc(t.GEQUAL);break;case jh:t.depthFunc(t.GREATER);break;case $h:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pe=me}},setLocked:function(me){P=me},setClear:function(me){fe!==me&&(fe=me,Z&&(me=1-me),t.clearDepth(me))},reset:function(){P=!1,q=null,pe=null,fe=null,Z=!1}}}function i(){let P=!1,Z=null,q=null,pe=null,fe=null,me=null,Ue=null,Ke=null,ce=null;return{setTest:function(Be){P||(Be?be(t.STENCIL_TEST):Le(t.STENCIL_TEST))},setMask:function(Be){Z!==Be&&!P&&(t.stencilMask(Be),Z=Be)},setFunc:function(Be,Te,ge){(q!==Be||pe!==Te||fe!==ge)&&(t.stencilFunc(Be,Te,ge),q=Be,pe=Te,fe=ge)},setOp:function(Be,Te,ge){(me!==Be||Ue!==Te||Ke!==ge)&&(t.stencilOp(Be,Te,ge),me=Be,Ue=Te,Ke=ge)},setLocked:function(Be){P=Be},setClear:function(Be){ce!==Be&&(t.clearStencil(Be),ce=Be)},reset:function(){P=!1,Z=null,q=null,pe=null,fe=null,me=null,Ue=null,Ke=null,ce=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,c={},p={},f={},h=new WeakMap,g=[],S=null,x=!1,d=null,m=null,_=null,y=null,T=null,E=null,v=null,C=new Ve(0,0,0),U=0,D=!1,B=null,G=null,K=null,N=null,V=null,j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,oe=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=oe>=2);let ae=null,le={},Pe=t.getParameter(t.SCISSOR_BOX),Xe=t.getParameter(t.VIEWPORT),te=new $t().fromArray(Pe),Me=new $t().fromArray(Xe);function Ee(P,Z,q,pe){let fe=new Uint8Array(4),me=t.createTexture();t.bindTexture(P,me),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<q;Ue++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(Z,0,t.RGBA,1,1,pe,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(Z+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return me}let He={};He[t.TEXTURE_2D]=Ee(t.TEXTURE_2D,t.TEXTURE_2D,1),He[t.TEXTURE_CUBE_MAP]=Ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[t.TEXTURE_2D_ARRAY]=Ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),He[t.TEXTURE_3D]=Ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(t.DEPTH_TEST),r.setFunc(Dl),ea(!1),ot(Qx),be(t.CULL_FACE),Bt(_s);function be(P){c[P]!==!0&&(t.enable(P),c[P]=!0)}function Le(P){c[P]!==!1&&(t.disable(P),c[P]=!1)}function ke(P,Z){return f[P]!==Z?(t.bindFramebuffer(P,Z),f[P]=Z,P===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=Z),P===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ne(P,Z){let q=g,pe=!1;if(P){q=h.get(Z),q===void 0&&(q=[],h.set(Z,q));let fe=P.textures;if(q.length!==fe.length||q[0]!==t.COLOR_ATTACHMENT0){for(let me=0,Ue=fe.length;me<Ue;me++)q[me]=t.COLOR_ATTACHMENT0+me;q.length=fe.length,pe=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,pe=!0);pe&&t.drawBuffers(q)}function xt(P){return S!==P?(t.useProgram(P),S=P,!0):!1}let rt={[ro]:t.FUNC_ADD,[AL]:t.FUNC_SUBTRACT,[EL]:t.FUNC_REVERSE_SUBTRACT};rt[IL]=t.MIN,rt[wL]=t.MAX;let Qe={[RL]:t.ZERO,[DL]:t.ONE,[PL]:t.SRC_COLOR,[ev]:t.SRC_ALPHA,[kL]:t.SRC_ALPHA_SATURATE,[OL]:t.DST_COLOR,[UL]:t.DST_ALPHA,[NL]:t.ONE_MINUS_SRC_COLOR,[tv]:t.ONE_MINUS_SRC_ALPHA,[FL]:t.ONE_MINUS_DST_COLOR,[BL]:t.ONE_MINUS_DST_ALPHA,[zL]:t.CONSTANT_COLOR,[HL]:t.ONE_MINUS_CONSTANT_COLOR,[GL]:t.CONSTANT_ALPHA,[VL]:t.ONE_MINUS_CONSTANT_ALPHA};function Bt(P,Z,q,pe,fe,me,Ue,Ke,ce,Be){if(P===_s){x===!0&&(Le(t.BLEND),x=!1);return}if(x===!1&&(be(t.BLEND),x=!0),P!==TL){if(P!==d||Be!==D){if((m!==ro||T!==ro)&&(t.blendEquation(t.FUNC_ADD),m=ro,T=ro),Be)switch(P){case Yl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFunc(t.ONE,t.ONE);break;case jx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $x:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case Yl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case jx:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $x:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}_=null,y=null,E=null,v=null,C.set(0,0,0),U=0,d=P,D=Be}return}fe=fe||Z,me=me||q,Ue=Ue||pe,(Z!==m||fe!==T)&&(t.blendEquationSeparate(rt[Z],rt[fe]),m=Z,T=fe),(q!==_||pe!==y||me!==E||Ue!==v)&&(t.blendFuncSeparate(Qe[q],Qe[pe],Qe[me],Qe[Ue]),_=q,y=pe,E=me,v=Ue),(Ke.equals(C)===!1||ce!==U)&&(t.blendColor(Ke.r,Ke.g,Ke.b,ce),C.copy(Ke),U=ce),d=P,D=!1}function Ot(P,Z){P.side===_n?Le(t.CULL_FACE):be(t.CULL_FACE);let q=P.side===wa;Z&&(q=!q),ea(q),P.blending===Yl&&P.transparent===!1?Bt(_s):Bt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),s.setMask(P.colorWrite);let pe=P.stencilWrite;o.setTest(pe),pe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(t.SAMPLE_ALPHA_TO_COVERAGE):Le(t.SAMPLE_ALPHA_TO_COVERAGE)}function ea(P){B!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),B=P)}function ot(P){P!==LL?(be(t.CULL_FACE),P!==G&&(P===Qx?t.cullFace(t.BACK):P===CL?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Le(t.CULL_FACE),G=P}function za(P){P!==K&&(X&&t.lineWidth(P),K=P)}function Pt(P,Z,q){P?(be(t.POLYGON_OFFSET_FILL),(N!==Z||V!==q)&&(N=Z,V=q,r.getReversed()&&(Z=-Z,q=-q),t.polygonOffset(Z,q))):Le(t.POLYGON_OFFSET_FILL)}function ba(P){P?be(t.SCISSOR_TEST):Le(t.SCISSOR_TEST)}function Nt(P){P===void 0&&(P=t.TEXTURE0+j-1),ae!==P&&(t.activeTexture(P),ae=P)}function oa(P,Z,q){q===void 0&&(ae===null?q=t.TEXTURE0+j-1:q=ae);let pe=le[q];pe===void 0&&(pe={type:void 0,texture:void 0},le[q]=pe),(pe.type!==P||pe.texture!==Z)&&(ae!==q&&(t.activeTexture(q),ae=q),t.bindTexture(P,Z||He[P]),pe.type=P,pe.texture=Z)}function F(){let P=le[ae];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ya(){try{t.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ct(){try{t.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Mt(){try{t.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Se(){try{t.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ye(){try{t.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ee(){try{t.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ie(){try{t.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function I(){try{t.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function M(){try{t.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function O(){try{t.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function re(P){return p[P]!==void 0?p[P]:t.getParameter(P)}function W(P,Z){p[P]!==Z&&(t.pixelStorei(P,Z),p[P]=Z)}function k(P){te.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),te.copy(P))}function he(P){Me.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),Me.copy(P))}function Q(P,Z){let q=u.get(Z);q===void 0&&(q=new WeakMap,u.set(Z,q));let pe=q.get(P);pe===void 0&&(pe=t.getUniformBlockIndex(Z,P.name),t.uniformBlockBinding(Z,pe,pe),q.set(P,pe))}function $(P,Z,q){let fe=u.get(Z).get(P);l[fe]!==q&&(t.bindBufferBase(t.UNIFORM_BUFFER,fe,q),l[fe]=q)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},p={},ae=null,le={},f={},l={},h=new WeakMap,g=[],S=null,x=!1,d=null,m=null,_=null,y=null,T=null,E=null,v=null,C=new Ve(0,0,0),U=0,D=!1,B=null,G=null,K=null,N=null,V=null,te.set(0,0,t.canvas.width,t.canvas.height),Me.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:be,disable:Le,bindFramebuffer:ke,drawBuffers:Ne,useProgram:xt,setBlending:Bt,setMaterial:Ot,setFlipSided:ea,setCullFace:ot,setLineWidth:za,setPolygonOffset:Pt,setScissorTest:ba,activeTexture:Nt,bindTexture:oa,unbindTexture:F,compressedTexImage2D:Ya,compressedTexImage3D:ct,texImage2D:M,texImage3D:O,pixelStorei:W,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:$,texStorage2D:Ie,texStorage3D:I,texSubImage2D:Mt,texSubImage3D:Se,compressedTexSubImage2D:ye,compressedTexSubImage3D:ee,scissor:k,viewport:he,reset:ue}}function b3(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ze,c=new WeakMap,p=new Set,f,h=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,M){return x?new OffscreenCanvas(I,M):Lc("canvas")}function m(I,M,O){let re=1,W=Ie(I);if((W.width>O||W.height>O)&&(re=O/Math.max(W.width,W.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let k=Math.floor(re*W.width),he=Math.floor(re*W.height);f===void 0&&(f=d(k,he));let Q=M?d(k,he):f;return Q.width=k,Q.height=he,Q.getContext("2d").drawImage(I,0,0,k,he),qe("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+k+"x"+he+")."),Q}else return"data"in I&&qe("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),I;return I}function _(I){return I.generateMipmaps}function y(I){t.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(I,M,O,re,W,k=!1){if(I!==null){if(t[I]!==void 0)return t[I];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;re&&(he=e.get("EXT_texture_norm16"),he||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===t.RED&&(O===t.FLOAT&&(Q=t.R32F),O===t.HALF_FLOAT&&(Q=t.R16F),O===t.UNSIGNED_BYTE&&(Q=t.R8),O===t.UNSIGNED_SHORT&&he&&(Q=he.R16_EXT),O===t.SHORT&&he&&(Q=he.R16_SNORM_EXT)),M===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(Q=t.R8UI),O===t.UNSIGNED_SHORT&&(Q=t.R16UI),O===t.UNSIGNED_INT&&(Q=t.R32UI),O===t.BYTE&&(Q=t.R8I),O===t.SHORT&&(Q=t.R16I),O===t.INT&&(Q=t.R32I)),M===t.RG&&(O===t.FLOAT&&(Q=t.RG32F),O===t.HALF_FLOAT&&(Q=t.RG16F),O===t.UNSIGNED_BYTE&&(Q=t.RG8),O===t.UNSIGNED_SHORT&&he&&(Q=he.RG16_EXT),O===t.SHORT&&he&&(Q=he.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(Q=t.RG8UI),O===t.UNSIGNED_SHORT&&(Q=t.RG16UI),O===t.UNSIGNED_INT&&(Q=t.RG32UI),O===t.BYTE&&(Q=t.RG8I),O===t.SHORT&&(Q=t.RG16I),O===t.INT&&(Q=t.RG32I)),M===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),O===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),O===t.UNSIGNED_INT&&(Q=t.RGB32UI),O===t.BYTE&&(Q=t.RGB8I),O===t.SHORT&&(Q=t.RGB16I),O===t.INT&&(Q=t.RGB32I)),M===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),O===t.UNSIGNED_INT&&(Q=t.RGBA32UI),O===t.BYTE&&(Q=t.RGBA8I),O===t.SHORT&&(Q=t.RGBA16I),O===t.INT&&(Q=t.RGBA32I)),M===t.RGB&&(O===t.UNSIGNED_SHORT&&he&&(Q=he.RGB16_EXT),O===t.SHORT&&he&&(Q=he.RGB16_SNORM_EXT),O===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),M===t.RGBA){let $=k?bc:ut.getTransfer(W);O===t.FLOAT&&(Q=t.RGBA32F),O===t.HALF_FLOAT&&(Q=t.RGBA16F),O===t.UNSIGNED_BYTE&&(Q=$===_t?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT&&he&&(Q=he.RGBA16_EXT),O===t.SHORT&&he&&(Q=he.RGBA16_SNORM_EXT),O===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(I,M){let O;return I?M===null||M===bi||M===uo?O=t.DEPTH24_STENCIL8:M===di?O=t.DEPTH32F_STENCIL8:M===Kl&&(O=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===uo?O=t.DEPTH_COMPONENT24:M===di?O=t.DEPTH_COMPONENT32F:M===Kl&&(O=t.DEPTH_COMPONENT16),O}function C(I,M){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==ka&&I.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function U(I){let M=new WeakRef(I);n.get(I).__ref=M,g.add(M),S.register(I,M,M)}function D(I){let M=n.get(I).__ref;M!==void 0&&(g.delete(M),S.unregister(M))}function B(I){K(I.target)}function G(I){N(I.target)}function K(I){I.removeEventListener("dispose",B),D(I),j(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&p.delete(I)}function N(I){I.removeEventListener("dispose",G),D(I),oe(I)}function V(){for(let I of g){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):K(M))}g.clear(),p.clear()}function j(I){let M=n.get(I);if(M.__webglInit===void 0)return;let O=I.source,re=h.get(O);if(re){let W=re[M.__cacheKey];W.usedTimes--,W.usedTimes===0&&X(I),Object.keys(re).length===0&&h.delete(O)}n.remove(I)}function X(I){let M=n.get(I);t.deleteTexture(M.__webglTexture);let O=I.source,re=h.get(O);delete re[M.__cacheKey],r.memory.textures--}function oe(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let O=I.depthTexture;if(O&&O.renderTarget===I&&K(O),I.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let k=0;k<M.__webglFramebuffer[W].length;k++)t.deleteFramebuffer(M.__webglFramebuffer[W][k]);else t.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)t.deleteFramebuffer(M.__webglFramebuffer[W]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=I.textures;for(let W=0,k=re.length;W<k;W++){let he=n.get(re[W]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),r.memory.textures--),n.remove(re[W])}n.remove(I)}let Y=0;function ae(){Y=0}function le(){return Y}function Pe(I){Y=I}function Xe(){let I=Y;return I>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,I}function te(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Me(I,M){let O=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){let re=I.image;if(re===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(O,I,M);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+M)}function Ee(I,M){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){Ot(O,I,M);return}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+M)}function He(I,M){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){Ot(O,I,M);return}a.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+M)}function be(I,M){let O=n.get(I);if(I.version>0&&O.__version!==I.version){ea(O,I,M);return}a.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+M)}let Le={[ln]:t.REPEAT,[Ui]:t.CLAMP_TO_EDGE,[ep]:t.MIRRORED_REPEAT},ke={[ka]:t.NEAREST,[XL]:t.NEAREST_MIPMAP_NEAREST,[id]:t.NEAREST_MIPMAP_LINEAR,[un]:t.LINEAR,[Ap]:t.LINEAR_MIPMAP_NEAREST,[Ms]:t.LINEAR_MIPMAP_LINEAR},Ne={[JL]:t.NEVER,[dv]:t.ALWAYS,[QL]:t.LESS,[uv]:t.LEQUAL,[jL]:t.EQUAL,[cv]:t.GEQUAL,[$L]:t.GREATER,[eC]:t.NOTEQUAL};function xt(I,M){if(M.type===di&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===un||M.magFilter===Ap||M.magFilter===id||M.magFilter===Ms||M.minFilter===un||M.minFilter===Ap||M.minFilter===id||M.minFilter===Ms)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,Le[M.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,Le[M.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,Le[M.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,ke[M.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,ke[M.minFilter]),M.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ka||M.minFilter!==id&&M.minFilter!==Ms||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function rt(I,M){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",B),U(M));let re=M.source,W=h.get(re);W===void 0&&(W={},h.set(re,W));let k=te(M);if(k!==I.__cacheKey){W[k]===void 0&&(W[k]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,O=!0),W[k].usedTimes++;let he=W[I.__cacheKey];he!==void 0&&(W[I.__cacheKey].usedTimes--,he.usedTimes===0&&X(M)),I.__cacheKey=k,I.__webglTexture=W[k].texture}return O}function Qe(I,M,O){return Math.floor(Math.floor(I/O)/M)}function Bt(I,M,O,re){let k=I.updateRanges;if(k.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,O,re,M.data);else{k.sort((P,Z)=>P.start-Z.start);let he=0;for(let P=1;P<k.length;P++){let Z=k[he],q=k[P],pe=Z.start+Z.count,fe=Qe(q.start,M.width,4),me=Qe(Z.start,M.width,4);q.start<=pe+1&&fe===me&&Qe(q.start+q.count-1,M.width,4)===fe?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++he,k[he]=q)}k.length=he+1;let Q=a.getParameter(t.UNPACK_ROW_LENGTH),$=a.getParameter(t.UNPACK_SKIP_PIXELS),ue=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let P=0,Z=k.length;P<Z;P++){let q=k[P],pe=Math.floor(q.start/4),fe=Math.ceil(q.count/4),me=pe%M.width,Ue=Math.floor(pe/M.width),Ke=fe,ce=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,me),a.pixelStorei(t.UNPACK_SKIP_ROWS,Ue),a.texSubImage2D(t.TEXTURE_2D,0,me,Ue,Ke,ce,O,re,M.data)}I.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,Q),a.pixelStorei(t.UNPACK_SKIP_PIXELS,$),a.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function Ot(I,M,O){let re=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=t.TEXTURE_3D);let W=rt(I,M),k=M.source;a.bindTexture(re,I.__webglTexture,t.TEXTURE0+O);let he=n.get(k);if(k.version!==he.__version||W===!0){if(a.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ce=ut.getPrimaries(ut.workingColorSpace),Be=M.colorSpace===Ls?null:ut.getPrimaries(M.colorSpace),Te=M.colorSpace===Ls||ce===Be?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let $=m(M.image,!1,i.maxTextureSize);$=ee(M,$);let ue=s.convert(M.format,M.colorSpace),P=s.convert(M.type),Z=E(M.internalFormat,ue,P,M.normalized,M.colorSpace,M.isVideoTexture);xt(re,M);let q,pe=M.mipmaps,fe=M.isVideoTexture!==!0,me=he.__version===void 0||W===!0,Ue=k.dataReady,Ke=C(M,$);if(M.isDepthTexture)Z=v(M.format===bs,M.type),me&&(fe?a.texStorage2D(t.TEXTURE_2D,1,Z,$.width,$.height):a.texImage2D(t.TEXTURE_2D,0,Z,$.width,$.height,0,ue,P,null));else if(M.isDataTexture)if(pe.length>0){fe&&me&&a.texStorage2D(t.TEXTURE_2D,Ke,Z,pe[0].width,pe[0].height);for(let ce=0,Be=pe.length;ce<Be;ce++)q=pe[ce],fe?Ue&&a.texSubImage2D(t.TEXTURE_2D,ce,0,0,q.width,q.height,ue,P,q.data):a.texImage2D(t.TEXTURE_2D,ce,Z,q.width,q.height,0,ue,P,q.data);M.generateMipmaps=!1}else fe?(me&&a.texStorage2D(t.TEXTURE_2D,Ke,Z,$.width,$.height),Ue&&Bt(M,$,ue,P)):a.texImage2D(t.TEXTURE_2D,0,Z,$.width,$.height,0,ue,P,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&me&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Ke,Z,pe[0].width,pe[0].height,$.depth);for(let ce=0,Be=pe.length;ce<Be;ce++)if(q=pe[ce],M.format!==Li)if(ue!==null)if(fe){if(Ue)if(M.layerUpdates.size>0){let Te=_v(q.width,q.height,M.format,M.type);for(let ge of M.layerUpdates){let st=q.data.subarray(ge*Te/q.data.BYTES_PER_ELEMENT,(ge+1)*Te/q.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,ge,q.width,q.height,1,ue,st)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,$.depth,ue,q.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ce,Z,q.width,q.height,$.depth,0,q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ue&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,q.width,q.height,$.depth,ue,P,q.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ce,Z,q.width,q.height,$.depth,0,ue,P,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&me&&a.texStorage2D(t.TEXTURE_2D,Ke,Z,pe[0].width,pe[0].height);for(let ce=0,Be=pe.length;ce<Be;ce++)q=pe[ce],M.format!==Li?ue!==null?fe?Ue&&a.compressedTexSubImage2D(t.TEXTURE_2D,ce,0,0,q.width,q.height,ue,q.data):a.compressedTexImage2D(t.TEXTURE_2D,ce,Z,q.width,q.height,0,q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ue&&a.texSubImage2D(t.TEXTURE_2D,ce,0,0,q.width,q.height,ue,P,q.data):a.texImage2D(t.TEXTURE_2D,ce,Z,q.width,q.height,0,ue,P,q.data)}else if(M.isDataArrayTexture)if(fe){if(me&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Ke,Z,$.width,$.height,$.depth),Ue)if(M.layerUpdates.size>0){let ce=_v($.width,$.height,M.format,M.type);for(let Be of M.layerUpdates){let Te=$.data.subarray(Be*ce/$.data.BYTES_PER_ELEMENT,(Be+1)*ce/$.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Be,$.width,$.height,1,ue,P,Te)}M.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,P,$.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Z,$.width,$.height,$.depth,0,ue,P,$.data);else if(M.isData3DTexture)fe?(me&&a.texStorage3D(t.TEXTURE_3D,Ke,Z,$.width,$.height,$.depth),Ue&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,P,$.data)):a.texImage3D(t.TEXTURE_3D,0,Z,$.width,$.height,$.depth,0,ue,P,$.data);else if(M.isFramebufferTexture){if(me)if(fe)a.texStorage2D(t.TEXTURE_2D,Ke,Z,$.width,$.height);else{let ce=$.width,Be=$.height;for(let Te=0;Te<Ke;Te++)a.texImage2D(t.TEXTURE_2D,Te,Z,ce,Be,0,ue,P,null),ce>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){let ce=t.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),$.parentNode!==ce){ce.appendChild($),p.add(M),ce.onpaint=Be=>{let Te=Be.changedElements;for(let ge of p)Te.includes(ge.image)&&(ge.needsUpdate=!0)},ce.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,$);else{let Te=t.RGBA,ge=t.RGBA,st=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Te,ge,st,$)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(pe.length>0){if(fe&&me){let ce=Ie(pe[0]);a.texStorage2D(t.TEXTURE_2D,Ke,Z,ce.width,ce.height)}for(let ce=0,Be=pe.length;ce<Be;ce++)q=pe[ce],fe?Ue&&a.texSubImage2D(t.TEXTURE_2D,ce,0,0,ue,P,q):a.texImage2D(t.TEXTURE_2D,ce,Z,ue,P,q);M.generateMipmaps=!1}else if(fe){if(me){let ce=Ie($);a.texStorage2D(t.TEXTURE_2D,Ke,Z,ce.width,ce.height)}Ue&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,P,$)}else a.texImage2D(t.TEXTURE_2D,0,Z,ue,P,$);_(M)&&M.mipmapsAutoUpdate===!0&&y(re),he.__version=k.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ea(I,M,O){if(M.image.length!==6)return;let re=rt(I,M),W=M.source;a.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+O);let k=n.get(W);if(W.version!==k.__version||re===!0){a.activeTexture(t.TEXTURE0+O);let he=ut.getPrimaries(ut.workingColorSpace),Q=M.colorSpace===Ls?null:ut.getPrimaries(M.colorSpace),$=M.colorSpace===Ls||he===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,Z=[];for(let ge=0;ge<6;ge++)!ue&&!P?Z[ge]=m(M.image[ge],!0,i.maxCubemapSize):Z[ge]=P?M.image[ge].image:M.image[ge],Z[ge]=ee(M,Z[ge]);let q=Z[0],pe=s.convert(M.format,M.colorSpace),fe=s.convert(M.type),me=E(M.internalFormat,pe,fe,M.normalized,M.colorSpace),Ue=M.isVideoTexture!==!0,Ke=k.__version===void 0||re===!0,ce=W.dataReady,Be=C(M,q);xt(t.TEXTURE_CUBE_MAP,M);let Te;if(M.isDepthTexture){if(me=v(M.format===bs,M.type),Ke)if(Ue)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,me,q.width,q.height);else for(let ge=0;ge<6;ge++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,q.width,q.height,0,pe,fe,null)}else if(ue){Ue&&Ke&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Be,me,q.width,q.height);for(let ge=0;ge<6;ge++){Te=Z[ge].mipmaps;for(let st=0;st<Te.length;st++){let Kt=Te[st];M.format!==Li?pe!==null?Ue?ce&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,0,0,Kt.width,Kt.height,pe,Kt.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,me,Kt.width,Kt.height,0,Kt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ce&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,0,0,Kt.width,Kt.height,pe,fe,Kt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,me,Kt.width,Kt.height,0,pe,fe,Kt.data)}}}else{if(Te=M.mipmaps,Ue&&Ke){Te.length>0&&Be++;let ge=Ie(Z[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Be,me,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(P){Ue?ce&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Z[ge].width,Z[ge].height,pe,fe,Z[ge].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,Z[ge].width,Z[ge].height,0,pe,fe,Z[ge].data);for(let st=0;st<Te.length;st++){let tn=Te[st].image[ge].image;Ue?ce&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,0,0,tn.width,tn.height,pe,fe,tn.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,me,tn.width,tn.height,0,pe,fe,tn.data)}}else{Ue?ce&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,pe,fe,Z[ge]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,pe,fe,Z[ge]);for(let st=0;st<Te.length;st++){let Kt=Te[st];Ue?ce&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,0,0,pe,fe,Kt.image[ge]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,me,pe,fe,Kt.image[ge])}}}_(M)&&M.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),k.__version=W.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ot(I,M,O,re,W,k){let he=s.convert(O.format,O.colorSpace),Q=s.convert(O.type),$=E(O.internalFormat,he,Q,O.normalized,O.colorSpace),ue=n.get(M),P=n.get(O);if(P.__renderTarget=M,!ue.__hasExternalTextures){let Z=Math.max(1,M.width>>k),q=Math.max(1,M.height>>k);W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY?a.texImage3D(W,k,$,Z,q,M.depth,0,he,Q,null):a.texImage2D(W,k,$,Z,q,0,he,Q,null)}a.bindFramebuffer(t.FRAMEBUFFER,I),Se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,W,P.__webglTexture,0,Mt(M)):(W===t.TEXTURE_2D||W>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,W,P.__webglTexture,k),a.bindFramebuffer(t.FRAMEBUFFER,null)}function za(I,M,O){if(t.bindRenderbuffer(t.RENDERBUFFER,I),M.depthBuffer){let re=M.depthTexture,W=re&&re.isDepthTexture?re.type:null,k=v(M.stencilBuffer,W),he=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(M),k,M.width,M.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(M),k,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,k,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,I)}else{let re=M.textures;for(let W=0;W<re.length;W++){let k=re[W],he=s.convert(k.format,k.colorSpace),Q=s.convert(k.type),$=E(k.internalFormat,he,Q,k.normalized,k.colorSpace);Se(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(M),$,M.width,M.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(M),$,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,$,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pt(I,M,O){let re=M.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(M.depthTexture);W.__renderTarget=M;let k=re?M.depthTexture.image[0]:M.depthTexture.image;(!W.__webglTexture||k.width!==M.width||k.height!==M.height)&&(k.width=M.width,k.height=M.height,M.depthTexture.needsUpdate=!0),re?be(M.depthTexture,0):Me(M.depthTexture,0);let he=W.__webglTexture,Q=Mt(M),$=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,ue=M.depthTexture.format===bs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ss)Se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,$,he,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,ue,$,he,0);else if(M.depthTexture.format===bs)Se(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,$,he,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,ue,$,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ba(I){let M=n.get(I),O=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",W)};re.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=re}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let re=0;re<6;re++)Pt(M.__webglFramebuffer[re],I,re);else I.texture.mipmaps.length>0?Pt(M.__webglFramebuffer[0],I,0):Pt(M.__webglFramebuffer,I,0);else if(O){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=t.createRenderbuffer(),za(M.__webglDepthbuffer[re],I,!1);else{let W=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,k=M.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,k),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,k)}}else if(I.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),za(M.__webglDepthbuffer,I,!1);else{let W=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,k=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,k),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,k)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(I,M,O){let re=n.get(I);M!==void 0&&ot(re.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&ba(I)}function oa(I){let M=I.texture,O=n.get(I),re=n.get(M);I.addEventListener("dispose",G),U(I);let W=I.textures,k=I.isWebGLCubeRenderTarget===!0,he=W.length>1;if(he||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=M.version,r.memory.textures++),k){O.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){O.__webglFramebuffer[Q]=[];for(let $=0;$<M.mipmaps.length;$++)O.__webglFramebuffer[Q][$]=t.createFramebuffer()}else O.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)O.__webglFramebuffer[Q]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(he)for(let Q=0,$=W.length;Q<$;Q++){let ue=n.get(W[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),r.memory.textures++)}if(I.samples>0&&Se(I)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Q=0;Q<W.length;Q++){let $=W[Q];O.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[Q]);let ue=s.convert($.format,$.colorSpace),P=s.convert($.type),Z=E($.internalFormat,ue,P,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),q=Mt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,Z,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,O.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),za(O.__webglDepthRenderbuffer,I,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(k){a.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),xt(t.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ot(O.__webglFramebuffer[Q][$],I,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else ot(O.__webglFramebuffer[Q],I,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(M)?y(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}else if(he){for(let Q=0,$=W.length;Q<$;Q++){let ue=W[Q],P=n.get(ue),Z=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(Z,P.__webglTexture),xt(Z,ue),ot(O.__webglFramebuffer,I,ue,t.COLOR_ATTACHMENT0+Q,Z,0),_(ue)&&y(Z)}a.unbindTexture()}else{let Q=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(Q,re.__webglTexture),xt(Q,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ot(O.__webglFramebuffer[$],I,M,t.COLOR_ATTACHMENT0,Q,$);else ot(O.__webglFramebuffer,I,M,t.COLOR_ATTACHMENT0,Q,0);_(M)?y(Q):M.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}I.depthBuffer&&ba(I)}function F(I){let M=I.textures;for(let O=0,re=M.length;O<re;O++){let W=M[O];if(_(W)&&W.mipmapsAutoUpdate===!0){let k=T(I),he=n.get(W).__webglTexture;a.bindTexture(k,he),y(k),a.unbindTexture()}}}let Ya=[];function ct(I){if(I.samples>0){if(Se(I)===!1){let M=I.textures,O=I.width,re=I.height,W=t.COLOR_BUFFER_BIT,k=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=n.get(I),Q=M.length>1;if(Q)for(let ue=0;ue<M.length;ue++)a.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(W|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(W|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let P=n.get(M[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,P,0)}t.blitFramebuffer(0,0,O,re,0,0,O,re,W,t.NEAREST),l===!0&&(Ya.length=0,Ya.push(t.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ya.push(k),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ya))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<M.length;ue++){a.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let P=n.get(M[ue]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,P,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function Mt(I){return Math.min(i.maxSamples,I.samples)}function Se(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ye(I){let M=r.render.frame;c.get(I)!==M&&(c.set(I,M),I.update())}function ee(I,M){let O=I.colorSpace,re=I.format,W=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==Mc&&O!==Ls&&(ut.getTransfer(O)===_t?(re!==Li||W!==Mn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",O)),M}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=Xe,this.resetTextureUnits=ae,this.getTextureUnits=le,this.setTextureUnits=Pe,this.setTexture2D=Me,this.setTexture2DArray=Ee,this.setTexture3D=He,this.setTextureCube=be,this.rebindTextures=Nt,this.setupRenderTarget=oa,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ba,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Se,this.dispose=V}function L3(t,e){function a(n,i=Ls){let s,r=ut.getTransfer(i);if(n===Mn)return t.UNSIGNED_BYTE;if(n===Ip)return t.UNSIGNED_SHORT_4_4_4_4;if(n===wp)return t.UNSIGNED_SHORT_5_5_5_1;if(n===sv)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===rv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===nv)return t.BYTE;if(n===iv)return t.SHORT;if(n===Kl)return t.UNSIGNED_SHORT;if(n===Ep)return t.INT;if(n===bi)return t.UNSIGNED_INT;if(n===di)return t.FLOAT;if(n===Xa)return t.HALF_FLOAT;if(n===ov)return t.ALPHA;if(n===lv)return t.RGB;if(n===Li)return t.RGBA;if(n===Ss)return t.DEPTH_COMPONENT;if(n===bs)return t.DEPTH_STENCIL;if(n===Rp)return t.RED;if(n===Dp)return t.RED_INTEGER;if(n===gr)return t.RG;if(n===Pp)return t.RG_INTEGER;if(n===Np)return t.RGBA_INTEGER;if(n===sd||n===rd||n===od||n===ld)if(r===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sd)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===od)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ld)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===od)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ld)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Up||n===Bp||n===Op||n===Fp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Up)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Op)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kp||n===zp||n===Hp||n===Gp||n===Vp||n===ud||n===qp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kp||n===zp)return r===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gp)return s.COMPRESSED_R11_EAC;if(n===Vp)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ud)return s.COMPRESSED_RG11_EAC;if(n===qp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wp||n===Xp||n===Yp||n===Zp||n===Kp||n===Jp||n===Qp||n===jp||n===$p||n===em||n===tm||n===am||n===nm||n===im)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jp)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$p)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===em)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tm)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===am)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nm)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===im)return r===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sm||n===rm||n===om)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===sm)return r===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rm)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===om)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lm||n===um||n===cd||n===cm)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===lm)return s.COMPRESSED_RED_RGTC1_EXT;if(n===um)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cm)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T3=`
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

}`,Uv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Fc(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Ma({vertexShader:C3,fragmentShader:T3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Et(new kc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bv=class extends Bi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,p=null,f=null,h=null,g=null,S=typeof XRWebGLBinding<"u",x=new Uv,d={},m=a.getContextAttributes(),_=null,y=null,T=[],E=[],v=new ze,C=null,U=null,D=new $a;D.viewport=new $t;let B=new $a;B.viewport=new $t;let G=[D,B],K=new _p,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Me=T[te];return Me===void 0&&(Me=new Fl,T[te]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(te){let Me=T[te];return Me===void 0&&(Me=new Fl,T[te]=Me),Me.getGripSpace()},this.getHand=function(te){let Me=T[te];return Me===void 0&&(Me=new Fl,T[te]=Me),Me.getHandSpace()};function j(te){let Me=E.indexOf(te.inputSource);if(Me===-1)return;let Ee=T[Me];Ee!==void 0&&(Ee.update(te.inputSource,te.frame,u||r),Ee.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",oe);for(let te=0;te<T.length;te++){let Me=E[te];Me!==null&&(E[te]=null,T[te].disconnect(Me))}N=null,V=null,x.reset();for(let te in d)delete d[te];if(e.setRenderTarget(_),h=null,f=null,p=null,i=null,y=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),U!==null){let te=U.camera;te.fov=U.fov,te.zoom=U.zoom,te.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",X),i.addEventListener("inputsourceschange",oe),m.xrCompatible!==!0&&await a.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,He=null,be=null;m.depth&&(be=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Ee=m.stencil?bs:Ss,He=m.stencil?uo:bi);let Le={colorFormat:a.RGBA8,depthFormat:be,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(Le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ea(f.textureWidth,f.textureHeight,{format:Li,type:Mn,depthTexture:new ys(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Ee),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ea(h.framebufferWidth,h.framebufferHeight,{format:Li,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(te){for(let Me=0;Me<te.removed.length;Me++){let Ee=te.removed[Me],He=E.indexOf(Ee);He>=0&&(E[He]=null,T[He].disconnect(Ee))}for(let Me=0;Me<te.added.length;Me++){let Ee=te.added[Me],He=E.indexOf(Ee);if(He===-1){for(let Le=0;Le<T.length;Le++)if(Le>=E.length){E.push(Ee),He=Le;break}else if(E[Le]===null){E[Le]=Ee,He=Le;break}if(He===-1)break}let be=T[He];be&&be.connect(Ee)}}function Y(te,Me){Me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let Me=te.near,Ee=te.far;x.texture!==null&&(x.depthNear>0&&(Me=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),K.near=B.near=D.near=Me,K.far=B.far=D.far=Ee,(N!==K.near||V!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),N=K.near,V=K.far),K.layers.mask=te.layers.mask|6,D.layers.mask=K.layers.mask&-5,B.layers.mask=K.layers.mask&-3;let He=te.parent,be=K.cameras;Y(K,He);for(let Le=0;Le<be.length;Le++)Y(be[Le],He);K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&te.isPerspectiveCamera&&(U={camera:te,fov:te.fov,zoom:te.zoom}),ae(te,K,He)};function ae(te,Me,Ee){Ee===null?te.matrix.copy(Me.matrixWorld):(te.matrix.copy(Ee.matrixWorld),te.matrix.invert(),te.matrix.multiply(Me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Me.projectionMatrix),te.projectionMatrixInverse.copy(Me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ul*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(K)},this.getCameraTexture=function(te){return d[te]};let le=null;function Pe(te,Me){if(c=Me.getViewerPose(u||r),g=Me,c!==null){let Ee=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let He=!1;Ee.length!==K.cameras.length&&(K.cameras.length=0,He=!0);for(let Ne=0;Ne<Ee.length;Ne++){let xt=Ee[Ne],rt=null;if(h!==null)rt=h.getViewport(xt);else{let Bt=p.getViewSubImage(f,xt);rt=Bt.viewport,Ne===0&&(e.setRenderTargetTextures(y,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(y))}let Qe=G[Ne];Qe===void 0&&(Qe=new $a,Qe.layers.enable(Ne),Qe.viewport=new $t,G[Ne]=Qe),Qe.matrix.fromArray(xt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(xt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(rt.x,rt.y,rt.width,rt.height),Ne===0&&(K.matrix.copy(Qe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),He===!0&&K.cameras.push(Qe)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Ne=p.getDepthInformation(Ee[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(Ne,i.renderState)}if(be&&be.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let Ne=0;Ne<Ee.length;Ne++){let xt=Ee[Ne].camera;if(xt){let rt=d[xt];rt||(rt=new Fc,d[xt]=rt);let Qe=p.getCameraImage(xt);rt.sourceTexture=Qe}}}}for(let Ee=0;Ee<T.length;Ee++){let He=E[Ee],be=T[Ee];He!==null&&be!==void 0&&be.update(He,Me,u||r)}le&&le(te,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let Xe=new wC;Xe.setAnimationLoop(Pe),this.setAnimationLoop=function(te){le=te},this.dispose=function(){}}},A3=new At,zC=new $e;zC.set(-1,0,0,0,1,0,0,0,1);function E3(t,e){function a(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,vv(t)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function i(x,d,m,_,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(x,d):d.isMeshLambertMaterial?(s(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(x,d),p(x,d)):d.isMeshPhongMaterial?(s(x,d),c(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(x,d),f(x,d),d.isMeshPhysicalMaterial&&h(x,d,y)):d.isMeshMatcapMaterial?(s(x,d),g(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),S(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(r(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?l(x,d,m,_):d.isSpriteMaterial?u(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,a(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,a(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===wa&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,a(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===wa&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,a(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,a(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,a(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let m=e.get(d),_=m.envMap,y=m.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(A3.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(zC),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,a(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,a(d.aoMap,x.aoMapTransform))}function r(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,a(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,m,_){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*m,x.scale.value=_*.5,d.map&&(x.map.value=d.map,a(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,a(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,a(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function p(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,a(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,a(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function h(x,d,m){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,a(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,a(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,a(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,a(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,a(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,a(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===wa&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,a(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,a(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=m.texture,x.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,a(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,a(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,a(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,a(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,a(d.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,d){d.matcap&&(x.matcap.value=d.matcap)}function S(x,d){let m=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(m.matrixWorld),x.nearDistance.value=m.shadow.camera.near,x.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I3(t,e,a,n){let i={},s={};function r(m,_){let y=_.program;n.uniformBlockBinding(m,y,i[m.id])}function o(m,_){let y=i[m.id];y===void 0&&(g(m),y=l(m),i[m.id]=y,m.addEventListener("dispose",x));let T=_.program;n.updateUBOMapping(m,T);let E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){let _=t.createBuffer(),y=m.__size,T=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,y,T),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function u(m){let _=i[m.id],y=m.uniforms,T=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let E=0,v=y.length;E<v;E++){let C=y[E];if(Array.isArray(C))for(let U=0,D=C.length;U<D;U++)c(C[U],E,U,T);else c(C,E,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(m,_,y,T){if(f(m,_,y,T)===!0){let E=m.__offset,v=m.value;if(Array.isArray(v)){let C=0;for(let U=0;U<v.length;U++){let D=v[U],B=S(D,!0);p(D,m.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,m.__data)}}function p(m,_,y){typeof m=="number"||typeof m=="boolean"?_[y]=m:m.isMatrix3?(_[y]=m.elements[0],_[y+1]=m.elements[1],_[y+2]=m.elements[2],_[y+3]=0,_[y+4]=m.elements[3],_[y+5]=m.elements[4],_[y+6]=m.elements[5],_[y+7]=0,_[y+8]=m.elements[6],_[y+9]=m.elements[7],_[y+10]=m.elements[8],_[y+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-y),y):m.toArray(_,y)}function f(m,_,y,T){let E=m.value,v=_+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let C=T[v],U=!1;for(let D=0;D<E.length;D++)h(E[D],C,D)===!0&&(U=!0);return U}return h(E,T,v)}function h(m,_,y){if(_[y]===void 0)return typeof m=="number"||typeof m=="boolean"?_[y]=m:ArrayBuffer.isView(m)?_[y]=m.slice():_[y]=m.clone(),!0;{let T=_[y];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return _[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function g(m){let _=m.uniforms,y=0,T=16;for(let v=0,C=_.length;v<C;v++){let U=Array.isArray(_[v])?_[v]:[_[v]];for(let D=0,B=U.length;D<B;D++){let G=U[D],K=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(_[v])||Array.isArray(G.value),V=y;for(let X=0,oe=K.length;X<oe;X++){let Y=K[X],ae=S(Y,N),le=y%T,Pe=le%ae.boundary,Xe=le+Pe;y+=Pe,Xe!==0&&T-Xe<ae.storage&&(y+=T-Xe),X===0&&(V=y),y+=ae.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((y-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let E=y%T;return E>0&&(y+=T-E),m.__size=y,m.__cache={},this}function S(m,_){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(m){let _=m.target;_.removeEventListener("dispose",x),t.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function d(){for(let m in i)t.deleteBuffer(i[m]);i={},s={}}return{bind:r,update:o,dispose:d}}var w3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function R3(){return Gi===null&&(Gi=new Rc(w3,16,16,gr,Xa),Gi.name="DFG_LUT",Gi.minFilter=un,Gi.magFilter=un,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var pm=class{constructor(e={}){let{canvas:a=tC(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let S=h,x=new Set([Np,Pp,Dp]),d=new Set([Mn,bi,Kl,uo,Ip,wp]),m=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],C=[],U=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,G=null,K=null,N=null,V=null;this._outputColorSpace=fa;let j=0,X=0,oe=null,Y=-1,ae=null,le=new $t,Pe=new $t,Xe=null,te=new Ve(0),Me=0,Ee=a.width,He=a.height,be=1,Le=null,ke=null,Ne=new $t(0,0,Ee,He),xt=new $t(0,0,Ee,He),rt=!1,Qe=new ur,Bt=new rp,Ot=!1,ea=!1,ot=new At,za=new H,Pt=new $t,ba={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function oa(){return oe===null?be:1}let F=n;function Ya(L,b){return a.getContext(L,b)}let ct,Mt,Se,ye,ee,Ie,I,M,O,re,W,k,he,Q,$,ue,P,Z,q,pe,fe,me,Ue;try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"187"}`),a.addEventListener("webglcontextlost",Be,!1),a.addEventListener("webglcontextrestored",Te,!1),a.addEventListener("webglcontextcreationerror",ge,!1),F===null){let b="webgl2";if(F=Ya(b,L),F===null)throw Ya(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(L){throw a.removeEventListener("webglcontextlost",Be,!1),a.removeEventListener("webglcontextrestored",Te,!1),a.removeEventListener("webglcontextcreationerror",ge,!1),Ye("WebGLRenderer: "+L.message),L}function Ke(){ct=new G2(F),ct.init(),fe=new L3(F,ct),Mt=new R2(F,ct,e,fe),Se=new M3(F,ct),Mt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),K=F.createFramebuffer(),N=F.createFramebuffer(),V=F.createFramebuffer(),ye=new W2(F),ee=new l3,Ie=new b3(F,ct,Se,ee,Mt,fe,ye),I=new H2(D),M=new YI(F),me=new I2(F,M),O=new V2(F,M,ye,me),re=new Y2(F,O,M,me,ye),Z=new X2(F,Mt,Ie),$=new D2(ee),W=new o3(D,I,ct,Mt,me,$),k=new E3(D,ee),he=new c3,Q=new g3(ct),P=new E2(D,I,Se,re,g,l),ue=new _3(D,re,Mt),Ue=new I3(F,ye,Mt,Se),q=new w2(F,ct,ye),pe=new q2(F,ct,ye),ye.programs=W.programs,D.capabilities=Mt,D.extensions=ct,D.properties=ee,D.renderLists=he,D.shadowMap=ue,D.state=Se,D.info=ye}S!==Mn&&(U=new K2(S,a.width,a.height,o,i,s));let ce=new Bv(D,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(L){L!==void 0&&(be=L,this.setSize(Ee,He,!1))},this.getSize=function(L){return L.set(Ee,He)},this.setSize=function(L,b,R=!0){if(ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=L,He=b,a.width=Math.floor(L*be),a.height=Math.floor(b*be),R===!0&&(a.style.width=L+"px",a.style.height=b+"px"),U!==null&&U.setSize(a.width,a.height),this.setViewport(0,0,L,b)},this.getDrawingBufferSize=function(L){return L.set(Ee*be,He*be).floor()},this.setDrawingBufferSize=function(L,b,R){Ee=L,He=b,be=R,a.width=Math.floor(L*R),a.height=Math.floor(b*R),this.setViewport(0,0,L,b)},this.setEffects=function(L){if(S===Mn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let b=0;b<L.length;b++)if(L[b].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(le)},this.getViewport=function(L){return L.copy(Ne)},this.setViewport=function(L,b,R,w){L.isVector4?Ne.set(L.x,L.y,L.z,L.w):Ne.set(L,b,R,w),Se.viewport(le.copy(Ne).multiplyScalar(oa()).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,b,R,w){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,b,R,w),Se.scissor(Pe.copy(xt).multiplyScalar(oa()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(L){Se.setScissorTest(rt=L)},this.setOpaqueSort=function(L){Le=L},this.setTransparentSort=function(L){ke=L},this.getClearColor=function(L){return L.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(L=!0,b=!0,R=!0){let w=0;if(L){let A=!1;if(oe!==null){let J=oe.texture.format;A=x.has(J)}if(A){let J=oe.texture.type,ne=d.has(J),se=P.getClearColor(),de=P.getClearAlpha(),_e=se.r,Ge=se.g,nt=se.b;ne?(m[0]=_e,m[1]=Ge,m[2]=nt,m[3]=de,F.clearBufferuiv(F.COLOR,0,m)):(_[0]=_e,_[1]=Ge,_[2]=nt,_[3]=de,F.clearBufferiv(F.COLOR,0,_))}else w|=F.COLOR_BUFFER_BIT}b&&(w|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(w|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w!==0&&F.clear(w)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),G=L},this.dispose=function(){a.removeEventListener("webglcontextlost",Be,!1),a.removeEventListener("webglcontextrestored",Te,!1),a.removeEventListener("webglcontextcreationerror",ge,!1),P.dispose(),he.dispose(),Q.dispose(),Ie.dispose(),ee.dispose(),I.dispose(),re.dispose(),O.dispose(),me.dispose(),Ue.dispose(),W.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Xn),ce.removeEventListener("sessionend",Pa),Za.stop()};function Be(L){L.preventDefault(),Cc("WebGLRenderer: Context Lost."),B=!0}function Te(){Cc("WebGLRenderer: Context Restored."),B=!1;let L=ye.autoReset,b=ue.enabled,R=ue.autoUpdate,w=ue.needsUpdate,A=ue.type;Ke(),ye.autoReset=L,ue.enabled=b,ue.autoUpdate=R,ue.needsUpdate=w,ue.type=A}function ge(L){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function st(L){let b=L.target;b.removeEventListener("dispose",st),Kt(b)}function Kt(L){tn(L),ee.remove(L)}function tn(L){let b=ee.get(L).programs;b!==void 0&&(b.forEach(function(R){W.releaseProgram(R)}),L.isShaderMaterial&&W.releaseShaderCache(L))}this.renderBufferDirect=function(L,b,R,w,A,J){b===null&&(b=ba);let ne=A.isMesh&&A.matrixWorld.determinantAffine()<0,se=vo(L,b,R,w,A);Se.setMaterial(w,ne);let de=R.index,_e=1;if(w.wireframe===!0){if(de=O.getWireframeAttribute(R),de===void 0)return;_e=2}let Ge=R.drawRange,nt=R.attributes.position,Re=Ge.start*_e,tt=(Ge.start+Ge.count)*_e;J!==null&&(Re=Math.max(Re,J.start*_e),tt=Math.min(tt,(J.start+J.count)*_e)),de!==null?(Re=Math.max(Re,0),tt=Math.min(tt,de.count)):nt!=null&&(Re=Math.max(Re,0),tt=Math.min(tt,nt.count));let Gt=tt-Re;if(Gt<0||Gt===1/0)return;me.setup(A,w,se,R,de);let bt,St=q;if(de!==null&&(bt=M.get(de),St=pe,St.setIndex(bt)),A.isMesh)w.wireframe===!0?(Se.setLineWidth(w.wireframeLinewidth*oa()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(A.isLine){let na=w.linewidth;na===void 0&&(na=1),Se.setLineWidth(na*oa()),A.isLineSegments?St.setMode(F.LINES):A.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else A.isPoints?St.setMode(F.POINTS):A.isSprite&&St.setMode(F.TRIANGLES);if(A.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))St.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let na=A._multiDrawStarts,we=A._multiDrawCounts,La=A._multiDrawCount,lt=de?M.get(de).bytesPerElement:1,ve=ee.get(w).currentProgram.getUniforms();for(let Ce=0;Ce<La;Ce++)ve.setValue(F,"_gl_DrawID",Ce),St.render(na[Ce]/lt,we[Ce])}else if(A.isInstancedMesh)St.renderInstances(Re,Gt,A.count);else if(R.isInstancedBufferGeometry){let na=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,we=Math.min(R.instanceCount,na);St.renderInstances(Re,Gt,we)}else St.render(Re,Gt)};function dn(L,b,R,w){G!==null&&L.isNodeMaterial&&G.setObject(w,L),Ot===!0&&$.setState(L,R,!1),L.transparent===!0&&L.side===_n&&L.forceSinglePass===!1?(L.side=wa,L.needsUpdate=!0,Yn(L,b,w),L.side=mr,L.needsUpdate=!0,Yn(L,b,w),L.side=_n):Yn(L,b,w)}this.compile=function(L,b,R=null){R===null&&(R=L),G!==null&&G.renderStart(L,b,R),E=Q.get(R),E.init(b),C.push(E),R.traverseVisible(function(A){A.isLight&&A.layers.test(b.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),L!==R&&L.traverseVisible(function(A){A.isLight&&A.layers.test(b.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),ea=this.localClippingEnabled,Ot=$.init(this.clippingPlanes,ea),Ot===!0&&$.setGlobalState(this.clippingPlanes,b),G!==null&&ue.render(E.state.shadowsArray,R,b);let w=new Set;return L.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let J=A.material;if(J)if(Array.isArray(J))for(let ne=0;ne<J.length;ne++){let se=J[ne];dn(se,R,b,A),w.add(se)}else dn(J,R,b,A),w.add(J)}),E=C.pop(),G!==null&&G.renderEnd(),w},this.compileAsync=function(L,b,R=null){let w=this.compile(L,b,R);return new Promise(A=>{function J(){if(w.forEach(function(ne){let de=ee.get(ne).currentProgram;(de===void 0||de.isReady())&&w.delete(ne)}),w.size===0){A(L);return}setTimeout(J,10)}ct.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let fn=null;function Wn(L){fn&&fn(L)}function Xn(){Za.stop()}function Pa(){Za.start()}let Za=new wC;Za.setAnimationLoop(Wn),typeof self<"u"&&Za.setContext(self),this.setAnimationLoop=function(L){fn=L,ce.setAnimationLoop(L),L===null?Za.stop():Za.start()},ce.addEventListener("sessionstart",Xn),ce.addEventListener("sessionend",Pa),this.render=function(L,b){if(b!==void 0&&b.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(L,b);let R=ce.enabled===!0&&ce.isPresenting===!0,w=U!==null&&(oe===null||R)&&U.begin(D,oe);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(b),b=ce.getCamera()),L.isScene===!0&&L.onBeforeRender(D,L,b,oe),E=Q.get(L,C.length),E.init(b),E.state.textureUnits=Ie.getTextureUnits(),C.push(E),ot.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?Bt.setFromArrayCamera(b):Qe.setFromProjectionMatrix(ot,li,b.reversedDepth),ea=this.localClippingEnabled,Ot=$.init(this.clippingPlanes,ea),T=he.get(L,v.length),T.init(),v.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let ne=D.xr.getDepthSensingMesh();ne!==null&&pi(ne,b,-1/0,D.sortObjects)}pi(L,b,0,D.sortObjects),T.finish(),G!==null&&G.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(Le,ke),Nt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Nt&&P.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&$.beginShadows();let A=E.state.shadowsArray;if(ue.render(A,L,b),Ot===!0&&$.endShadows(),(w&&U.hasRenderPass())===!1){let ne=T.opaque,se=T.transmissive;if(E.setupLights(),b.isArrayCamera){let de=b.cameras;if(se.length>0)for(let _e=0,Ge=de.length;_e<Ge;_e++){let nt=de[_e];Ln(ne,se,L,nt)}Nt&&P.render(L);for(let _e=0,Ge=de.length;_e<Ge;_e++){let nt=de[_e];Tr(T,L,nt,nt.viewport)}}else se.length>0&&Ln(ne,se,L,b),Nt&&P.render(L),Tr(T,L,b)}oe!==null&&X===0&&(Ie.updateMultisampleRenderTarget(oe),Ie.updateRenderTargetMipmap(oe)),w&&U.end(D),L.isScene===!0&&L.onAfterRender(D,L,b),me.resetDefaultState(),Y=-1,ae=null,C.pop(),C.length>0?(E=C[C.length-1],Ie.setTextureUnits(E.state.textureUnits),Ot===!0&&$.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,G!==null&&G.renderEnd()};function pi(L,b,R,w){if(L.visible===!1)return;if(L.layers.test(b.layers)){if(L.isGroup)R=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(b);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){let ne=b.isArrayCamera?Bt:Qe;if(!L.frustumCulled||L.intersectsFrustum(ne)){w&&Pt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ot);let se=re.update(L),de=L.material;de.visible&&T.push(L,se,de,R,Pt.z,null,b)}}else if(L.isMesh||L.isLine||L.isPoints){let ne=b.isArrayCamera?Bt:Qe;if(!L.frustumCulled||L.intersectsFrustum(ne)){let se=re.update(L),de=L.material;if(w&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Pt.copy(L.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Pt.copy(se.boundingSphere.center)),Pt.applyMatrix4(L.matrixWorld).applyMatrix4(ot)),Array.isArray(de)){let _e=se.groups;for(let Ge=0,nt=_e.length;Ge<nt;Ge++){let Re=_e[Ge],tt=de[Re.materialIndex];tt&&tt.visible&&T.push(L,se,tt,R,Pt.z,Re,b)}}else de.visible&&T.push(L,se,de,R,Pt.z,null,b)}}}let J=L.children;for(let ne=0,se=J.length;ne<se;ne++)pi(J[ne],b,R,w)}function Tr(L,b,R,w){let{opaque:A,transmissive:J,transparent:ne}=L;E.setupLightsView(R),Ot===!0&&$.setGlobalState(D.clippingPlanes,R),w&&Se.viewport(le.copy(w)),A.length>0&&Jt(A,b,R),J.length>0&&Jt(J,b,R),ne.length>0&&Jt(ne,b,R),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ln(L,b,R,w){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[w.id]===void 0){let Re=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[w.id]=new Ea(1,1,{generateMipmaps:!0,type:Re?Xa:Mn,minFilter:Ms,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let J=E.state.transmissionRenderTarget[w.id],ne=w.viewport||le;J.setSize(ne.z*D.transmissionResolutionScale,ne.w*D.transmissionResolutionScale);let se=D.getRenderTarget(),de=D.getActiveCubeFace(),_e=D.getActiveMipmapLevel();D.setRenderTarget(J),D.getClearColor(te),Me=D.getClearAlpha(),Me<1&&D.setClearColor(16777215,.5),D.clear(),Nt&&P.render(R);let Ge=D.toneMapping;D.toneMapping=Hi;let nt=w.viewport;if(w.viewport!==void 0&&(w.viewport=void 0),E.setupLightsView(w),Ot===!0&&$.setGlobalState(D.clippingPlanes,w),Jt(L,R,w),Ie.updateMultisampleRenderTarget(J),Ie.updateRenderTargetMipmap(J),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let tt=0,Gt=b.length;tt<Gt;tt++){let bt=b[tt],{object:St,geometry:na,material:we,group:La}=bt;if(we.side===_n&&St.layers.test(w.layers)){let lt=we.side;we.side=wa,we.needsUpdate=!0,Ar(St,R,w,na,we,La),we.side=lt,we.needsUpdate=!0,Re=!0}}Re===!0&&(Ie.updateMultisampleRenderTarget(J),Ie.updateRenderTargetMipmap(J))}D.setRenderTarget(se,de,_e),D.setClearColor(te,Me),nt!==void 0&&(w.viewport=nt),D.toneMapping=Ge}function Jt(L,b,R){let w=b.isScene===!0?b.overrideMaterial:null;for(let A=0,J=L.length;A<J;A++){let ne=L[A],{object:se,geometry:de,group:_e}=ne,Ge=ne.material;Ge.allowOverride===!0&&w!==null&&(Ge=w),se.layers.test(R.layers)&&Ar(se,b,R,de,Ge,_e)}}function Ar(L,b,R,w,A,J){G!==null&&A.isNodeMaterial&&G.setObject(L,A),L.onBeforeRender(D,b,R,w,A,J),L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),A.onBeforeRender(D,b,R,w,L,J),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=wa,A.needsUpdate=!0,D.renderBufferDirect(R,b,w,A,L,J),A.side=mr,A.needsUpdate=!0,D.renderBufferDirect(R,b,w,A,L,J),A.side=_n):D.renderBufferDirect(R,b,w,A,L,J),L.onAfterRender(D,b,R,w,A,J)}function Cn(L){let b=0;for(let R of L)R.texture!==null&&b++;return b}function Yn(L,b,R){b.isScene!==!0&&(b=ba);let w=ee.get(L),A=E.state.lights,J=E.state.shadowsArray,ne=A.state.version,se=W.getParameters(L,A.state,J,b,R,E.state.lightProbeGridArray),de=W.getProgramCacheKey(se),_e=w.programs;w.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?b.environment:null,w.fog=b.fog;let Ge=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;w.envMap=I.get(L.envMap||w.environment,Ge),w.envMapRotation=w.environment!==null&&L.envMap===null?b.environmentRotation:L.envMapRotation,_e===void 0&&(L.addEventListener("dispose",st),_e=new Map,w.programs=_e,w.programVariants=new Map);let nt=_e.get(de);if(nt!==void 0){if(w.currentProgram===nt&&w.lightsStateVersion===ne)return As(L,se),nt}else se.uniforms=W.getUniforms(L),G!==null&&L.isNodeMaterial&&G.build(L,R,se),L.onBeforeCompile(se,D),nt=W.acquireProgram(se,de),_e.set(de,nt),w.uniforms=se.uniforms;let Re=w.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Re.clippingPlanes=$.uniform),As(L,se),w.needsLights=So(L),w.lightsStateVersion=ne,w.needsLights&&(Re.ambientLightColor.value=A.state.ambient,Re.lightProbe.value=A.state.probe,Re.sunLights.value=A.state.sun,Re.sunLightShadows.value=A.state.sunShadow,Re.directionalLights.value=A.state.directional,Re.directionalLightShadows.value=A.state.directionalShadow,Re.spotLights.value=A.state.spot,Re.spotLightShadows.value=A.state.spotShadow,Re.rectAreaLights.value=A.state.rectArea,Re.ltc_1.value=A.state.rectAreaLTC1,Re.ltc_2.value=A.state.rectAreaLTC2,Re.pointLights.value=A.state.point,Re.pointLightShadows.value=A.state.pointShadow,Re.hemisphereLights.value=A.state.hemi,Re.sunShadowMatrix.value=A.state.sunShadowMatrix,Re.sunShadowCascade.value=A.state.sunShadowCascade,Re.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Re.spotLightMatrix.value=A.state.spotLightMatrix,Re.spotLightMap.value=A.state.spotLightMap,Re.pointShadowMatrix.value=A.state.pointShadowMatrix),w.numLightProbeGrids=Cn(E.state.lightProbeGridArray),w.currentProgram=nt,w.uniformsList=null,nt}function ta(L,b,R,w,A){let J=ee.get(L),ne=J.currentProgram.id+","+w+","+A,se=J.programVariants.get(ne);return se===void 0?(se=Yn(L,b,R),J.programVariants.set(ne,se)):(J.currentProgram=se,J.uniformsList=null,J.outputColorSpace=w,J.toneMapping=A),se}function Tn(L){if(L.uniformsList===null){let b=L.currentProgram.getUniforms();L.uniformsList=Jl.seqWithValue(b.seq,L.uniforms)}return L.uniformsList}function As(L,b){let R=ee.get(L);R.outputColorSpace=b.outputColorSpace,R.batching=b.batching,R.batchingColor=b.batchingColor,R.instancing=b.instancing,R.instancingColor=b.instancingColor,R.instancingMorph=b.instancingMorph,R.skinning=b.skinning,R.morphTargets=b.morphTargets,R.morphNormals=b.morphNormals,R.morphColors=b.morphColors,R.morphTargetsCount=b.morphTargetsCount,R.numClippingPlanes=b.numClippingPlanes,R.numIntersection=b.numClipIntersection,R.vertexAlphas=b.vertexAlphas,R.vertexTangents=b.vertexTangents,R.toneMapping=b.toneMapping}function vo(L,b,R,w,A){b.isScene!==!0&&(b=ba),Ie.resetTextureUnits();let J=b.fog,ne=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?b.environment:null,se=oe===null?D.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ut.workingColorSpace,de=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,_e=I.get(w.envMap||ne,de),Ge=w.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,nt=!!R.attributes.tangent&&(!!w.normalMap||w.anisotropy>0),Re=!!R.morphAttributes.position,tt=!!R.morphAttributes.normal,Gt=!!R.morphAttributes.color,bt=Hi;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(bt=D.toneMapping);let St=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,na=St!==void 0?St.length:0,we=ee.get(w),La=E.state.lights;if(Ot===!0&&(ea===!0||L!==ae)){let dt=L===ae&&w.id===Y;$.setState(w,L,dt)}let lt=!1,ve=!1;w.version===we.__version?we.needsLights&&we.lightsStateVersion!==La.state.version||A.isBatchedMesh&&we.batching===!1||!A.isBatchedMesh&&we.batching===!0||A.isBatchedMesh&&we.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&we.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&we.instancing===!1||!A.isInstancedMesh&&we.instancing===!0||A.isSkinnedMesh&&we.skinning===!1||!A.isSkinnedMesh&&we.skinning===!0||A.isInstancedMesh&&we.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&we.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&we.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&we.instancingMorph===!1&&A.morphTexture!==null||we.envMap!==_e||w.fog===!0&&we.fog!==J||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==$.numPlanes||we.numIntersection!==$.numIntersection)||we.vertexAlphas!==Ge||we.vertexTangents!==nt||we.morphTargets!==Re||we.morphNormals!==tt||we.morphColors!==Gt||we.morphTargetsCount!==na||we.numLightProbeGrids!==Cn(E.state.lightProbeGridArray)?lt=!0:(we.outputColorSpace!==se||we.toneMapping!==bt)&&(ve=!0):(lt=!0,we.__version=w.version);let Ce=we.currentProgram;(lt===!0||ve===!0)&&(Ce=ve===!0?ta(w,b,A,se,bt):Yn(w,b,A),G&&w.isNodeMaterial&&G.onUpdateProgram(w,Ce,we));let Ft=!1,yt=!1,la=!1,je=Ce.getUniforms(),kt=we.uniforms;if(Se.useProgram(Ce.program)&&(Ft=!0,yt=!0,la=!0),w.id!==Y&&(Y=w.id,yt=!0),Ft||ae!==L){Se.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),je.setValue(F,"projectionMatrix",L.projectionMatrix),je.setValue(F,"viewMatrix",L.matrixWorldInverse);let vt=je.map.cameraPosition;vt!==void 0&&vt.setValue(F,za.setFromMatrixPosition(L.matrixWorld)),Mt.logarithmicDepthBuffer&&je.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(w.isMeshPhongMaterial||w.isMeshToonMaterial||w.isMeshLambertMaterial||w.isMeshBasicMaterial||w.isMeshStandardMaterial||w.isShaderMaterial)&&je.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),ae!==L&&(ae=L,yt=!0,la=!0)}if(we.needsLights&&(La.state.sunShadowMap.length>0&&je.setValue(F,"sunShadowMap",La.state.sunShadowMap,Ie),La.state.directionalShadowMap.length>0&&je.setValue(F,"directionalShadowMap",La.state.directionalShadowMap,Ie),La.state.spotShadowMap.length>0&&je.setValue(F,"spotShadowMap",La.state.spotShadowMap,Ie),La.state.pointShadowMap.length>0&&je.setValue(F,"pointShadowMap",La.state.pointShadowMap,Ie)),A.isSkinnedMesh){je.setOptional(F,A,"bindMatrix"),je.setOptional(F,A,"bindMatrixInverse");let dt=A.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),je.setValue(F,"boneTexture",dt.boneTexture,Ie))}A.isBatchedMesh&&(je.setOptional(F,A,"batchingTexture"),je.setValue(F,"batchingTexture",A._matricesTexture,Ie),je.setOptional(F,A,"batchingIdTexture"),je.setValue(F,"batchingIdTexture",A._indirectTexture,Ie),je.setOptional(F,A,"batchingColorTexture"),A._colorsTexture!==null&&je.setValue(F,"batchingColorTexture",A._colorsTexture,Ie));let ua=R.morphAttributes;if((ua.position!==void 0||ua.normal!==void 0||ua.color!==void 0)&&Z.update(A,R,Ce),(yt||we.receiveShadow!==A.receiveShadow)&&(we.receiveShadow=A.receiveShadow,je.setValue(F,"receiveShadow",A.receiveShadow)),(w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial)&&w.envMap===null&&b.environment!==null&&(kt.envMapIntensity.value=b.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=R3()),yt){if(je.setValue(F,"toneMappingExposure",D.toneMappingExposure),we.needsLights&&iu(kt,la),J&&w.fog===!0&&k.refreshFogUniforms(kt,J),k.refreshMaterialUniforms(kt,w,be,He,E.state.transmissionRenderTarget[L.id]),we.needsLights&&we.numLightProbeGrids>0){let dt=y,vt=0;for(let ia of E.state.lightProbeGridArray)ia.texture!==null&&(dt.textures[vt]=ia.texture,dt.min[vt]=ia.boundingBox.min,dt.max[vt]=ia.boundingBox.max,dt.resolution[vt]=ia.resolution,vt++);for(let ia in dt)dt[ia].length=vt;kt.probesSH.value=dt.textures,kt.probesMin.value=dt.min,kt.probesMax.value=dt.max,kt.probesResolution.value=dt.resolution}Jl.upload(F,Tn(we),kt,Ie)}if(w.isShaderMaterial&&w.uniformsNeedUpdate===!0&&(Jl.upload(F,Tn(we),kt,Ie),w.uniformsNeedUpdate=!1),w.isSpriteMaterial&&je.setValue(F,"center",A.center),je.setValue(F,"modelViewMatrix",A.modelViewMatrix),je.setValue(F,"normalMatrix",A.normalMatrix),je.setValue(F,"modelMatrix",A.matrixWorld),w.uniformsGroups!==void 0){let dt=w.uniformsGroups;for(let vt=0,ia=dt.length;vt<ia;vt++){let Es=dt[vt];Ue.update(Es,Ce),Ue.bind(Es,Ce)}}return Ce}function iu(L,b){L.ambientLightColor.needsUpdate=b,L.lightProbe.needsUpdate=b,L.sunLights.needsUpdate=b,L.sunLightShadows.needsUpdate=b,L.directionalLights.needsUpdate=b,L.directionalLightShadows.needsUpdate=b,L.pointLights.needsUpdate=b,L.pointLightShadows.needsUpdate=b,L.spotLights.needsUpdate=b,L.spotLightShadows.needsUpdate=b,L.rectAreaLights.needsUpdate=b,L.hemisphereLights.needsUpdate=b}function So(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(L,b,R){let w=ee.get(L);w.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,w.__autoAllocateDepthBuffer===!1&&(w.__useRenderToTexture=!1),ee.get(L.texture).__webglTexture=b,ee.get(L.depthTexture).__webglTexture=w.__autoAllocateDepthBuffer?void 0:R,w.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,b){let R=ee.get(L);R.__webglFramebuffer=b,R.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(L,b=0,R=0){oe=L,j=b,X=R;let w=null,A=!1,J=!1;if(L){let se=ee.get(L);if(se.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(F.FRAMEBUFFER,se.__webglFramebuffer),le.copy(L.viewport),Pe.copy(L.scissor),Xe=L.scissorTest,Se.viewport(le),Se.scissor(Pe),Se.setScissorTest(Xe),Y=-1;return}else if(se.__webglFramebuffer===void 0)Ie.setupRenderTarget(L);else if(se.__hasExternalTextures)Ie.rebindTextures(L,ee.get(L.texture).__webglTexture,ee.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ge=L.depthTexture;if(se.__boundDepthTexture!==Ge){if(Ge!==null&&ee.has(Ge)&&(L.width!==Ge.image.width||L.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(L)}}let de=L.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(J=!0);let _e=ee.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(_e[b])?w=_e[b][R]:w=_e[b],A=!0):L.samples>0&&Ie.useMultisampledRTT(L)===!1?w=ee.get(L).__webglMultisampledFramebuffer:Array.isArray(_e)?w=_e[R]:w=_e,le.copy(L.viewport),Pe.copy(L.scissor),Xe=L.scissorTest}else le.copy(Ne).multiplyScalar(be).floor(),Pe.copy(xt).multiplyScalar(be).floor(),Xe=rt;if(R!==0&&(w=K),Se.bindFramebuffer(F.FRAMEBUFFER,w)&&Se.drawBuffers(L,w),Se.viewport(le),Se.scissor(Pe),Se.setScissorTest(Xe),A){let se=ee.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+b,se.__webglTexture,R)}else if(J){let se=b;for(let de=0;de<L.textures.length;de++){let _e=ee.get(L.textures[de]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+de,_e.__webglTexture,R,se)}}else if(L!==null&&R!==0){let se=ee.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,R)}Y=-1};function Er(L){let b=ee.get(L);return(b.__readFormat!==L.format||b.__readType!==L.type)&&(b.__readFormat=L.format,b.__readType=L.type,b.__formatReadable=Mt.textureFormatReadable(L.format),b.__typeReadable=Mt.textureTypeReadable(L.type)),b}this.readRenderTargetPixels=function(L,b,R,w,A,J,ne,se=0){if(!(L&&L.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ne!==void 0&&(de=de[ne],Array.isArray(de)&&(de=de[0])),de){Se.bindFramebuffer(F.FRAMEBUFFER,de);try{let _e=L.textures[se],Ge=_e.format,nt=_e.type;L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+se);let Re=Er(_e);if(Re.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=L.width-w&&R>=0&&R<=L.height-A&&F.readPixels(b,R,w,A,fe.convert(Ge),fe.convert(nt),J)}finally{let _e=oe!==null?ee.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(L,b,R,w,A,J,ne,se=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ne!==void 0&&(de=de[ne],Array.isArray(de)&&(de=de[0])),de)if(b>=0&&b<=L.width-w&&R>=0&&R<=L.height-A){Se.bindFramebuffer(F.FRAMEBUFFER,de);let _e=L.textures[se],Ge=_e.format,nt=_e.type;L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+se);let Re=Er(_e);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,J.byteLength,F.STREAM_READ),F.readPixels(b,R,w,A,fe.convert(Ge),fe.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Gt=oe!==null?ee.get(oe).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,Gt);let bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nC(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,J),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tt),F.deleteSync(bt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,b=null,R=0){let w=Math.pow(2,-R),A=Math.floor(L.image.width*w),J=Math.floor(L.image.height*w),ne=b!==null?b.x:0,se=b!==null?b.y:0;Ie.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,R,0,0,ne,se,A,J),Se.unbindTexture()},this.copyTextureToTexture=function(L,b,R=null,w=null,A=0,J=0){let ne,se,de,_e,Ge,nt,Re,tt,Gt,bt=L.isCompressedTexture?L.mipmaps[J]:L.image;if(R!==null)ne=R.max.x-R.min.x,se=R.max.y-R.min.y,de=R.isBox3?R.max.z-R.min.z:1,_e=R.min.x,Ge=R.min.y,nt=R.isBox3?R.min.z:0;else{let je=Math.pow(2,-A);ne=Math.floor(bt.width*je),se=Math.floor(bt.height*je),L.isDataArrayTexture?de=bt.depth:L.isData3DTexture?de=Math.floor(bt.depth*je):de=1,_e=0,Ge=0,nt=0}w!==null?(Re=w.x,tt=w.y,Gt=w.z):(Re=0,tt=0,Gt=0);let St=fe.convert(b.format),na=fe.convert(b.type),we;b.isData3DTexture?(Ie.setTexture3D(b,0),we=F.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ie.setTexture2DArray(b,0),we=F.TEXTURE_2D_ARRAY):(Ie.setTexture2D(b,0),we=F.TEXTURE_2D),Se.activeTexture(F.TEXTURE0),Se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,b.flipY),Se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),Se.pixelStorei(F.UNPACK_ALIGNMENT,b.unpackAlignment);let La=Se.getParameter(F.UNPACK_ROW_LENGTH),lt=Se.getParameter(F.UNPACK_IMAGE_HEIGHT),ve=Se.getParameter(F.UNPACK_SKIP_PIXELS),Ce=Se.getParameter(F.UNPACK_SKIP_ROWS),Ft=Se.getParameter(F.UNPACK_SKIP_IMAGES);Se.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,_e),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);let yt=L.isDataArrayTexture||L.isData3DTexture,la=b.isDataArrayTexture||b.isData3DTexture;if(L.isDepthTexture){let je=ee.get(L),kt=ee.get(b),ua=ee.get(je.__renderTarget),dt=ee.get(kt.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,ua.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let vt=0;vt<de;vt++)yt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.get(L).__webglTexture,A,nt+vt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.get(b).__webglTexture,J,Gt+vt)),F.blitFramebuffer(_e,Ge,_e+ne,Ge+se,Re,tt,Re+ne,tt+se,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(A!==0||L.isRenderTargetTexture||ee.has(L)){let je=ee.get(L),kt=ee.get(b);Se.bindFramebuffer(F.READ_FRAMEBUFFER,N),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let ua=0;ua<de;ua++)yt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.__webglTexture,A,nt+ua):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,je.__webglTexture,A),la?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,J,Gt+ua):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,J),A!==0?F.blitFramebuffer(_e,Ge,_e+ne,Ge+se,Re,tt,Re+ne,tt+se,F.COLOR_BUFFER_BIT,F.NEAREST):la?F.copyTexSubImage3D(we,J,Re,tt,Gt+ua,_e,Ge,ne,se):F.copyTexSubImage2D(we,J,Re,tt,_e,Ge,ne,se);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else la?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(we,J,Re,tt,Gt,ne,se,de,St,na,bt.data):b.isCompressedArrayTexture?F.compressedTexSubImage3D(we,J,Re,tt,Gt,ne,se,de,St,bt.data):F.texSubImage3D(we,J,Re,tt,Gt,ne,se,de,St,na,bt):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,J,Re,tt,ne,se,St,na,bt.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,J,Re,tt,bt.width,bt.height,St,bt.data):F.texSubImage2D(F.TEXTURE_2D,J,Re,tt,ne,se,St,na,bt);Se.pixelStorei(F.UNPACK_ROW_LENGTH,La),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,ve),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Ce),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft),J===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&F.generateMipmap(we),Se.unbindTexture()},this.initRenderTarget=function(L){ee.get(L).__webglFramebuffer===void 0&&Ie.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ie.setTextureCube(L,0):L.isData3DTexture?Ie.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ie.setTexture2DArray(L,0):Ie.setTexture2D(L,0),Se.unbindTexture()},this.resetState=function(){j=0,X=0,oe=null,Se.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),a.unpackColorSpace=ut._getUnpackColorSpace()}};var xm=Ca(Xi(),1);var HC=t=>t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function GC(t,e,a=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:HC(t),size:24,node:e,...a.length>0?{aliases:a}:{}}}var VC=t=>{let e="",a=!1;for(let n of t){if(n==="-"||n==="_"||n<=" "){a=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=a?n.toUpperCase():n,a=!1}return e};var qC=t=>{let e=VC(t);return e.charAt(0).toUpperCase()+e.slice(1)};var xd=Ca(Xi(),1);var gd=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();var vr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Fv(t){return t!=null}function WC(t,e={}){let a=e.attributeNames??{},n=f=>a[f]??f,i=t.size??t.width??vr.width,s=t.size??t.height??vr.height,r=t.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],o=[...t.name?[`lucide-${t.name}`]:[],...r],l=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?gd(...l):gd("lucide",...o,...l),c=e.absoluteStrokeWidth?Number(e.strokeWidth??vr["stroke-width"])*Number(t.size??t.width??vr.width)/Number(e.size??e.width??vr.width):e.strokeWidth??vr["stroke-width"];return["svg",{...Object.entries(vr).reduce((f,[h,g])=>(f[n(h)]=g,f),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&Fv(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&Fv(e.width)&&{[n("width")]:e.width},..."height"in e&&Fv(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:c,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(f=>{let[h,g,S]=f,x=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...g}:g;return S?[h,x,S]:[h,x]})]}function XC(t,e={}){return WC(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var YC=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var $l=Ca(Xi(),1);var D3=(0,$l.createContext)({});var ZC=()=>(0,$l.useContext)(D3);var KC=(0,xd.forwardRef)(({color:t,size:e,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:s,nonScalingStroke:r,className:o="",children:l,iconNode:u=[],icon:c={node:u,aliases:[],size:24},...p},f)=>{let{size:h=24,strokeWidth:g=2,absoluteStrokeWidth:S=!1,nonScalingStroke:x=!1,color:d="currentColor",className:m=""}=ZC()??{},_=!!l||YC(p),[y,T,E=[]]=XC(c,{color:t??d,width:a??e??h,height:n??e??h,strokeWidth:i??g,absoluteStrokeWidth:s??S,nonScalingStroke:r??x,className:gd(m,o),hasA11yProp:_,attributes:p});return(0,xd.createElement)(y,{ref:f,...T},[...E.map(([v,C])=>(0,xd.createElement)(v,C)),...Array.isArray(l)?l:[l]])});function We(t,e=[],a=[]){let n=typeof t=="string"?GC(t,e,a):t,i=(0,xm.forwardRef)(({className:s,...r},o)=>(0,xm.createElement)(KC,{ref:o,icon:n,className:s,...r}));return n.name&&(i.displayName=qC(n.name)),i}var JC={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};JC.node;var vd=We(JC);var QC={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};QC.node;var fo=We(QC);var jC={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};jC.node;var Sd=We(jC);var $C={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};$C.node;var ho=We($C);var e1={name:"expand",size:24,node:[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]]};e1.node;var yd=We(e1);var t1={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};t1.node;var po=We(t1);var a1={name:"gauge",size:24,node:[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]};a1.node;var _d=We(a1);var n1={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};n1.node;var Md=We(n1);var i1={name:"infinity",size:24,node:[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8",key:"18ogeb"}]]};i1.node;var bd=We(i1);var s1={name:"keyboard",size:24,node:[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]};s1.node;var Ld=We(s1);var r1={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};r1.node;var Sr=We(r1);var o1={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};o1.node;var Cd=We(o1);var l1={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};l1.node;var Td=We(l1);var u1={name:"mouse-pointer-2",size:24,node:[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]};u1.node;var Ad=We(u1);var c1={name:"shield",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]};c1.node;var Ed=We(c1);var d1={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};d1.node;var Ci=We(d1);var f1={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};f1.node;var Ts=We(f1);var h1={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};h1.node;var Id=We(h1);var p1={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};p1.node;var wd=We(p1);var m1={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};m1.node;var yr=We(m1);var g1={name:"trophy",size:24,node:[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",key:"pwuv1l"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",key:"1y54w1"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",key:"e30mpu"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",key:"i0yafy"}]]};g1.node;var mo=We(g1);var x1={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};x1.node;var Rd=We(x1);var v1={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};v1.node;var Dd=We(v1);var S1={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};S1.node;var go=We(S1);var y1={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};y1.node;var Pd=We(y1);var _r=["rifle","shotgun","dmr"],aa={rifle:{id:"rifle",slot:1,code:"AEGIS-IX",label:"TR\u01AF\u1EDCNG XUNG K\xCDCH",description:"C\xE2n b\u1EB1ng ho\xE0n h\u1EA3o \u1EDF m\u1ECDi c\u1EF1 ly, b\u1EAFn li\xEAn thanh t\u1ED1c \u0111\u1ED9 cao v\u1EDBi k\xEDnh ng\u1EAFm Holo.",auto:!0,magazine:30,cooldownSec:.135,reloadSec:1.38,damage:34,pellets:1,spreadHip:0,spreadAds:0,adsZoom:.77,recoilKick:.01,maxRange:95,tracerColor:"#8effd8",accentHex:"#69f7c6",bars:{power:58,cadence:88,precision:82}},shotgun:{id:"shotgun",slot:2,code:"HYDRA-12",label:"SHOTGUN CHI\u1EBEN THU\u1EACT",description:"Ph\xF3ng \u0111\u1ED3ng lo\u1EA1t 7 m\u1EA3nh \u0111\u1EA1n nhi\u1EC7t \xE1p, h\u1EE7y di\u1EC7t m\u1EE5c ti\xEAu \xE1p s\xE1t ch\u1EC9 trong 1 nh\u1ECBp.",auto:!1,magazine:8,cooldownSec:.64,reloadSec:1.68,damage:17,pellets:7,spreadHip:.054,spreadAds:.03,adsZoom:.86,recoilKick:.04,maxRange:38,tracerColor:"#ffd280",accentHex:"#ffb357",bars:{power:95,cadence:42,precision:46}},dmr:{id:"dmr",slot:3,code:"VORTEX-SR",label:"B\u1EAEN T\u1EC8A QUANG H\u1ECCC",description:"Xuy\xEAn gi\xE1p v\u1EADn t\u1ED1c si\xEAu thanh, trang b\u1ECB \u1ED1ng ng\u1EAFm thu ph\xF3ng s\xE2u \u2014 1 vi\xEAn Headshot h\u1EA1 g\u1EE5c.",auto:!1,magazine:10,cooldownSec:.4,reloadSec:1.52,damage:64,pellets:1,spreadHip:.007,spreadAds:0,adsZoom:.5,recoilKick:.026,maxRange:115,tracerColor:"#7be3ff",accentHex:"#56dcff",bars:{power:92,cadence:55,precision:98}}},P3={head:2,body:1,limb:.75};function _1(t,e){return Math.max(1,Math.round(t*P3[e]))}function M1(t,e,a,n,i=0){let s=n?a.spreadAds:a.spreadHip,r=[];for(let o=0;o<a.pellets;o++){let l=0,u=0;if(a.pellets>1&&o>0){let h=(o-1)/(a.pellets-1)*Math.PI*2+i*.67,g=s*(o%2===0?1:.78);l=Math.cos(h)*g,u=Math.sin(h)*g}else if(a.pellets===1&&s>0){let h=i*2.39996;l=Math.cos(h)*s*.5,u=Math.sin(h)*s*.5}let c=t+l,p=Math.max(-1.35,Math.min(1.35,e+u)),f=Math.cos(p);r.push([-Math.sin(c)*f,Math.sin(p),-Math.cos(c)*f])}return r}var xe=Ca(Vn(),1);function kv(t){let e=Math.max(0,Math.floor(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function zv({stats:t,settings:e,hitState:a,hurtAngleDeg:n,banner:i,killFeed:s,radarCanvasRef:r,onSelectWeapon:o}){let l=t.shots?Math.round(t.hits/t.shots*100):0,u=aa[t.weapon],c=t.mode==="timeattack"?t.timeLeft:t.time,p=t.mode==="timeattack"&&t.timeLeft<=15,f=Math.min(15,u.magazine),h=Math.round(t.ammo/u.magazine*f);return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{className:"visor-frame","aria-hidden":"true",children:[(0,xe.jsx)("i",{className:"vc tl"}),(0,xe.jsx)("i",{className:"vc tr"}),(0,xe.jsx)("i",{className:"vc bl"}),(0,xe.jsx)("i",{className:"vc br"})]}),(0,xe.jsxs)("div",{className:"hud-top-console",children:[(0,xe.jsxs)("div",{className:"console-seg mode",children:[(0,xe.jsx)("span",{className:"live-dot"}),(0,xe.jsxs)("div",{children:[(0,xe.jsx)("small",{children:t.mode==="waves"?"CHI\u1EBEN D\u1ECACH \u0110\u1EE2T S\xD3NG":t.mode==="timeattack"?"\u0110UA \u0110I\u1EC2M T\u1ED0C \u0110\u1ED8":"HU\u1EA4N LUY\u1EC6N T\u1EF0 DO"}),(0,xe.jsx)("b",{children:t.mode==="waves"?`\u0110\u1EE2T ${String(t.wave).padStart(2,"0")} \xB7 C\xD2N ${t.remaining}`:t.mode==="timeattack"?`${t.kills} H\u1EA0 G\u1EE4C`:"\u0110\u1EE2T LI\xCAN T\u1EE4C"})]})]}),(0,xe.jsx)("div",{className:`console-timer ${p?"urgent":""}`,children:kv(c)}),(0,xe.jsxs)("div",{className:"console-seg score",children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)("small",{children:"\u0110I\u1EC2M CHI\u1EBEN \u0110\u1EA4U"}),(0,xe.jsx)("b",{children:t.points.toLocaleString("vi-VN")})]}),t.streak>=2&&(0,xe.jsxs)("span",{className:"streak-badge",children:[(0,xe.jsx)(po,{size:13})," \xD7",t.streak]})]})]}),e.showMinimap&&(0,xe.jsxs)("div",{className:"radar-hud","aria-hidden":"true",children:[(0,xe.jsx)("canvas",{ref:r,width:144,height:144,className:"radar-canvas"}),(0,xe.jsxs)("div",{className:"radar-meta",children:[(0,xe.jsx)("span",{children:"RADAR SECTOR 07"}),e.showFps&&(0,xe.jsxs)("b",{children:[t.fps," FPS"]})]})]}),!e.showMinimap&&e.showFps&&(0,xe.jsxs)("div",{className:"fps-standalone",children:[t.fps," FPS"]}),s.length>0&&(0,xe.jsx)("div",{className:"kill-feed","aria-hidden":"true",children:s.map(g=>(0,xe.jsxs)("div",{className:`kill-card ${g.headshot?"hs":""}`,children:[(0,xe.jsx)("span",{className:"kf-gun",children:g.weaponCode}),(0,xe.jsx)("span",{className:"kf-icon",children:g.headshot?"\u26A1 HEADSHOT":"\u2316"}),(0,xe.jsx)("b",{className:"kf-target",children:g.botLabel}),(0,xe.jsxs)("em",{className:"kf-pts",children:["+",g.points]})]},g.id))}),t.ads&&t.weapon==="dmr"&&(0,xe.jsx)("div",{className:"scope-overlay","aria-hidden":"true",children:(0,xe.jsx)("div",{className:"scope-ring"})}),n!==null&&(0,xe.jsx)("div",{className:"damage-direction",style:{transform:`translate(-50%, -50%) rotate(${n}deg)`},"aria-hidden":"true",children:(0,xe.jsx)("i",{})}),(0,xe.jsxs)("div",{className:`crosshair style-${e.crosshairStyle} ${t.ads?"ads":""} ${a==="head"?"headshot":a==="body"?"hit":""}`,style:{"--ch-color":e.crosshairColor},children:[(0,xe.jsx)("span",{}),(0,xe.jsx)("span",{}),(0,xe.jsx)("span",{}),(0,xe.jsx)("span",{}),(0,xe.jsx)("i",{}),t.reloading&&(0,xe.jsxs)("svg",{className:"reload-ring",viewBox:"0 0 44 44",children:[(0,xe.jsx)("circle",{cx:"22",cy:"22",r:"19",className:"ring-bg"}),(0,xe.jsx)("circle",{cx:"22",cy:"22",r:"19",className:"ring-fg",style:{strokeDashoffset:`${119.4*(1-t.reloadProgress)}`}})]})]}),a==="head"&&(0,xe.jsx)("div",{className:"headshot-tag",children:"\u26A1 HEADSHOT \xD72"}),i&&(0,xe.jsx)("div",{className:"hud-banner",children:i}),(0,xe.jsxs)("div",{className:"playing-hud",children:[(0,xe.jsxs)("div",{className:"hud-panel bio-panel",children:[(0,xe.jsxs)("div",{className:"hud-label-row",children:[(0,xe.jsxs)("span",{children:[(0,xe.jsx)(Ed,{size:14})," GI\xC1P SINH H\u1ECCC"]}),(0,xe.jsx)("em",{className:"stance-tag",children:t.airborne?"TR\xCAN KH\xD4NG":t.crouching?"NG\u1ED2I N\u1EA4P":"C\u01A0 \u0110\u1ED8NG"})]}),(0,xe.jsxs)("div",{className:"bio-main",children:[(0,xe.jsxs)("div",{className:`hud-big-num ${t.health<=30?"critical":""}`,children:[t.health,(0,xe.jsx)("small",{children:"/100"})]}),(0,xe.jsxs)("div",{className:"medkit-slots",title:"Nh\u1EA5n [Q] d\xF9ng B\u1ED9 c\u1EE9u th\u01B0\u01A1ng (+35 HP)",children:[(0,xe.jsx)("small",{children:"[Q] C\u1EE8U TH\u01AF\u01A0NG"}),(0,xe.jsx)("div",{children:[0,1,2,3,4].map(g=>(0,xe.jsx)("i",{className:g<t.medkits?"filled":""},g))})]})]}),(0,xe.jsx)("div",{className:"segmented-hp",children:Array.from({length:20},(g,S)=>{let x=(S+1)*5,d=t.health>=x-2;return(0,xe.jsx)("i",{className:`${d?"on":""} ${t.health<=30&&d?"crit":""}`},S)})})]}),(0,xe.jsxs)("div",{className:"hud-center-dock",children:[(0,xe.jsx)("div",{className:"weapon-dock",children:_r.map(g=>{let S=aa[g],x=t.weapon===g;return(0,xe.jsxs)("button",{type:"button",className:`dock-slot ${x?"active":""}`,style:{"--slot-accent":S.accentHex},onPointerDown:d=>{d.stopPropagation(),o(g)},children:[(0,xe.jsxs)("span",{className:"slot-key",children:["[",S.slot,"]"]}),(0,xe.jsx)("b",{children:S.code}),(0,xe.jsxs)("small",{children:[t.ammos[g],"/",S.magazine]})]},g)})}),(0,xe.jsxs)("div",{className:"combat-kpis",children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(wd,{size:13})," H\u1EA0 ",(0,xe.jsx)("strong",{children:String(t.kills).padStart(2,"0")})]}),(0,xe.jsxs)("div",{children:["\u26A1 HS ",(0,xe.jsx)("strong",{children:t.headshots})]}),(0,xe.jsxs)("div",{children:[(0,xe.jsx)(_d,{size:13})," CX ",(0,xe.jsxs)("strong",{children:[l,"%"]})]})]})]}),(0,xe.jsxs)("div",{className:"hud-panel ammo-panel",children:[(0,xe.jsxs)("div",{className:"hud-label-row right",children:[(0,xe.jsx)("span",{children:u.code}),(0,xe.jsx)("small",{children:u.label})]}),(0,xe.jsx)("div",{className:"ammo-main",children:(0,xe.jsxs)("div",{className:`hud-big-num ${t.ammo===0?"critical":""}`,children:[String(t.ammo).padStart(2,"0"),(0,xe.jsxs)("small",{children:["/",String(u.magazine).padStart(2,"0")]})]})}),(0,xe.jsx)("div",{className:"ammo-pips",children:Array.from({length:f},(g,S)=>(0,xe.jsx)("i",{className:S<h?"on":""},S))}),(0,xe.jsx)("div",{className:"ammo-hint",children:t.reloading?"\u0110ANG N\u1EA0P \u0110\u1EA0N...":t.ads?"CH\u1EBE \u0110\u1ED8 NG\u1EAEM QUANG H\u1ECCC (ADS)":"[R] N\u1EA0P \u0110\u1EA0N \xB7 [CHU\u1ED8T PH\u1EA2I] NG\u1EAEM"})]})]})]})}var br=Ca(Xi(),1);var Mr={cyber:{id:"cyber",label:"\u0110\xCAM NG\u1ECCC L\u1EE4C \xB7 SECTOR 07",shortLabel:"NG\u1ECCC L\u1EE4C",skyTop:"#071116",skyHorizon:"#1b3538",fogColor:"#15272a",fogDensity:.017,hemiSky:"#b7f0df",hemiGround:"#1a2428",sunColor:"#d9f4e6",sunIntensity:2.9,floorBase:"#2a3635",wallBase:"#233030",coverBase:"#1b2627",accentColor:"#69f7c6",secondaryAccent:"#f0a854"},solar:{id:"solar",label:"HO\xC0NG H\xD4N L\xD2 PH\u1EA2N \u1EE8NG",shortLabel:"HO\xC0NG H\xD4N",skyTop:"#191019",skyHorizon:"#593325",fogColor:"#36221c",fogDensity:.016,hemiSky:"#ffd5a8",hemiGround:"#2b1d1b",sunColor:"#ffbe7b",sunIntensity:3.3,floorBase:"#382f2c",wallBase:"#2f2726",coverBase:"#241d1d",accentColor:"#ff9d47",secondaryAccent:"#5de6ff"},cryo:{id:"cryo",label:"PH\xD2NG TH\xCD NGHI\u1EC6M CRYO",shortLabel:"B\u0102NG GI\xC1",skyTop:"#0b1829",skyHorizon:"#2d4f6c",fogColor:"#1f374d",fogDensity:.014,hemiSky:"#dff4ff",hemiGround:"#243546",sunColor:"#eef8ff",sunIntensity:3.1,floorBase:"#3c4c5c",wallBase:"#324252",coverBase:"#243240",accentColor:"#56dcff",secondaryAccent:"#a78bfa"}},Hv={easy:{speedMult:.72,damageMult:.625,cooldownMult:1.4,scoreMult:.85,label:"D\u1EC4"},normal:{speedMult:1,damageMult:1,cooldownMult:1,scoreMult:1,label:"TH\u01AF\u1EDCNG"},hard:{speedMult:1.42,damageMult:1.5,cooldownMult:.7,scoreMult:1.35,label:"KH\xD3"}},xo={striker:{kind:"striker",label:"STRIKER",maxHealth:100,speed:1.55,stopDistance:9,fireRange:22,damage:8,cooldownBase:2.3,cooldownJitter:1.4,scale:1,armorColor:"#7d9185",secondaryColor:"#253534",glowColor:"#ff7b47",dropChance:.26,scoreValue:100},rusher:{kind:"rusher",label:"RUSHER",maxHealth:70,speed:2.65,stopDistance:3.4,fireRange:14,damage:6,cooldownBase:1.42,cooldownJitter:.8,scale:.88,armorColor:"#9e9262",secondaryColor:"#2c2920",glowColor:"#ffdd4a",dropChance:.3,scoreValue:135},heavy:{kind:"heavy",label:"TITAN",maxHealth:240,speed:1.08,stopDistance:10.5,fireRange:26,damage:13,cooldownBase:2.45,cooldownJitter:1.05,scale:1.26,armorColor:"#6c627a",secondaryColor:"#231f2b",glowColor:"#ff3b7f",dropChance:.88,scoreValue:300}};function T1(t){return t==="easy"||t==="normal"||t==="hard"}function A1(t){return t==="waves"||t==="timeattack"||t==="endless"}function E1(t){return t==="cyber"||t==="solar"||t==="cryo"}function I1(t){return t<6?"striker":t%8===0?"heavy":t%3===0?"rusher":"striker"}function Gv(t,e=1){let a=Math.max(1,Math.floor(t)),n=Math.max(0,e-1)*2,i=Math.min(30,4+a*2+n),s=[],r=a>=3?Math.min(4,Math.floor((a-1)/2)+(a%5===0?1:0)):0,o=a>=2?Math.min(i-r-2,Math.floor(i*.35)):1,l=Math.max(1,i-r-o);for(let u=0;u<l;u++)s.push("striker");for(let u=0;u<o;u++)s.push("rusher");for(let u=0;u<r;u++)s.push("heavy");return s}var Sm="aimforge-scores-v1";function Nd(){if(typeof window>"u")return[];try{let t=JSON.parse(localStorage.getItem(Sm)||"[]");return Array.isArray(t)?t.filter(B3).slice(0,60):[]}catch{return[]}}function R1(){if(!(typeof window>"u"))try{localStorage.removeItem(Sm)}catch{}}function B3(t){if(!t||typeof t!="object")return!1;let e=t;return!(!(typeof e.name=="string"&&e.name.length>=1&&e.name.length<=16&&T1(e.difficulty)&&typeof e.date=="string"&&!Number.isNaN(Date.parse(e.date))&&Number.isInteger(e.kills)&&Number(e.kills)>=0&&Number(e.kills)<=1e4&&Number.isInteger(e.shots)&&Number(e.shots)>=0&&Number(e.shots)<=1e5&&Number.isInteger(e.hits)&&Number(e.hits)>=0&&Number(e.hits)<=Number(e.shots)&&Number(e.kills)<=Number(e.hits)&&typeof e.time=="number"&&Number.isFinite(e.time)&&e.time>=0&&e.time<=86400&&Number(e.shots)<=(e.time+1)*9)||e.headshots!==void 0&&(!Number.isInteger(e.headshots)||Number(e.headshots)<0||Number(e.headshots)>Number(e.hits))||e.points!==void 0&&(!Number.isInteger(e.points)||Number(e.points)<0||Number(e.points)>9999999)||e.maxStreak!==void 0&&(!Number.isInteger(e.maxStreak)||Number(e.maxStreak)<0)||e.wave!==void 0&&(!Number.isInteger(e.wave)||Number(e.wave)<1||Number(e.wave)>999)||e.mode!==void 0&&!A1(e.mode))}function D1(t){return[...t].sort((e,a)=>(a.points??a.kills*100)-(e.points??e.kills*100)||a.kills-e.kills||(a.wave??0)-(e.wave??0)||a.hits/Math.max(1,a.shots)-e.hits/Math.max(1,e.shots)||e.time-a.time)}var w1=[{minLevel:1,title:"T\xC2N BINH CHI\u1EBEN THU\u1EACT"},{minLevel:4,title:"\u0110\u1EB6C V\u1EE4 TI\u1EC0N PHONG"},{minLevel:8,title:"X\u1EA0 TH\u1EE6 TINH NHU\u1EC6"},{minLevel:14,title:"CH\u1EC8 HUY SECTOR 07"},{minLevel:22,title:"B\u1EACC TH\u1EA6Y T\xC2M NG\u1EAEM"},{minLevel:32,title:"HUY\u1EC0N THO\u1EA0I AIMFORGE"}];function Vv(t){let e=t.difficulty==="hard"?1.35:t.difficulty==="easy"?.85:1,a=t.kills*28+(t.headshots??0)*18+Math.max(0,(t.wave??1)-1)*55;return Math.round(a*e)}function ym(t){let e=0,a=0,n=0,i=0,s=0,r=0,o=1;for(let f of t){e+=Vv(f),a+=f.kills,n+=f.headshots??0,i+=f.shots,s+=f.hits;let h=f.points??f.kills*100;h>r&&(r=h),(f.wave??1)>o&&(o=f.wave??1)}let l=1,u=e,c=450;for(;u>=c&&l<99;)u-=c,l++,c=450+(l-1)*180;let p=w1[0].title;for(let f of w1)l>=f.minLevel&&(p=f.title);return{level:l,rankTitle:p,xpCurrent:u,xpNext:c,xpPercent:Math.min(100,Math.round(u/c*100)),totalMatches:t.length,totalKills:a,totalHeadshots:n,bestPoints:r,bestWave:o,avgAccuracy:i>0?Math.round(s/i*100):0}}var Oe=Ca(Vn(),1),O3={easy:"D\u1EC4",normal:"TH\u01AF\u1EDCNG",hard:"KH\xD3"},F3={waves:"\u0110\u1EE2T S\xD3NG",timeattack:"90 GI\xC2Y",endless:"T\u1EF0 DO"};function qv({onCleared:t,onClose:e}){let[a,n]=(0,br.useState)(()=>Nd()),[i,s]=(0,br.useState)("all"),[r,o]=(0,br.useState)("top"),[l,u]=(0,br.useState)(!1),c=(0,br.useMemo)(()=>ym(a),[a]),p=(0,br.useMemo)(()=>{let h=i==="all"?a:a.filter(g=>(g.mode||"waves")===i);return r==="top"?D1(h):[...h].sort((g,S)=>Date.parse(S.date)-Date.parse(g.date))},[a,i,r]);function f(){if(!l){u(!0);return}R1(),n([]),u(!1),t()}return(0,Oe.jsx)("div",{className:"modal-backdrop",onClick:e,children:(0,Oe.jsxs)("section",{className:"modal-card scores-modal",role:"dialog","aria-modal":"true","aria-label":"H\u1ED3 s\u01A1 \u0111\u1EB7c v\u1EE5 v\xE0 b\u1EA3ng th\xE0nh t\xEDch",onClick:h=>h.stopPropagation(),children:[(0,Oe.jsxs)("div",{className:"modal-header",children:[(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{className:"modal-eyebrow",children:"H\u1ED2 S\u01A0 CHI\u1EBEN \u0110\u1EA4U C\xC1 NH\xC2N \xB7 L\u01AFU TR\u1EEE NGO\u1EA0I TUY\u1EBEN"}),(0,Oe.jsxs)("h2",{children:[(0,Oe.jsx)(mo,{size:22})," H\u1ED2 S\u01A0 & K\u1EF6 L\u1EE4C"]})]}),(0,Oe.jsx)("button",{className:"icon-close",onClick:e,"aria-label":"\u0110\xF3ng",children:(0,Oe.jsx)(go,{size:19})})]}),(0,Oe.jsxs)("div",{className:"career-banner",children:[(0,Oe.jsxs)("div",{className:"career-rank-head",children:[(0,Oe.jsxs)("div",{className:"career-lv",children:["LV.",String(c.level).padStart(2,"0")]}),(0,Oe.jsxs)("div",{className:"career-rank-info",children:[(0,Oe.jsx)("small",{children:"QU\xC2N H\xC0M HI\u1EC6N T\u1EA0I"}),(0,Oe.jsxs)("b",{children:[(0,Oe.jsx)(fo,{size:15})," ",c.rankTitle]}),(0,Oe.jsx)("div",{className:"xp-track",children:(0,Oe.jsx)("i",{style:{width:`${c.xpPercent}%`}})})]}),(0,Oe.jsxs)("div",{className:"career-xp-num",children:[c.xpCurrent," / ",c.xpNext," XP"]})]}),(0,Oe.jsxs)("div",{className:"career-kpis",children:[(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{children:"T\u1ED4NG H\u1EA0 G\u1EE4C"}),(0,Oe.jsx)("strong",{children:c.totalKills})]}),(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{children:"HEADSHOT"}),(0,Oe.jsx)("strong",{children:c.totalHeadshots})]}),(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{children:"K\u1EF6 L\u1EE4C \u0110I\u1EC2M"}),(0,Oe.jsx)("strong",{children:c.bestPoints.toLocaleString("vi-VN")})]}),(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{children:"\u0110\u1EE2T CAO NH\u1EA4T"}),(0,Oe.jsxs)("strong",{children:["W",c.bestWave]})]}),(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("span",{children:"CH\xCDNH X\xC1C TB"}),(0,Oe.jsxs)("strong",{children:[c.avgAccuracy,"%"]})]})]})]}),(0,Oe.jsx)("div",{className:"score-tabs",children:[["all","T\u1EA4T C\u1EA2 CH\u1EBE \u0110\u1ED8"],["waves","\u0110\u1EE2T S\xD3NG (WAVE)"],["timeattack","\u0110UA 90 GI\xC2Y"],["endless","HU\u1EA4N LUY\u1EC6N T\u1EF0 DO"]].map(([h,g])=>(0,Oe.jsx)("button",{type:"button",className:i===h?"active":"",onClick:()=>s(h),children:g},h))}),(0,Oe.jsxs)("div",{className:"score-Subbar",children:[(0,Oe.jsxs)("div",{className:"sort-pills",children:[(0,Oe.jsx)("button",{type:"button",className:r==="top"?"active":"",onClick:()=>o("top"),children:"\u0110I\u1EC2M CAO NH\u1EA4T"}),(0,Oe.jsx)("button",{type:"button",className:r==="recent"?"active":"",onClick:()=>o("recent"),children:"L\u1ECACH S\u1EEC G\u1EA6N \u0110\xC2Y"})]}),a.length>0&&(0,Oe.jsxs)("button",{type:"button",className:"clear-scores-btn",onClick:f,children:[(0,Oe.jsx)(yr,{size:13})," ",l?"NH\u1EA4N L\u1EA6N N\u1EEEA \u0110\u1EC2 X\xD3A":"X\xD3A D\u1EEE LI\u1EC6U"]})]}),(0,Oe.jsxs)("div",{className:"score-table",children:[(0,Oe.jsxs)("div",{className:"score-row score-header",children:[(0,Oe.jsx)("span",{children:"#"}),(0,Oe.jsx)("span",{children:"\u0110\u1EB6C V\u1EE4"}),(0,Oe.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8"}),(0,Oe.jsx)("span",{children:"H\u1EA0 / HS / CX"}),(0,Oe.jsx)("span",{children:"\u0110I\u1EC2M S\u1ED0"})]}),p.length===0?(0,Oe.jsx)("div",{className:"score-empty",children:"CH\u01AFA C\xD3 L\u01AF\u1EE2T \u0110\u1EA4U N\xC0O \u2014 H\xC3Y XU\u1EA4T K\xCDCH \u0110\u1EC2 GHI K\u1EF6 L\u1EE4C \u0110\u1EA6U TI\xCAN"}):p.slice(0,25).map((h,g)=>{let S=h.shots?Math.round(h.hits/h.shots*100):0,x=h.headshots??0,d=h.points??h.kills*100,m=`${F3[h.mode||"waves"]} \xB7 ${O3[h.difficulty]}${(h.mode||"waves")==="waves"&&h.wave?` \xB7 W${h.wave}`:""}`;return(0,Oe.jsxs)("div",{className:"score-row",children:[(0,Oe.jsx)("span",{className:"rank-num",children:String(g+1).padStart(2,"0")}),(0,Oe.jsxs)("span",{children:[(0,Oe.jsx)("b",{children:h.name}),(0,Oe.jsxs)("small",{className:"score-date",children:[new Date(h.date).toLocaleString("vi-VN")," \xB7"," ",Math.floor(h.time/60),":",String(Math.floor(h.time%60)).padStart(2,"0")]})]}),(0,Oe.jsx)("span",{children:m}),(0,Oe.jsxs)("span",{children:[h.kills," K \xB7 ",x," HS \xB7 ",S,"%"]}),(0,Oe.jsx)("strong",{children:d.toLocaleString("vi-VN")})]},`${h.date}-${g}`)})]})]})})}var P1="aimforge-settings-v2",N1=[{value:"#b9f8d5",label:"NG\u1ECCC L\u1EE4C"},{value:"#56dcff",label:"XANH QUANG H\u1ECCC"},{value:"#ffe066",label:"V\xC0NG T\xC2M \u0110I\u1EC2M"},{value:"#ff6b9d",label:"H\u1ED2NG LASER"}],pa={agentName:"\u0110\u1EB6C V\u1EE4 01",sensitivity:1,fov:74,volume:.78,muted:!1,crosshairStyle:"cross",crosshairColor:"#b9f8d5",quality:"ultra",theme:"cyber",showMinimap:!0,showDamageNumbers:!0,showFps:!0,touchControls:!1};function Wv(t,e,a,n){return typeof t!="number"||!Number.isFinite(t)?n:Math.max(e,Math.min(a,t))}function U1(t){if(!t||typeof t!="object")return{...pa};let e=t,a=typeof e.agentName=="string"?e.agentName.trim().slice(0,16):"",n=e.crosshairStyle==="dot"||e.crosshairStyle==="circle"||e.crosshairStyle==="cross"?e.crosshairStyle:pa.crosshairStyle,i=e.quality==="low"||e.quality==="high"||e.quality==="ultra"?e.quality:pa.quality,s=E1(e.theme)?e.theme:pa.theme,r=typeof e.crosshairColor=="string"&&/^#[0-9a-fA-F]{6}$/.test(e.crosshairColor)?e.crosshairColor:pa.crosshairColor;return{agentName:a||pa.agentName,sensitivity:Number(Wv(e.sensitivity,.25,3,pa.sensitivity).toFixed(2)),fov:Math.round(Wv(e.fov,60,105,pa.fov)),volume:Number(Wv(e.volume,0,1,pa.volume).toFixed(2)),muted:!!e.muted,crosshairStyle:n,crosshairColor:r,quality:i,theme:s,showMinimap:typeof e.showMinimap=="boolean"?e.showMinimap:pa.showMinimap,showDamageNumbers:typeof e.showDamageNumbers=="boolean"?e.showDamageNumbers:pa.showDamageNumbers,showFps:typeof e.showFps=="boolean"?e.showFps:pa.showFps,touchControls:typeof e.touchControls=="boolean"?e.touchControls:pa.touchControls}}function B1(){if(typeof window>"u")return{...pa};try{let t=localStorage.getItem(P1)||localStorage.getItem("aimforge-settings-v1");return t?U1(JSON.parse(t)):{...pa}}catch{return{...pa}}}function O1(t){let e=U1(t);if(typeof window<"u")try{localStorage.setItem(P1,JSON.stringify(e))}catch{}return e}var De=Ca(Vn(),1);function Xv({settings:t,onChange:e,onClose:a}){function n(i){e({...t,...i})}return(0,De.jsx)("div",{className:"modal-backdrop",onClick:a,children:(0,De.jsxs)("section",{className:"modal-card settings-modal",role:"dialog","aria-modal":"true","aria-label":"C\xE0i \u0111\u1EB7t \u0111\u1ED3 ho\u1EA1 v\xE0 \u0111i\u1EC1u khi\u1EC3n",onClick:i=>i.stopPropagation(),children:[(0,De.jsxs)("div",{className:"modal-header",children:[(0,De.jsxs)("div",{children:[(0,De.jsx)("span",{className:"modal-eyebrow",children:"C\u1EA4U H\xCCNH H\u1EC6 TH\u1ED0NG \xB7 OFFLINE ENGINE 3.0"}),(0,De.jsxs)("h2",{children:[(0,De.jsx)(Ci,{size:22})," \u0110\u1ED2 HO\u1EA0 & \u0110I\u1EC0U KHI\u1EC2N"]})]}),(0,De.jsx)("button",{className:"icon-close",onClick:a,"aria-label":"\u0110\xF3ng",children:(0,De.jsx)(go,{size:19})})]}),(0,De.jsxs)("div",{className:"settings-columns",children:[(0,De.jsxs)("div",{className:"settings-section",children:[(0,De.jsxs)("div",{className:"section-label",children:[(0,De.jsx)(Td,{size:14})," \u0110\u1ED2 HO\u1EA0 3D & B\u1ED0I C\u1EA2NH"]}),(0,De.jsxs)("div",{className:"settings-field",children:[(0,De.jsx)("span",{children:"B\u1ED0I C\u1EA2NH \xC1NH S\xC1NG \u0110\u1EA4U TR\u01AF\u1EDCNG"}),(0,De.jsx)("div",{className:"theme-cards",children:["cyber","solar","cryo"].map(i=>{let s=Mr[i];return(0,De.jsxs)("button",{type:"button",className:`theme-choice ${t.theme===i?"active":""}`,onClick:()=>n({theme:i}),children:[(0,De.jsx)("i",{style:{background:`linear-gradient(135deg, ${s.skyHorizon}, ${s.accentColor})`}}),(0,De.jsx)("b",{children:s.shortLabel})]},i)})})]}),(0,De.jsxs)("div",{className:"settings-field",children:[(0,De.jsx)("span",{children:"CH\u1EA4T L\u01AF\u1EE2NG K\u1EBET XU\u1EA4T (GRAPHICS PRESET)"}),(0,De.jsx)("div",{className:"segmented-row",children:[["ultra","SI\xCAU C\u1EA4P (HDR BLOOM)"],["high","CAO (S\u1EAEC N\xC9T)"],["low","T\u1ED0I \u01AFU FPS"]].map(([i,s])=>(0,De.jsx)("button",{type:"button",className:t.quality===i?"active":"",onClick:()=>n({quality:i}),children:s},i))})]}),(0,De.jsxs)("label",{className:"settings-field",children:[(0,De.jsxs)("span",{children:["G\xD3C NH\xCCN CAMERA (FOV) ",(0,De.jsxs)("strong",{children:[t.fov,"\xB0"]})]}),(0,De.jsx)("input",{type:"range",min:60,max:105,step:1,value:t.fov,onChange:i=>n({fov:Number(i.target.value)})})]}),(0,De.jsxs)("div",{className:"settings-toggles",children:[(0,De.jsxs)("label",{children:[(0,De.jsx)("input",{type:"checkbox",checked:t.showDamageNumbers,onChange:i=>n({showDamageNumbers:i.target.checked})}),(0,De.jsx)("span",{children:"HI\u1EC2N TH\u1ECA S\u1ED0 S\xC1T TH\u01AF\u01A0NG N\u1ED4I 3D KHI B\u1EAEN TR\xDANG"})]}),(0,De.jsxs)("label",{children:[(0,De.jsx)("input",{type:"checkbox",checked:t.showMinimap,onChange:i=>n({showMinimap:i.target.checked})}),(0,De.jsx)("span",{children:"HI\u1EC2N TH\u1ECA RADAR QU\xC9T M\u1EE4C TI\xCAU"})]}),(0,De.jsxs)("label",{children:[(0,De.jsx)("input",{type:"checkbox",checked:t.showFps,onChange:i=>n({showFps:i.target.checked})}),(0,De.jsx)("span",{children:"HI\u1EC2N TH\u1ECA CH\u1EC8 S\u1ED0 KHUNG H\xCCNH (FPS)"})]}),(0,De.jsxs)("label",{children:[(0,De.jsx)("input",{type:"checkbox",checked:t.touchControls,onChange:i=>n({touchControls:i.target.checked})}),(0,De.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8 N\xDAT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG (MOBILE / TABLET)"})]})]})]}),(0,De.jsxs)("div",{className:"settings-section",children:[(0,De.jsxs)("div",{className:"section-label",children:[(0,De.jsx)(ho,{size:14})," T\xC2M NG\u1EAEM, CHU\u1ED8T & H\u1ED2 S\u01A0"]}),(0,De.jsxs)("label",{className:"settings-field",children:[(0,De.jsx)("span",{children:"BI\u1EC6T DANH \u0110\u1EB6C V\u1EE4 (L\u01AFU TR\xCAN THI\u1EBET B\u1ECA)"}),(0,De.jsx)("input",{type:"text",maxLength:16,value:t.agentName,onChange:i=>n({agentName:i.target.value.slice(0,16)||"\u0110\u1EB6C V\u1EE4 01"}),placeholder:"\u0110\u1EB6C V\u1EE4 01"})]}),(0,De.jsxs)("label",{className:"settings-field",children:[(0,De.jsxs)("span",{children:["\u0110\u1ED8 NH\u1EA0Y CHU\u1ED8T (SENSITIVITY) ",(0,De.jsxs)("strong",{children:[t.sensitivity.toFixed(2),"x"]})]}),(0,De.jsx)("input",{type:"range",min:.25,max:3,step:.05,value:t.sensitivity,onChange:i=>n({sensitivity:Number(i.target.value)})})]}),(0,De.jsxs)("label",{className:"settings-field",children:[(0,De.jsxs)("span",{children:["\xC2M L\u01AF\u1EE2NG T\u1ED4NG ",(0,De.jsxs)("strong",{children:[Math.round(t.volume*100),"%"]})]}),(0,De.jsx)("input",{type:"range",min:0,max:1,step:.05,value:t.volume,onChange:i=>n({volume:Number(i.target.value),muted:!1})})]}),(0,De.jsxs)("div",{className:"settings-field",children:[(0,De.jsx)("span",{children:"KI\u1EC2U T\xC2M NG\u1EAEM"}),(0,De.jsx)("div",{className:"segmented-row",children:[["cross","CH\u1EEE TH\u1EACP"],["dot","CH\u1EA4M T\xC2M"],["circle","V\xD2NG QUANG H\u1ECCC"]].map(([i,s])=>(0,De.jsx)("button",{type:"button",className:t.crosshairStyle===i?"active":"",onClick:()=>n({crosshairStyle:i}),children:s},i))})]}),(0,De.jsxs)("div",{className:"settings-field",children:[(0,De.jsx)("span",{children:"M\xC0U S\u1EAEC T\xC2M NG\u1EAEM"}),(0,De.jsx)("div",{className:"color-swatches",children:N1.map(i=>(0,De.jsxs)("button",{type:"button",className:t.crosshairColor===i.value?"active":"",style:{"--swatch":i.value},onClick:()=>n({crosshairColor:i.value}),children:[(0,De.jsx)("i",{style:{background:i.value}}),i.label]},i.value))})]})]})]}),(0,De.jsxs)("div",{className:"modal-footer",children:[(0,De.jsx)("button",{type:"button",className:"tactical-btn secondary",onClick:()=>e({...pa,agentName:t.agentName}),children:"KH\xD4I PH\u1EE4C M\u1EB6C \u0110\u1ECANH"}),(0,De.jsx)("button",{type:"button",className:"tactical-btn primary",onClick:a,children:"\xC1P D\u1EE4NG & \u0110\xD3NG"})]})]})})}var eu=Ca(Xi(),1),bn=Ca(Vn(),1);function Yv({bridgeRef:t,ads:e,crouching:a,onLook:n,onFireChange:i,onToggleAds:s,onReload:r,onJump:o,onToggleCrouch:l,onHeal:u,onPause:c}){let p=(0,eu.useRef)(null),f=(0,eu.useRef)({x:0,y:0}),h=(0,eu.useRef)(null),[g,S]=(0,eu.useState)({x:0,y:0}),x=42;return(0,bn.jsxs)("div",{className:"touch-layer",children:[(0,bn.jsx)("div",{className:"touch-stick",onPointerDown:d=>{if(p.current!==null)return;d.currentTarget.setPointerCapture(d.pointerId),p.current=d.pointerId;let m=d.currentTarget.getBoundingClientRect();f.current={x:m.left+m.width/2,y:m.top+m.height/2}},onPointerMove:d=>{if(p.current!==d.pointerId)return;let m=d.clientX-f.current.x,_=d.clientY-f.current.y,y=Math.hypot(m,_),T=y>x?x/y:1,E=m*T,v=_*T;S({x:E,y:v}),t.current.moveX=E/x,t.current.moveY=-v/x},onPointerUp:d=>{p.current===d.pointerId&&(p.current=null,S({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},onPointerCancel:d=>{p.current===d.pointerId&&(p.current=null,S({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},children:(0,bn.jsx)("div",{className:"touch-stick-knob",style:{transform:`translate(${g.x}px, ${g.y}px)`}})}),(0,bn.jsx)("div",{className:"touch-look-zone",onPointerDown:d=>{h.current===null&&(d.currentTarget.setPointerCapture(d.pointerId),h.current={id:d.pointerId,x:d.clientX,y:d.clientY})},onPointerMove:d=>{if(!h.current||h.current.id!==d.pointerId)return;let m=d.clientX-h.current.x,_=d.clientY-h.current.y;h.current.x=d.clientX,h.current.y=d.clientY,n(m*1.65,_*1.65)},onPointerUp:d=>{h.current?.id===d.pointerId&&(h.current=null)},onPointerCancel:d=>{h.current?.id===d.pointerId&&(h.current=null)}}),(0,bn.jsxs)("div",{className:"touch-actions",children:[(0,bn.jsx)("button",{type:"button",className:`touch-btn ${e?"active":""}`,onPointerDown:s,children:"NG\u1EAEM"}),(0,bn.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:o,children:"NH\u1EA2Y"}),(0,bn.jsx)("button",{type:"button",className:`touch-btn ${a?"active":""}`,onPointerDown:l,children:"NG\u1ED2I"}),(0,bn.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:r,children:"N\u1EA0P"}),(0,bn.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:u,children:"+M\xC1U"}),(0,bn.jsx)("button",{type:"button",className:"touch-btn fire",onPointerDown:d=>{d.currentTarget.setPointerCapture(d.pointerId),i(!0)},onPointerUp:()=>i(!1),onPointerCancel:()=>i(!1),children:"B\u1EAEN"})]}),(0,bn.jsx)("button",{type:"button",className:"touch-pause-btn",onPointerDown:c,children:"T\u1EA0M D\u1EEANG"})]})}var _m=class{constructor(){this.ctx=null;this.noiseBuffer=null;this.volume=.75;this.muted=!1}setConfig(e,a){this.volume=Math.max(0,Math.min(1,e)),this.muted=a}ensureContext(){if(this.muted||this.volume<=.001)return null;try{if(this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuffer){let e=Math.floor(this.ctx.sampleRate*.22),a=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=a.getChannelData(0);for(let i=0;i<e;i++)n[i]=(Math.random()*2-1)*Math.exp(-i/(e*.35));this.noiseBuffer=a}return this.ctx}catch{return null}}gainScale(e){return Math.max(5e-4,e*this.volume)}playTone(e,a,n,i,s,r=0){let o=this.ensureContext();if(o)try{let l=o.currentTime+r,u=o.createOscillator(),c=o.createGain();u.type=i,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(Math.max(28,a),l+n),c.gain.setValueAtTime(this.gainScale(s),l),c.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(c),c.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playNoise(e,a,n,i,s=1.1,r=0){let o=this.ensureContext();if(!(!o||!this.noiseBuffer))try{let l=o.currentTime+r,u=o.createBufferSource();u.buffer=this.noiseBuffer;let c=o.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(e,l),c.Q.setValueAtTime(s,l);let p=o.createGain();p.gain.setValueAtTime(this.gainScale(i),l),p.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(c),c.connect(p),p.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playShot(e){e==="rifle"?(this.playNoise(1850,"bandpass",.075,.09,.9),this.playTone(155,50,.085,"sawtooth",.055)):e==="shotgun"?(this.playNoise(920,"lowpass",.16,.14,.8),this.playTone(98,34,.17,"triangle",.09),this.playTone(340,220,.05,"square",.02,.24)):(this.playNoise(2600,"bandpass",.11,.1,1.3),this.playTone(220,44,.15,"sawtooth",.065),this.playTone(880,310,.09,"sine",.025))}playHit(e){e?(this.playTone(1220,1480,.075,"sine",.06),this.playTone(1840,2120,.11,"triangle",.045,.02)):this.playTone(680,420,.06,"sine",.04)}playWeaponSwitch(){this.playTone(420,560,.045,"triangle",.025)}playReloadStart(){this.playTone(280,170,.09,"triangle",.035),this.playNoise(1400,"bandpass",.05,.03,1.5,.08)}playReloadDone(){this.playTone(390,580,.07,"triangle",.035),this.playTone(640,780,.06,"sine",.025,.05)}playFootstep(e){this.playTone(e?92:76,36,.055,"sine",e?.026:.017),this.playNoise(380,"lowpass",.04,e?.018:.011)}playJump(){this.playTone(115,210,.09,"sine",.03)}playHeal(){this.playTone(480,660,.12,"sine",.045),this.playTone(660,880,.14,"sine",.04,.08)}playPickup(e){e==="medkit"?this.playHeal():(this.playTone(440,590,.08,"triangle",.04),this.playTone(620,820,.09,"triangle",.035,.06))}playHurt(){this.playTone(105,42,.15,"sawtooth",.05),this.playNoise(420,"lowpass",.1,.04)}playWaveClear(){this.playTone(523.25,530,.12,"triangle",.045,0),this.playTone(659.25,665,.12,"triangle",.045,.11),this.playTone(783.99,795,.22,"sine",.05,.22)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.noiseBuffer=null)}};var Ud=[{x:-9,z:-8,w:5,d:3,h:2.5},{x:9,z:-10,w:5,d:3,h:2.5},{x:-15,z:-1,w:3,d:5,h:2.8},{x:15,z:1,w:3,d:5,h:2.8},{x:-7,z:7,w:4,d:3,h:1.5},{x:8,z:8,w:4,d:3,h:1.5},{x:0,z:-15,w:5,d:3,h:2},{x:0,z:18,w:5,d:3,h:1.5}],Mm=[[-11,-17],[0,-20],[11,-16],[-18,-12],[17,-4],[-13,2],[-21,-21],[21,-20],[-21,12],[21,12]],Bd=[[-20,-20],[20,-18],[-20,10],[20,10],[0,-22],[-10,-20],[12,-22],[-18,-4]];function Lr(t,e,a=.45){return Math.abs(t)>27||Math.abs(e)>27?!0:Ud.some(n=>Math.abs(t-n.x)<n.w/2+a&&Math.abs(e-n.z)<n.d/2+a)}var F1=[0,.55,-.55,1.05,-1.05,1.52,-1.52];function k1(t,e,a,n,i=.6,s=1){let r=a-t,o=n-e,l=Math.hypot(r,o);if(l<1e-4)return[0,0];let u=Math.atan2(r,o),c=Math.min(1.35,l);for(let p=0;p<F1.length;p++){let h=F1[p]*(s>=0?1:-1),g=u+h,S=Math.sin(g),x=Math.cos(g);if(!Lr(t+S*c,e+x*c,i)&&!Lr(t+S*(c*.5),e+x*(c*.5),i))return[S,x]}return[r/l,o/l]}function z1(t,e,a,n,i,s,r="#69f7c6",o=0){let l=t.getContext("2d");if(!l)return;let u=t.width,c=u/2,p=(c-12)/29;l.clearRect(0,0,u,u),l.save(),l.beginPath(),l.arc(c,c,c-3,0,Math.PI*2);let f=l.createRadialGradient(c,c,8,c,c,c-3);f.addColorStop(0,"rgba(10, 26, 24, 0.9)"),f.addColorStop(1,"rgba(5, 14, 15, 0.94)"),l.fillStyle=f,l.fill(),l.lineWidth=1.6,l.strokeStyle="rgba(185, 248, 213, 0.36)",l.stroke(),l.clip(),l.strokeStyle="rgba(185, 248, 213, 0.09)",l.lineWidth=1;for(let m of[c*.35,c*.68])l.beginPath(),l.arc(c,c,m,0,Math.PI*2),l.stroke();l.beginPath(),l.moveTo(c,6),l.lineTo(c,u-6),l.moveTo(6,c),l.lineTo(u-6,c),l.stroke();let h=o*1.8%(Math.PI*2);l.beginPath(),l.moveTo(c,c),l.arc(c,c,c,h,h+.42),l.closePath(),l.fillStyle="rgba(105, 247, 198, 0.08)",l.fill(),l.save(),l.translate(c,c),l.rotate(n);let g=(m,_)=>[(m-e)*p,(_-a)*p],[S,x]=g(-27,-27),d=54*p;l.strokeStyle="rgba(143, 255, 225, 0.24)",l.lineWidth=1.2,l.strokeRect(S,x,d,d),l.fillStyle="rgba(155, 185, 174, 0.36)";for(let m of Ud){let[_,y]=g(m.x-m.w/2,m.z-m.d/2);l.fillRect(_,y,m.w*p,m.d*p)}for(let m of s){let[_,y]=g(m.x,m.z);l.fillStyle=m.kind==="medkit"?"#7effbf":"#7ce2ff",l.fillRect(_-2.4,y-2.4,4.8,4.8)}for(let m of i){let[_,y]=g(m.x,m.z);m.kind==="heavy"&&(l.beginPath(),l.arc(_,y,6.8,0,Math.PI*2),l.fillStyle="rgba(255, 59, 127, 0.26)",l.fill()),l.beginPath();let T=m.kind==="heavy"?4.4:m.kind==="rusher"?3:3.5;l.arc(_,y,T,0,Math.PI*2),l.fillStyle=m.kind==="heavy"?"#ff3b7f":m.kind==="rusher"?"#ffdd4a":"#ff7b47",l.fill()}l.restore(),l.beginPath(),l.moveTo(c,c),l.arc(c,c,c*.72,-Math.PI/2-.5,-Math.PI/2+.5),l.closePath(),l.fillStyle="rgba(185, 248, 213, 0.12)",l.fill(),l.beginPath(),l.moveTo(c,c-5),l.lineTo(c+4,c+4),l.lineTo(c,c+2),l.lineTo(c-4,c+4),l.closePath(),l.fillStyle=r,l.fill(),l.restore()}var Lm=class extends to{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Hn;e.deleteAttribute("uv");let a=new cr({side:wa}),n=new cr,i=new pr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Et(e,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Pc(e,n,6),o=new ha;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Et(e,tu(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new Et(e,tu(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let c=new Et(e,tu(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let p=new Et(e,tu(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let f=new Et(e,tu(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new Et(e,tu(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function tu(t){return new Hc({color:0,emissive:16777215,emissiveIntensity:t})}var Od=new H;function hi(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Od.copy(e),Od[n]=0,Od.normalize();let u=.5*r/(r+o),c=1-Od.angleTo(t)/l;return Math.sign(Od[a])===1?c*u:o/(r+o)+u+u*(1-c)}var Cm=class t extends Hn{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,u=new H,c=new H(e,a,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,g=p.length/6,S=new H,x=.5/r;for(let d=0,m=0;d<p.length;d+=3,m+=2)switch(l.fromArray(p,d),u.copy(l),u.x-=Math.sign(u.x)*x,u.y-=Math.sign(u.y)*x,u.z-=Math.sign(u.z)*x,u.normalize(),p[d+0]=c.x*Math.sign(l.x)+u.x*s,p[d+1]=c.y*Math.sign(l.y)+u.y*s,p[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/g)){case 0:S.set(1,0,0),h[m+0]=hi(S,u,"z","y",s,n),h[m+1]=1-hi(S,u,"y","z",s,a);break;case 1:S.set(-1,0,0),h[m+0]=1-hi(S,u,"z","y",s,n),h[m+1]=1-hi(S,u,"y","z",s,a);break;case 2:S.set(0,1,0),h[m+0]=1-hi(S,u,"x","z",s,e),h[m+1]=hi(S,u,"z","x",s,n);break;case 3:S.set(0,-1,0),h[m+0]=1-hi(S,u,"x","z",s,e),h[m+1]=1-hi(S,u,"z","x",s,n);break;case 4:S.set(0,0,1),h[m+0]=1-hi(S,u,"x","y",s,e),h[m+1]=1-hi(S,u,"y","x",s,a);break;case 5:S.set(0,0,-1),h[m+0]=hi(S,u,"x","y",s,e),h[m+1]=1-hi(S,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var au={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},k3=new so(-1,1,1,-1,0,1),Zv=class extends Ia{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},z3=new Zv,Cr=class{constructor(e){this._mesh=new Et(z3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tm=class extends qn{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Ma?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cs.clone(e.uniforms),this.material=new Ma({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cr(this.material)}render(e,a,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fd=class extends qn{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Am=class extends qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Em=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let n=e.getSize(new ze);this._width=n.width,this._height=n.height,a=new Ea(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xa}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tm(au),this.copyPass.material.blending=_s,this.timer=new Yc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fd!==void 0&&(r instanceof Fd?n=!0:r instanceof Am&&(n=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var kd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Im=class extends qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Cs.clone(kd.uniforms),this.material=new Vl({name:kd.name,uniforms:this.uniforms,vertexShader:kd.vertexShader,fragmentShader:kd.fragmentShader}),this._fsQuad=new Cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ed?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===td&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wm=class extends qn{constructor(e,a,n=null,i=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,a,n){let i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var H1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nu=class t extends qn{constructor(e,a=1,n,i){super(),this.strength=a,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ea(s,r,{type:Xa,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let p=new Ea(s,r,{type:Xa,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new Ea(s,r,{type:Xa,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}let o=H1;this.highPassUniforms=Cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ma({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ze(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cs.clone(au.uniforms),this.blendMaterial=new Ma({uniforms:this.copyUniforms,vertexShader:au.vertexShader,fragmentShader:au.fragmentShader,premultipliedAlpha:!0,blending:Qc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new zn,this._fsQuad=new Cr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let n=Math.round(e/2),i=Math.round(a/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ze(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,a,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let a=[],n=e/3;for(let r=0;r<e;r++)a.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let o=a[r],l=r+1<e?a[r+1]:0,u=o+l;i.push((r*o+(r+1)*l)/u),s.push(u)}return new Ma({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ma({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};nu.BlurDirectionX=new ze(1,0);nu.BlurDirectionY=new ze(0,1);function G1(t=4){let a=document.createElement("canvas");a.width=512,a.height=512;let n=a.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;let s=i.getContext("2d"),r=n.createLinearGradient(0,0,512,512);r.addColorStop(0,"#cfd8d6"),r.addColorStop(.5,"#b8c3c1"),r.addColorStop(1,"#c7d1cf"),n.fillStyle=r,n.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);for(let c=0;c<1800;c++){let p=c*73%512,f=c*137%512,h=c%5*.012;n.fillStyle=c%2===0?`rgba(255,255,255,${h})`:`rgba(0,0,0,${h})`,n.fillRect(p,f,14,2)}let o=512/2;n.strokeStyle="rgba(28, 38, 38, 0.65)",n.lineWidth=5,s.strokeStyle="#262626",s.lineWidth=6;for(let c=0;c<2;c++)for(let p=0;p<2;p++){let f=c*o,h=p*o;n.strokeRect(f+3,h+3,o-6,o-6),s.strokeRect(f+3,h+3,o-6,o-6),n.strokeStyle="rgba(255, 255, 255, 0.2)",n.lineWidth=2,n.strokeRect(f+8,h+8,o-16,o-16),s.strokeStyle="#b8b8b8",s.lineWidth=2,s.strokeRect(f+9,h+9,o-18,o-18),n.fillStyle="rgba(35, 48, 48, 0.2)",s.fillStyle="#585858";for(let g=36;g<o-36;g+=22)n.fillRect(f+34,h+g,o-68,3),s.fillRect(f+34,h+g,o-68,3);for(let g of[20,o-20])for(let S of[20,o-20])n.beginPath(),n.arc(f+g,h+S,4,0,Math.PI*2),n.fillStyle="rgba(30, 42, 42, 0.55)",n.fill(),s.beginPath(),s.arc(f+g,h+S,4,0,Math.PI*2),s.fillStyle="#d0d0d0",s.fill();n.strokeStyle="rgba(28, 38, 38, 0.65)",n.lineWidth=5,s.strokeStyle="#262626",s.lineWidth=6}let l=new ci(a);l.colorSpace=fa,l.wrapS=ln,l.wrapT=ln,l.repeat.set(14,14),l.anisotropy=t;let u=new ci(i);return u.wrapS=ln,u.wrapT=ln,u.repeat.set(14,14),u.anisotropy=t,{map:l,bumpMap:u}}function V1(t=4){let a=document.createElement("canvas");a.width=512,a.height=512;let n=a.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;let s=i.getContext("2d");n.fillStyle="#c4cecc",n.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);for(let l=0;l<512;l+=128)n.fillStyle="rgba(20, 30, 30, 0.55)",n.fillRect(0,l,512,6),n.fillStyle="rgba(255, 255, 255, 0.18)",n.fillRect(0,l+6,512,3),s.fillStyle="#252525",s.fillRect(0,l,512,6),s.fillStyle="#bababa",s.fillRect(0,l+6,512,3);for(let l=0;l<512;l+=256)n.fillStyle="rgba(20, 30, 30, 0.45)",n.fillRect(l,0,5,512),s.fillStyle="#303030",s.fillRect(l,0,5,512);n.save(),n.beginPath(),n.rect(0,458,512,32),n.clip(),n.fillStyle="rgba(30, 36, 36, 0.45)",n.fillRect(0,458,512,32),n.fillStyle="rgba(235, 195, 110, 0.42)";for(let l=-512;l<512*2;l+=36)n.beginPath(),n.moveTo(l,458),n.lineTo(l+18,458),n.lineTo(l-6,490),n.lineTo(l-24,490),n.closePath(),n.fill();n.restore();let r=new ci(a);r.colorSpace=fa,r.wrapS=ln,r.wrapT=ln,r.repeat.set(8,2),r.anisotropy=t;let o=new ci(i);return o.wrapS=ln,o.wrapT=ln,o.repeat.set(8,2),o.anisotropy=t,{map:r,bumpMap:o}}function q1(t=4){let a=document.createElement("canvas");a.width=256,a.height=256;let n=a.getContext("2d");n.fillStyle="#c8d2d0",n.fillRect(0,0,256,256),n.fillStyle="rgba(20, 30, 32, 0.14)";for(let s=0;s<256;s+=8)for(let r=s%16===0?0:4;r<256;r+=8)n.fillRect(r,s,4,4);n.strokeStyle="rgba(15, 22, 24, 0.65)",n.lineWidth=8,n.strokeRect(4,4,248,248),n.strokeStyle="rgba(255, 255, 255, 0.22)",n.lineWidth=2,n.strokeRect(12,12,232,232);let i=new ci(a);return i.colorSpace=fa,i.wrapS=ln,i.wrapT=ln,i.anisotropy=t,i}function W1(t,e,a){return new Ma({side:wa,depthWrite:!1,uniforms:{uTop:{value:new Ve(t)},uHorizon:{value:new Ve(e)},uAccent:{value:new Ve(a)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vWorldPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uAccent;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.25 + 0.12, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.68));

        // Subtle horizon atmospheric rim glow
        float rim = exp(-abs(dir.y) * 9.0);
        col += uAccent * rim * 0.14;

        // Crisp upper-sky starlight speckles
        if (dir.y > 0.15) {
          vec2 uv = floor(dir.xz / (dir.y + 0.35) * 190.0);
          float s = hash(uv);
          if (s > 0.9965) {
            col += vec3(0.75) * smoothstep(0.15, 0.55, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function H3(t,e,a,n){let i=t.getContext("2d");if(!i)return;let s=t.width,r=t.height;i.clearRect(0,0,s,r),i.fillStyle="rgba(8, 15, 18, 0.85)",i.strokeStyle=n,i.lineWidth=2.5,i.fillRect(6,8,s-12,r-16),i.strokeRect(6,8,s-12,r-16),i.font="bold 18px Barlow, Arial, sans-serif",i.fillStyle="#edf8f4",i.textAlign="left",i.fillText(e,16,28),i.textAlign="right",i.fillStyle=n,i.fillText(`${Math.max(1,Math.round(a*100))}%`,s-16,28);let o=16,l=36,u=s-32,c=10;i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(o,l,u,c),i.fillStyle=a>.45?n:"#ff5252",i.fillRect(o,l,Math.max(3,Math.round(u*Math.max(0,Math.min(1,a)))),c)}function X1(t){let e=new pm({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),e.setSize(t.clientWidth,t.clientHeight),e.shadowMap.enabled=!0,e.shadowMap.type=bp,e.outputColorSpace=fa,e.toneMapping=oo,e.toneMappingExposure=1.12,t.appendChild(e.domElement);let a=new to,n=Mr.cyber,i=new Ac(n.fogColor,n.fogDensity);a.fog=i;let s=new Ql(e),r=new Lm,o=s.fromScene(r,.04);a.environment=o.texture,a.environmentIntensity=.68,r.dispose(),s.dispose();let l=new $a(74,t.clientWidth/t.clientHeight,.08,150);l.position.set(0,1.7,22),l.rotation.order="YXZ",a.add(l);let u=new Em(e),c=new wm(a,l),p=new nu(new ze(t.clientWidth,t.clientHeight),.38,.34,.84),f=new Im;u.addPass(c),u.addPass(p),u.addPass(f),u.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),u.setSize(t.clientWidth,t.clientHeight);let h="ultra",g=new zc(118,32,20),S=W1(n.skyTop,n.skyHorizon,n.accentColor),x=new Et(g,S);a.add(x);let d=new Vc(n.hemiSky,n.hemiGround,1.85);a.add(d);let m=new Xc(n.sunColor,n.sunIntensity);m.position.set(-18,38,16),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),m.shadow.camera.left=-35,m.shadow.camera.right=35,m.shadow.camera.top=35,m.shadow.camera.bottom=-35,m.shadow.camera.near=4,m.shadow.camera.far=95,m.shadow.normalBias=.035,a.add(m);let _=new pr(n.accentColor,2.2,22);_.position.set(0,2.2,0),a.add(_);let y=[S],T=[g],E=[o.texture],v=Math.min(8,e.capabilities.getMaxAnisotropy()),C=G1(v),U=V1(v),D=q1(v);E.push(C.map,C.bumpMap,U.map,U.bumpMap,D);let B=(b,R={})=>{let w=new cr({color:b,roughness:.72,...R});return y.push(w),w},G=B(n.floorBase,{map:C.map,bumpMap:C.bumpMap,bumpScale:.035,metalness:.38,roughness:.58}),K=B(n.wallBase,{map:U.map,bumpMap:U.bumpMap,bumpScale:.04,metalness:.32,roughness:.65}),N=B(n.coverBase,{map:D,metalness:.42,roughness:.52}),V=B("#182224",{metalness:.62,roughness:.38}),j=B("#8da39b",{metalness:.68,roughness:.32}),X=B(n.accentColor,{emissive:n.accentColor,emissiveIntensity:2.4,roughness:.2}),oe=B(n.secondaryAccent,{emissive:n.secondaryAccent,emissiveIntensity:1.6,roughness:.25}),Y=B("#151e20",{metalness:.78,roughness:.28}),ae=B("#5c706b",{metalness:.75,roughness:.26}),le=B("#b4c6c2",{metalness:.92,roughness:.16}),Pe=B("#1d2a2d",{metalness:.25,roughness:.68}),Xe=B("#36494c",{metalness:.58,roughness:.35}),te=B("#f5c869",{metalness:.88,roughness:.2,emissive:"#593b08",emissiveIntensity:.25}),Me=B("#7effbf",{emissive:"#1ee682",emissiveIntensity:2.1}),Ee=B("#7ce2ff",{emissive:"#22a8ff",emissiveIntensity:2.1}),He=[];function be(b,R,w,A,J,ne=a,se=!1){T.push(b);let de=new Et(b,R);return de.position.set(w,A,J),de.castShadow=!0,de.receiveShadow=!0,ne.add(de),se&&He.push(de),de}function Le(b,R,w,A,J,ne,se,de=a,_e=!1){return be(new Hn(b,R,w),A,J,ne,se,de,_e)}function ke(b,R,w,A,J,ne,se,de,_e=a,Ge=!1){return be(new Cm(b,R,w,3,A),J,ne,se,de,_e,Ge)}function Ne(b,R,w,A,J,ne,se,de,_e=a){return be(new Gl(b,R,w,A),J,ne,se,de,_e)}Le(58,.4,58,G,0,-.22,0,a,!0);for(let b of[-12,0,12])Le(.05,.015,54,X,b,-.012,0),Le(54,.015,.05,X,0,-.011,b);for(let b of[-28,28]){Le(1.1,9.5,58,K,b,4.75,0,a,!0),Le(.14,.14,55,X,b*.978,3.3,0),Le(.1,.08,55,oe,b*.978,7.6,0);for(let R=-24;R<=24;R+=8){ke(1.7,10.6,1.5,.12,V,b*.97,5.3,R,a,!0);let w=b>0?-1:1,A=Le(2.4,.28,.42,V,b+w*1.3,9.5,R);A.rotation.z=w*-.18,Le(.55,.12,.34,X,b+w*2.2,9.22,R)}}for(let b of[-28,28]){Le(58,9.5,1.1,K,0,4.75,b,a,!0),Le(55,.14,.14,X,0,3.3,b*.978),Le(55,.08,.1,oe,0,7.6,b*.978);for(let R=-24;R<=24;R+=8)ke(1.5,10.6,1.7,.12,V,R,5.3,b*.97,a,!0)}for(let b=0;b<22;b++){let R=b/22*Math.PI*2,w=40+b%4*5.5,A=14+b%5*5.5,J=Math.sin(R)*w,ne=Math.cos(R)*w;Le(5.5+b%3,A,5.5,b%2?V:K,J,A/2-1,ne),Le(.24,A*.55,.24,b%3===0?oe:X,J*.93,A*.62,ne*.93)}for(let b of Ud){ke(b.w,b.h,b.d,.1,N,b.x,b.h/2,b.z,a,!0),ke(b.w+.18,.16,b.d+.18,.05,j,b.x,b.h+.04,b.z),Le(b.w+.14,.14,b.d+.14,V,b.x,.07,b.z);for(let R of[-1,1]){Le(b.w*.58,.09,.05,oe,b.x,b.h*.68,b.z+R*(b.d/2+.03));for(let w of[-1,1])Le(.14,b.h*.84,.1,j,b.x+w*(b.w/2-.24),b.h/2,b.z+R*(b.d/2+.03))}}let xt=new io(4.55,4.72,64),rt=new zn({color:n.accentColor,side:_n,transparent:!0,opacity:.78});T.push(xt),y.push(rt);let Qe=new Et(xt,rt);Qe.rotation.x=-Math.PI/2,Qe.position.y=.01,a.add(Qe);let Bt=new io(2.9,3.08,48);T.push(Bt);let Ot=new Et(Bt,rt);Ot.rotation.x=-Math.PI/2,Ot.position.y=.015,a.add(Ot),Ne(1.15,1.35,.08,32,V,0,.02,0),Ne(.68,.68,.09,24,X,0,.025,0);for(let b=0;b<8;b++){let R=b*Math.PI/4,w=Le(.14,.02,.9,oe,Math.sin(R)*4,.01,Math.cos(R)*4);w.rotation.y=R}let ea=140,ot=new Float32Array(ea*3);for(let b=0;b<ea;b++)ot[b*3]=(Math.random()-.5)*52,ot[b*3+1]=.4+Math.random()*7.5,ot[b*3+2]=(Math.random()-.5)*52;let za=new Ia;za.setAttribute("position",new yn(ot,3));let Pt=new Hl({color:n.accentColor,size:.09,transparent:!0,opacity:.55,depthWrite:!1});T.push(za),y.push(Pt);let ba=new Uc(za,Pt);a.add(ba);let Nt=new Fa;Nt.position.set(.38,-.39,-.78),Nt.rotation.set(-.02,-.06,-.02),l.add(Nt);let oa=new Fa;ke(.13,.13,.56,.035,Pe,.06,-.24,.42,oa).rotation.set(.26,-.08,0),ke(.14,.14,.16,.03,Xe,.02,-.17,.14,oa),ke(.12,.12,.58,.035,Pe,-.18,-.2,-.12,oa).rotation.set(.18,.34,.12),ke(.135,.13,.16,.03,Xe,-.05,-.12,-.36,oa),Nt.add(oa);let ct=B("#69f7c6",{emissive:"#69f7c6",emissiveIntensity:2.6,roughness:.2}),Mt=[],Se=new zn({color:"#79ffd6",transparent:!0,opacity:.22,depthWrite:!1}),ye=new zn({color:"#ffea75"});y.push(Se,ye);let ee=new Fa;ke(.19,.2,.78,.035,Y,0,0,0,ee),ke(.16,.09,.58,.02,ae,0,.13,-.06,ee);let Ie=Ne(.034,.038,.56,14,le,0,.03,-.62,ee);Ie.rotation.x=Math.PI/2,ke(.14,.14,.34,.025,Y,0,.02,-.5,ee);let I=Ne(.048,.045,.12,12,ae,0,.03,-.9,ee);I.rotation.x=Math.PI/2;let M=ke(.09,.3,.14,.02,ae,0,-.22,-.08,ee);M.rotation.x=.24,ke(.095,.26,.12,.02,Y,0,-.2,.2,ee).rotation.x=-.28,ke(.11,.11,.16,.015,Y,0,.22,.05,ee),Le(.082,.075,.008,Se,0,.225,.05,ee),Le(.012,.012,.01,ye,0,.225,.048,ee),Mt.push(Le(.02,.038,.24,ct,-.1,.05,.04,ee)),Nt.add(ee);let O=new Fa;O.visible=!1,ke(.23,.22,.72,.04,Y,0,-.01,.04,O),ke(.2,.1,.62,.025,ae,0,.1,-.32,O);for(let b of[-.048,.048]){let R=Ne(.038,.04,.74,14,le,b,.05,-.48,O);R.rotation.x=Math.PI/2}let re=Ne(.036,.036,.64,12,Y,0,-.03,-.42,O);re.rotation.x=Math.PI/2,ke(.22,.13,.3,.03,j,0,-.04,-.38,O);for(let b=0;b<4;b++){let R=Ne(.016,.016,.07,8,oe,-.125,.02,-.06+b*.06,O);R.rotation.z=.15}Mt.push(Le(.02,.04,.22,ct,-.12,.08,.06,O)),Nt.add(O);let W=new Fa;W.visible=!1,ke(.18,.19,.86,.03,Y,0,-.01,.02,W);let k=Ne(.03,.036,.9,14,le,0,.03,-.68,W);k.rotation.x=Math.PI/2,ke(.14,.13,.56,.02,ae,0,.03,-.52,W),Le(.15,.035,.48,X,0,.03,-.52,W);let he=Ne(.052,.046,.44,16,Y,0,.22,-.02,W);he.rotation.x=Math.PI/2;let Q=Ne(.058,.058,.06,16,ae,0,.22,-.24,W);Q.rotation.x=Math.PI/2;let $=Ne(.045,.045,.01,16,Se,0,.22,.2,W);$.rotation.x=Math.PI/2,Le(.01,.01,.012,ye,0,.22,.202,W),Mt.push(Le(.02,.038,.24,ct,-.095,.05,.05,W)),Nt.add(W);let ue=new pr("#ffd584",0,11);ue.position.set(0,.05,-1.04),Nt.add(ue);let P=new zn({color:"#ffe89e",transparent:!0,opacity:0,side:_n,depthWrite:!1});y.push(P);let Z=new Fa;Z.position.set(0,.04,-1);let q=Le(.32,.07,.01,P,0,0,0,Z),pe=Le(.07,.32,.01,P,0,0,0,Z),fe=Le(.06,.06,.28,P,0,0,-.1,Z);q.castShadow=!1,pe.castShadow=!1,fe.castShadow=!1,Nt.add(Z);let me=0;function Ue(b){P.color.set(b),P.opacity=.92,ue.color.set(b),ue.intensity=9,Z.rotation.z=Math.random()*Math.PI;let R=.85+Math.random()*.45;Z.scale.setScalar(R),me=.055}function Ke(b){ee.visible=b==="rifle",O.visible=b==="shotgun",W.visible=b==="dmr"}function ce(b,R){let w=Math.max(.04,Math.min(1,b/Math.max(1,R))),A=w>.4?"#69f7c6":w>.2?"#ffbe55":"#ff5353";ct.color.set(A),ct.emissive.set(A);for(let J of Mt)J.scale.z=w}let Be=[],Te=[];function ge(b,R,w){return b.userData.botIndex=R,b.userData.hitbox=w,Te.push(b),b}function st(b,R,w,A="striker"){let J=xo[A],ne=new Fa;ne.position.set(b,0,R),a.add(ne);let se=B(J.armorColor,{metalness:.58,roughness:.36}),de=B(J.secondaryColor,{metalness:.65,roughness:.42}),_e=B(J.glowColor,{emissive:J.glowColor,emissiveIntensity:2.5,roughness:.2}),Ge=ge(ke(.78,.84,.44,.08,se,0,1.38,0,ne),w,"body"),nt=ge(ke(.58,.22,.36,.05,de,0,.88,0,ne),w,"body"),Re=ge(ke(.62,.46,.12,.04,de,0,1.48,.2,ne),w,"body"),tt=ge(Ne(.11,.11,.06,16,_e,0,1.48,.25,ne),w,"body");tt.rotation.x=Math.PI/2,ge(Ne(.12,.15,.18,12,de,0,1.86,0,ne),w,"head");let Gt=ge(ke(.52,.46,.44,.09,de,0,2.1,0,ne),w,"head"),bt=ge(ke(.44,.13,.08,.03,_e,0,2.11,.2,ne),w,"head"),St=ge(ke(.68,.14,.3,.03,_e,0,2.4,-.02,ne),w,"head"),na=ke(.28,.34,.38,.04,se,-.52,1.92,-.08,ne),we=ke(.28,.34,.38,.04,se,.52,1.92,-.08,ne),La=[St,na,we],lt=Le(.06,.46,.38,_e,-.34,1.66,-.28,ne);lt.rotation.x=-.38;let ve=Le(.06,.46,.38,_e,.34,1.66,-.28,ne);ve.rotation.x=-.38;let Ce=[lt,ve],Ft=[],yt=[Ge,na,we],la=[nt,Re,Gt];for(let ia of[-1,1]){let Es=ge(ke(.3,.28,.34,.06,se,ia*.56,1.68,0,ne),w,"limb");yt.push(Es);let ma=new Fa;ma.position.set(ia*.56,1.56,0),ne.add(ma);let Zn=ge(ke(.2,.68,.22,.05,de,0,-.32,0,ma),w,"limb");if(la.push(Zn),ia===1){let yo=ke(.14,.15,.44,.03,Y,0,-.58,.18,ma),wr=Le(.07,.07,.06,_e,0,-.58,.41,ma)}Ft.push(ma);let Kn=new Fa;Kn.position.set(ia*.23,.84,0),ne.add(Kn);let Ir=ge(ke(.24,.72,.28,.05,de,0,-.36,0,Kn),w,"limb"),mi=ge(ke(.26,.2,.12,.04,se,0,-.36,.14,Kn),w,"limb"),zt=ge(ke(.28,.18,.4,.04,se,0,-.74,.05,Kn),w,"limb");la.push(Ir),yt.push(mi,zt),Ft.push(Kn)}let je=document.createElement("canvas");je.width=240,je.height=58;let kt=new ci(je);kt.colorSpace=fa,E.push(kt);let ua=new ao({map:kt,transparent:!0,depthTest:!1});y.push(ua);let dt=new kl(ua);dt.position.set(0,2.72,0),dt.scale.set(1.55,.38,1),dt.visible=!1,ne.add(dt);let vt={index:w,kind:A,group:ne,body:Ge,armorMeshes:yt,secondaryMeshes:la,glowMeshes:[tt,bt,St,lt,ve],heavyAttachments:La,rusherFins:Ce,limbs:Ft,hpSprite:dt,hpCanvas:je,lastHpRatio:1,health:J.maxHealth,maxHealth:J.maxHealth,speed:J.speed,phase:Math.random()*7,cooldown:1+Math.random()*2.4,dead:!1,hitFlash:0,deathAt:0};return tn(vt,A),Be.push(vt),vt}function Kt(b){if(b.dead||b.health>=b.maxHealth||b.health<=0){b.hpSprite.visible=!1,b.lastHpRatio=1;return}b.hpSprite.visible=!0;let R=Math.max(0,b.health/b.maxHealth);if(Math.abs(R-b.lastHpRatio)>.008){b.lastHpRatio=R;let w=xo[b.kind];H3(b.hpCanvas,w.label,R,w.glowColor);let A=b.hpSprite.material.map;A&&(A.needsUpdate=!0)}}function tn(b,R){let w=xo[R];b.kind=R,b.maxHealth=w.maxHealth,b.speed=w.speed*(.93+b.index%3*.07),b.group.scale.setScalar(w.scale);for(let A of b.heavyAttachments)A.visible=R==="heavy";for(let A of b.rusherFins)A.visible=R==="rusher";for(let A of b.armorMeshes)A.material.color.set(w.armorColor);for(let A of b.secondaryMeshes)A.material.color.set(w.secondaryColor);for(let A of b.glowMeshes){let J=A.material;J.color.set(w.glowColor),J.emissive.set(w.glowColor)}b.hpSprite.visible=!1,b.lastHpRatio=1}for(let b=0;b<8;b++){let R=st(0,-20,b,"striker");b>=6&&(R.dead=!0,R.group.visible=!1)}let dn=[],fn=[],Wn=[],Xn=[],Pa=[],Za=new Hn(.075,.075,.075),pi=new Gl(.013,.013,.055,8),Tr=new io(.25,.42,32);T.push(Za,pi,Tr);function Ln(b,R,w,A=.14){let J=new Ia().setFromPoints([b,R]),ne=new zl({color:w,transparent:!0,opacity:.95,depthWrite:!1}),se=new Nc(J,ne);a.add(se),dn.push({line:se,life:A,maxLife:A})}function Jt(b,R,w=7){let A=h==="low"?Math.ceil(w*.4):w;if(!(fn.length>120))for(let J=0;J<A;J++){let ne=new zn({color:R,transparent:!0,opacity:1}),se=new Et(Za,ne);se.position.copy(b),a.add(se),fn.push({mesh:se,vx:(Math.random()-.5)*6,vy:1.4+Math.random()*4.8,vz:(Math.random()-.5)*6,life:.25+Math.random()*.16})}}function Ar(){if(h==="low"||Wn.length>24)return;let b=Nt.localToWorld(new H(.12,.06,-.05)),R=new H(1,.45,-.15).applyQuaternion(l.quaternion).normalize(),w=new Et(pi,te);w.position.copy(b),w.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),a.add(w);let A=2.2+Math.random()*1.1;Wn.push({mesh:w,vx:R.x*A,vy:R.y*A+1.2,vz:R.z*A,rx:10+Math.random()*12,rz:8+Math.random()*12,life:1.15})}function Cn(b,R,w){Jt(new H(b,1.35,R),w,16);let A=new zn({color:w,side:_n,transparent:!0,opacity:.9,depthWrite:!1}),J=new Et(Tr,A);J.rotation.x=-Math.PI/2,J.position.set(b,.04,R),a.add(J),Xn.push({mesh:J,life:.42,maxLife:.42,maxScale:4.8})}function Yn(b,R,w){if(Pa.length>18)return;let A=document.createElement("canvas");A.width=180,A.height=64;let J=A.getContext("2d");J.font=w?'900 38px "Barlow Condensed", Arial':'800 30px "Barlow Condensed", Arial',J.textAlign="center",J.strokeStyle="rgba(0, 0, 0, 0.85)",J.lineWidth=5;let ne=w?`\u26A1 ${R}`:`${R}`;J.strokeText(ne,90,44),J.fillStyle=w?"#ffe46b":"#ffffff",J.fillText(ne,90,44);let se=new ci(A);se.colorSpace=fa;let de=new ao({map:se,transparent:!0,depthTest:!1}),_e=new kl(de);_e.position.copy(b).add(new H((Math.random()-.5)*.25,.24,0));let Ge=w?1.05:.78;_e.scale.set(Ge*1.6,Ge*.58,1),a.add(_e),Pa.push({sprite:_e,texture:se,vy:1.55,life:.62,maxLife:.62})}function ta(b,R){me>0&&(me-=b,me<=0&&(P.opacity=0)),ue.intensity=Math.max(0,ue.intensity-b*70),Qe.rotation.z=R*.12,Ot.rotation.z=-R*.22,ba.rotation.y=R*.018;for(let w=dn.length-1;w>=0;w--){let A=dn[w];A.life-=b,A.line.material.opacity=Math.max(0,A.life/A.maxLife),A.life<=0&&(a.remove(A.line),A.line.geometry.dispose(),A.line.material.dispose(),dn.splice(w,1))}for(let w=fn.length-1;w>=0;w--){let A=fn[w];A.life-=b,A.vy-=15*b,A.mesh.position.x+=A.vx*b,A.mesh.position.y+=A.vy*b,A.mesh.position.z+=A.vz*b,A.mesh.position.y<.03&&(A.mesh.position.y=.03,A.vy*=-.35),A.mesh.material.opacity=Math.max(0,A.life*3.2),A.life<=0&&(a.remove(A.mesh),A.mesh.material.dispose(),fn.splice(w,1))}for(let w=Wn.length-1;w>=0;w--){let A=Wn[w];A.life-=b,A.vy-=16.5*b,A.mesh.position.x+=A.vx*b,A.mesh.position.y+=A.vy*b,A.mesh.position.z+=A.vz*b,A.mesh.rotation.x+=A.rx*b,A.mesh.rotation.z+=A.rz*b,A.mesh.position.y<.025&&(A.mesh.position.y=.025,A.vy=Math.abs(A.vy)*.38,A.vx*=.65,A.vz*=.65),A.life<=0&&(a.remove(A.mesh),Wn.splice(w,1))}for(let w=Xn.length-1;w>=0;w--){let A=Xn[w];A.life-=b;let J=1-Math.max(0,A.life/A.maxLife);A.mesh.scale.setScalar(1+J*A.maxScale),A.mesh.material.opacity=(1-J)*.85,A.life<=0&&(a.remove(A.mesh),A.mesh.material.dispose(),Xn.splice(w,1))}for(let w=Pa.length-1;w>=0;w--){let A=Pa[w];A.life-=b,A.sprite.position.y+=A.vy*b,A.vy*=.94,A.sprite.material.opacity=Math.max(0,A.life/A.maxLife),A.life<=0&&(a.remove(A.sprite),A.texture.dispose(),A.sprite.material.dispose(),Pa.splice(w,1))}}let Tn=new Map;function As(b,R){let w=new Set;for(let A of b){w.add(A.id);let J=Tn.get(A.id);if(!J){let ne=new Fa,se=A.kind==="medkit"?Me:Ee;Ne(.42,.46,.04,20,se,0,.03,0,ne),A.kind==="medkit"?(ke(.46,.28,.46,.05,V,0,.38,0,ne),Le(.32,.09,.1,Me,0,.54,0,ne),Le(.1,.09,.32,Me,0,.54,0,ne)):(ke(.44,.32,.34,.05,V,0,.4,0,ne),Le(.34,.1,.24,Ee,0,.56,0,ne)),a.add(ne),J={id:A.id,kind:A.kind,group:ne},Tn.set(A.id,J)}J.group.position.set(A.x,Math.sin(R*3.4+A.id)*.09,A.z),J.group.rotation.y=R*1.85+A.id}for(let[A,J]of Tn.entries())w.has(A)||(a.remove(J.group),Tn.delete(A))}function vo(b){let R=Mr[b];S.uniforms.uTop.value.set(R.skyTop),S.uniforms.uHorizon.value.set(R.skyHorizon),S.uniforms.uAccent.value.set(R.accentColor),i.color.set(R.fogColor),i.density=R.fogDensity,d.color.set(R.hemiSky),d.groundColor.set(R.hemiGround),m.color.set(R.sunColor),m.intensity=R.sunIntensity,_.color.set(R.accentColor),G.color.set(R.floorBase),K.color.set(R.wallBase),N.color.set(R.coverBase),X.color.set(R.accentColor),X.emissive.set(R.accentColor),oe.color.set(R.secondaryAccent),oe.emissive.set(R.secondaryAccent),rt.color.set(R.accentColor),Pt.color.set(R.accentColor)}function iu(b){h=b;let R=Math.min(window.devicePixelRatio,b==="low"?1:1.5);e.setPixelRatio(R),u.setPixelRatio(R),e.setSize(t.clientWidth,t.clientHeight),u.setSize(t.clientWidth,t.clientHeight);let w=b!=="low";e.shadowMap.enabled=w,m.castShadow=w;let A=b==="ultra"?2048:1024;m.shadow.mapSize.width!==A&&(m.shadow.mapSize.set(A,A),m.shadow.map?.dispose(),m.shadow.map=null),e.shadowMap.needsUpdate=!0,ba.visible=b!=="low"}function So(){h==="ultra"?u.render():e.render(a,l)}function Er(){let b=t.clientWidth,R=t.clientHeight;e.setSize(b,R),u.setSize(b,R),p.resolution.set(b,R),l.aspect=b/R,l.updateProjectionMatrix()}function L(){for(As([],0);dn.length;){let b=dn.pop();a.remove(b.line),b.line.geometry.dispose(),b.line.material.dispose()}for(;fn.length;){let b=fn.pop();a.remove(b.mesh),b.mesh.material.dispose()}for(;Wn.length;){let b=Wn.pop();a.remove(b.mesh)}for(;Xn.length;){let b=Xn.pop();a.remove(b.mesh),b.mesh.material.dispose()}for(;Pa.length;){let b=Pa.pop();a.remove(b.sprite),b.texture.dispose(),b.sprite.material.dispose()}u.dispose(),o.dispose();for(let b of E)b.dispose();for(let b of T)b.dispose();for(let b of y)b.dispose();e.dispose(),e.domElement.remove()}return{renderer:e,scene:a,camera:l,weaponRig:Nt,obstacleMeshes:He,bots:Be,botHitboxMeshes:Te,setActiveWeaponModel:Ke,updateWeaponAmmoBar:ce,triggerMuzzleFlash:Ue,configureBotKind:tn,updateBotHealthBar:Kt,spawnTracer:Ln,spawnImpact:Jt,spawnShellCasing:Ar,spawnDeathBurst:Cn,spawnDamagePopup:Yn,updateEffects:ta,syncPickups:As,applyTheme:vo,applyQuality:iu,renderFrame:So,resize:Er,dispose:L}}var z=Ca(Vn(),1),Y1=90,Kv=["cyber","solar","cryo"];function Jv(t="waves",e="rifle"){return{health:100,weapon:e,ammo:aa[e].magazine,ammos:{rifle:aa.rifle.magazine,shotgun:aa.shotgun.magazine,dmr:aa.dmr.magazine},kills:0,shots:0,hits:0,headshots:0,points:0,streak:0,maxStreak:0,time:0,timeLeft:Y1,reloading:!1,reloadProgress:0,medkits:3,wave:1,remaining:6,mode:t,crouching:!1,airborne:!1,ads:!1,fps:60}}function Qv(){let t=(0,Ze.useRef)(null),e=(0,Ze.useRef)(null),a=(0,Ze.useRef)({moveX:0,moveY:0}),n=(0,Ze.useRef)(null),i=(0,Ze.useRef)(null),[s,r]=(0,Ze.useState)(pa),o=(0,Ze.useRef)(pa),[l,u]=(0,Ze.useState)("ready"),[c,p]=(0,Ze.useState)(!1),[f,h]=(0,Ze.useState)(!1),[g,S]=(0,Ze.useState)("normal"),x=(0,Ze.useRef)("normal"),[d,m]=(0,Ze.useState)("waves"),_=(0,Ze.useRef)("waves"),[y,T]=(0,Ze.useState)("rifle"),E=(0,Ze.useRef)("rifle"),[v,C]=(0,Ze.useState)([]),[U,D]=(0,Ze.useState)(!1),[B,G]=(0,Ze.useState)(!1),[K,N]=(0,Ze.useState)(!1),[V,j]=(0,Ze.useState)(()=>Jv("waves","rifle")),[X,oe]=(0,Ze.useState)([]),[Y,ae]=(0,Ze.useState)(""),[le,Pe]=(0,Ze.useState)(""),[Xe,te]=(0,Ze.useState)(!1),[Me,Ee]=(0,Ze.useState)("none"),[He,be]=(0,Ze.useState)(!1),[Le,ke]=(0,Ze.useState)(null),[Ne,xt]=(0,Ze.useState)(!1),rt=(0,Ze.useRef)(null),Qe=(0,Ze.useRef)(null),Bt=(0,Ze.useRef)(null),Ot=(0,Ze.useRef)(1),ea=(0,Ze.useMemo)(()=>ym(v),[v]),ot=(0,Ze.useCallback)((ye,ee=2300)=>{ae(ye),Bt.current&&clearTimeout(Bt.current),Bt.current=setTimeout(()=>ae(""),ee)},[]),za=(0,Ze.useCallback)((ye,ee,Ie,I)=>{let M=Ot.current++;oe(O=>[{id:M,weaponCode:ye,botLabel:ee,headshot:Ie,points:I},...O].slice(0,4)),setTimeout(()=>{oe(O=>O.filter(re=>re.id!==M))},3600)},[]),Pt=(0,Ze.useCallback)(ye=>{let ee=O1(ye);o.current=ee,r(ee),i.current?.setConfig(ee.volume,ee.muted),n.current?.applyQuality(ee.quality),n.current?.applyTheme(ee.theme)},[]);(0,Ze.useEffect)(()=>{let ye=B1(),ee=Nd();o.current=ye,i.current?.setConfig(ye.volume,ye.muted),n.current?.applyQuality(ye.quality),n.current?.applyTheme(ye.theme),queueMicrotask(()=>{r(ye),C(ee)})},[]);let ba=(0,Ze.useCallback)(ye=>{let ee=Nd(),Ie=ee.reduce((O,re)=>Math.max(O,re.points??re.kills*100),0),M=[{name:o.current.agentName||"\u0110\u1EB6C V\u1EE4 01",kills:ye.kills,shots:ye.shots,hits:ye.hits,headshots:ye.headshots,points:ye.points,maxStreak:ye.maxStreak,wave:ye.wave,mode:ye.mode,time:Math.round(ye.time),difficulty:x.current,date:new Date().toISOString()},...ee].slice(0,60);h(ye.points>0&&ye.points>Ie),C(M);try{localStorage.setItem(Sm,JSON.stringify(M))}catch{}},[]),Nt=(0,Ze.useCallback)(ye=>{Ee(ye?"head":"body"),rt.current&&clearTimeout(rt.current),rt.current=setTimeout(()=>Ee("none"),ye?230:130)},[]),oa=(0,Ze.useCallback)(ye=>{be(!0),ke(ye),Qe.current&&clearTimeout(Qe.current),Qe.current=setTimeout(()=>{be(!1),ke(null)},340)},[]);(0,Ze.useEffect)(()=>{let ye=t.current;if(!ye)return;let ee;try{ee=X1(ye)}catch{queueMicrotask(()=>xt(!0));return}let Ie=new _m;Ie.setConfig(o.current.volume,o.current.muted),i.current=Ie,ee.applyQuality(o.current.quality),ee.applyTheme(o.current.theme);let{renderer:I,camera:M,weaponRig:O,bots:re}=ee,W="ready",k=Jv(_.current,E.current),he=0,Q=0,$=1.7,ue=0,P=0,Z=!1,q=!1,pe=!1,fe=!0,me=0,Ue=-10,Ke=0,ce=0,Be=-10,Te=0,ge=0,st=0,Kt=0,tn=0,dn=0,fn=60,Wn=0,Xn=!1,Pa=[],Za=0,pi=6,Tr=1,Ln=[],Jt=new Set,Ar=new Kc,Cn=new Zc,Yn=new H;function ta(){let ve=k.reloading&&ce>Ke?Math.max(0,Math.min(1,(Te-Ke)/(ce-Ke))):0;j({...k,ammos:{...k.ammos},reloadProgress:ve,crouching:Z,airborne:ue>.06,ads:q,fps:fn})}function Tn(ve){if(W==="ready"){ee.setActiveWeaponModel(ve),ee.updateWeaponAmmoBar(aa[ve].magazine,aa[ve].magazine);return}W!=="playing"||k.weapon===ve||(k.weapon=ve,k.ammo=k.ammos[ve],k.reloading=!1,ce=0,ee.setActiveWeaponModel(ve),ee.updateWeaponAmmoBar(k.ammo,aa[ve].magazine),Ie.playWeaponSwitch(),ta())}function As(){W!=="playing"||k.medkits<=0||k.health>=100||(k.health=Math.min(100,k.health+35),k.medkits--,Ie.playHeal(),ot("\u271A H\u1ED2I PH\u1EE4C +35 GI\xC1P SINH H\u1ECCC",1400),ta())}function vo(){W==="playing"&&ue<=.01&&(Z=!1,P=7.4,Ie.playJump())}function iu(ve){if(Ln=[],Za=0,ve==="waves"){let Ce=Gv(1,1),Ft=Ce.slice(0,6);Pa=Ce.slice(6),pi=Ft.length,k.wave=1,k.remaining=Ce.length,re.forEach((yt,la)=>{if(la<Ft.length){let je=Mm[la%Mm.length];ee.configureBotKind(yt,Ft[la]),yt.group.position.set(je[0],0,je[1]),yt.health=yt.maxHealth,yt.dead=!1,yt.group.visible=!0,yt.group.rotation.z=0,yt.hitFlash=0,yt.cooldown=1+Math.random()*2.2}else yt.dead=!0,yt.group.visible=!1})}else Pa=[],pi=6,k.wave=1,k.remaining=6,re.forEach((Ce,Ft)=>{if(Ft<6){let yt=Mm[Ft],la=ve==="timeattack"&&Ft===5?"rusher":"striker";ee.configureBotKind(Ce,la),Ce.group.position.set(yt[0],0,yt[1]),Ce.health=Ce.maxHealth,Ce.dead=!1,Ce.group.visible=!0,Ce.group.rotation.z=0,Ce.hitFlash=0,Ce.cooldown=.9+Math.random()*2.2}else Ce.dead=!0,Ce.group.visible=!1})}function So(){ee.syncPickups([],0),oe([]),p(!1),h(!1);let ve=_.current,Ce=E.current;k=Jv(ve,Ce),Te=0,Ke=0,ce=0,Ue=-10,Be=-10,me=0,ue=0,P=0,$=1.7,Z=!1,q=!1,O.visible=!0,M.position.set(0,1.7,22),he=0,Q=0,M.rotation.set(0,0,0),ee.setActiveWeaponModel(Ce),ee.updateWeaponAmmoBar(k.ammo,aa[Ce].magazine),iu(ve),ta()}function Er(ve){W="gameover",p(ve),u("gameover"),ba(k),pe=!1,q=!1,document.pointerLockElement&&document.exitPointerLock(),ve&&Ie.playWaveClear(),ta()}function L(){O.visible=!0,W="playing",u("playing"),Pe(""),Ar.getDelta()}function b(){if(o.current.touchControls){L();return}if(document.pointerLockElement!==I.domElement){let ve=I.domElement.requestPointerLock();ve&&typeof ve.catch=="function"&&ve.catch(()=>{Pe("Kh\xF4ng th\u1EC3 kh\xF3a chu\u1ED9t t\u1EF1 \u0111\u1ED9ng. Nh\u1EA5n l\u1EA1i n\xFAt Xu\u1EA5t k\xEDch ho\u1EB7c b\u1EADt C\u1EA3m \u1EE9ng trong C\xE0i \u0111\u1EB7t.")})}}function R(){(W==="gameover"||W==="ready")&&(So(),_.current==="waves"?ot("\u0110\u1EE2T 01 \u2014 QU\xC9T S\u1EA0CH M\u1EE4C TI\xCAU SECTOR 07"):_.current==="timeattack"&&ot("90 GI\xC2Y B\u1EAET \u0110\u1EA6U \u2014 GI\u1EEE CHU\u1ED6I COMBO \u0110\u1EC2 NH\xC2N \u0110I\u1EC2M!")),b()}function w(){document.pointerLockElement&&document.exitPointerLock(),pe=!1,q=!1,Jt.clear(),So(),W="ready",u("ready")}function A(){W==="playing"&&(document.pointerLockElement===I.domElement?document.exitPointerLock():(W="paused",u("paused"),pe=!1,q=!1,Jt.clear(),a.current.moveX=0,a.current.moveY=0))}function J(){let ve=aa[k.weapon];W!=="playing"||k.reloading||k.ammo>=ve.magazine||(k.reloading=!0,Ke=Te,ce=Te+ve.reloadSec,Ie.playReloadStart(),ta())}function ne(ve){let Ce=aa[k.weapon];if(W!=="playing"||k.reloading||ve-Ue<Ce.cooldownSec||!Ce.auto&&!fe)return;if(k.ammo<=0){J();return}fe=!1,Ue=ve,k.ammo--,k.ammos[k.weapon]=k.ammo,k.shots++,st=Math.min(1.45,st+(Ce.id==="shotgun"?1.25:Ce.id==="dmr"?1.05:.82)),ee.triggerMuzzleFlash(Ce.tracerColor),ee.spawnShellCasing(),ee.updateWeaponAmmoBar(k.ammo,Ce.magazine),Ie.playShot(Ce.id);let la=M1(he,Q,Ce,q,me++),je=O.localToWorld(new H(0,.04,-1));Q=fi.clamp(Q+Ce.recoilKick*(q?.62:1),-1.32,1.32),M.rotation.set(Q,he,0);let kt=!1,ua=!1,dt=new Map;for(let vt of la){let ia=new H(vt[0],vt[1],vt[2]);Cn.set(M.position,ia),Cn.far=Ce.maxRange;let ma=Cn.intersectObjects(ee.botHitboxMeshes,!1).find(mi=>{let zt=re[mi.object.userData.botIndex];return zt&&!zt.dead&&zt.group.visible}),Zn=Cn.intersectObjects(ee.obstacleMeshes,!1)[0],Kn=!!(ma&&Zn&&Zn.distance<ma.distance-.05),Ir=ma&&!Kn?ma.point:Zn?.point??Cn.ray.at(Ce.maxRange,new H);if(ee.spawnTracer(je,Ir,Ce.tracerColor),ma&&!Kn){let mi=ma.object.userData.botIndex,zt=re[mi],yo=ma.object.userData.hitbox||"body",wr=_1(Ce.damage,yo),qi=yo==="head";ee.spawnImpact(ma.point,qi?"#ffe46b":"#ff8a59",qi?10:5);let Is=dt.get(mi);Is?(Is.dmg+=wr,Is.hs=Is.hs||qi):dt.set(mi,{dmg:wr,hs:qi,point:ma.point.clone()});let Fe=zt.dead;if(zt.health-=wr,zt.hitFlash=.18,kt=!0,qi&&(ua=!0),!Fe&&zt.health<=0){zt.dead=!0,zt.deathAt=Te,k.kills++,Te-Be<=4.5?k.streak++:k.streak=1,Be=Te,k.streak>k.maxStreak&&(k.maxStreak=k.streak);let Lt=xo[zt.kind],An=Hv[x.current].scoreMult,Ka=qi?1.5:1,ga=1+Math.min(1.5,(k.streak-1)*.25),an=Math.round(Lt.scoreValue*Ka*ga*An);k.points+=an,za(Ce.code,Lt.label,qi,an),ee.spawnDeathBurst(zt.group.position.x,zt.group.position.z,Lt.glowColor),k.streak===3?ot("\u{1F525} CHU\u1ED6I LI\xCAN HO\xC0N \xD73!",1500):k.streak>=5&&ot(`\u26A1 H\u1EE6Y DI\u1EC6T \xD7${k.streak}!`,1600),Ln.length<6&&Math.random()<Lt.dropChance&&Ln.push({id:Tr++,kind:Math.random()<.52?"medkit":"ammo",x:zt.group.position.x,z:zt.group.position.z}),k.mode==="waves"?(k.remaining=Math.max(0,k.remaining-1),zt.cooldown=Pa.length>0?Te+1.3:Number.POSITIVE_INFINITY):k.mode==="timeattack"?zt.cooldown=Te+1.15:zt.cooldown=Te+2.8}ee.updateBotHealthBar(zt)}else Zn&&ee.spawnImpact(Zn.point,Ce.tracerColor,4)}if(o.current.showDamageNumbers)for(let vt of dt.values())ee.spawnDamagePopup(vt.point,vt.dmg,vt.hs);kt&&(k.hits++,ua&&k.headshots++,Nt(ua),Ie.playHit(ua)),k.ammo<=0&&J(),ta()}function se(ve,Ce){if(W!=="playing")return;let Ft=.0022*o.current.sensitivity*(q?.6:1);he-=ve*Ft,Q=fi.clamp(Q-Ce*Ft,-1.32,1.32),M.rotation.set(Q,he,0)}function de(){document.pointerLockElement===I.domElement?L():W==="playing"&&!o.current.touchControls&&(W="paused",u("paused"),pe=!1,q=!1,Jt.clear())}function _e(ve){document.pointerLockElement===I.domElement&&se(ve.movementX,ve.movementY)}function Ge(ve){W==="playing"&&(ve.button===0?(pe=!0,fe=!0,ne(Te)):ve.button===2&&(q=!0,ta()))}function nt(ve){ve.button===0?(pe=!1,fe=!0):ve.button===2&&(q=!1,ta())}function Re(ve){if(W!=="playing")return;let Ft=(_r.indexOf(k.weapon)+(ve.deltaY>0?1:-1)+_r.length)%_r.length;Tn(_r[Ft])}function tt(ve){ve.preventDefault()}function Gt(ve){W==="playing"&&(["KeyW","KeyA","KeyS","KeyD","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(ve.code)&&ve.preventDefault(),Jt.add(ve.code),!ve.repeat&&(ve.code==="KeyR"?J():ve.code==="KeyQ"?As():ve.code==="Space"?vo():ve.code==="KeyC"?(Z=!Z,ta()):ve.code==="ControlLeft"||ve.code==="ControlRight"?(Z=!0,ta()):ve.code==="Digit1"?Tn("rifle"):ve.code==="Digit2"?Tn("shotgun"):ve.code==="Digit3"?Tn("dmr"):ve.code==="Escape"&&o.current.touchControls&&A()))}function bt(ve){Jt.delete(ve.code),(ve.code==="ControlLeft"||ve.code==="ControlRight")&&(Z=!1,ta())}function St(){Jt.clear(),pe=!1,q=!1}function na(){ee.resize()}function we(){te(!!document.fullscreenElement),ee.resize()}function La(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Pe("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 ch\u1EBF \u0111\u1ED9 to\xE0n m\xE0n h\xECnh."))}document.addEventListener("pointerlockchange",de),document.addEventListener("mousemove",_e),document.addEventListener("mousedown",Ge),document.addEventListener("mouseup",nt),window.addEventListener("wheel",Re,{passive:!0}),I.domElement.addEventListener("contextmenu",tt),window.addEventListener("keydown",Gt),window.addEventListener("keyup",bt),window.addEventListener("blur",St),window.addEventListener("resize",na),document.addEventListener("fullscreenchange",we),n.current={start:R,pause:A,returnToLobby:w,reload:J,heal:As,jump:vo,toggleCrouch:()=>{Z=!Z,ta()},toggleAds:()=>{q=!q,ta()},setFire:ve=>{pe=ve,fe=!0,ve&&ne(Te)},look:se,selectWeapon:Tn,fullscreen:La,applyQuality:ve=>ee.applyQuality(ve),applyTheme:ve=>ee.applyTheme(ve)};function lt(){if(Xn)return;Wn=requestAnimationFrame(lt);let ve=Ar.getDelta(),Ce=Math.min(ve,.05);tn++,dn+=ve,dn>=.5&&(fn=Math.min(240,Math.max(1,Math.round(tn/dn))),tn=0,dn=0);let Ft=performance.now()*.001;if(ee.updateEffects(Ce,W==="playing"?Te:Ft),W==="playing"){if(Te+=Ce,k.time=Te,k.streak>0&&Te-Be>4.5&&(k.streak=0),k.mode==="timeattack"&&(k.timeLeft=Math.max(0,Y1-Te),k.timeLeft<=0)){Er(!0),ee.renderFrame();return}if(k.reloading&&Te>=ce){let Fe=aa[k.weapon];k.ammo=Fe.magazine,k.ammos[k.weapon]=Fe.magazine,k.reloading=!1,ee.updateWeaponAmmoBar(k.ammo,Fe.magazine),Ie.playReloadDone(),ta()}pe&&aa[k.weapon].auto&&ne(Te);let yt=Z?1.05:1.7;$=fi.lerp($,yt,Math.min(1,Ce*12)),(ue>0||P!==0)&&(ue+=P*Ce,P-=20.5*Ce,ue<=0&&(ue=0,P=0)),M.position.y=$+ue;let la=aa[k.weapon],je=o.current.fov*(q?la.adsZoom:1);Math.abs(M.fov-je)>.05&&(M.fov=fi.lerp(M.fov,je,Math.min(1,Ce*14)),M.updateProjectionMatrix());let kt=Number(Jt.has("KeyW")||Jt.has("ArrowUp"))-Number(Jt.has("KeyS")||Jt.has("ArrowDown")),ua=Number(Jt.has("KeyD")||Jt.has("ArrowRight"))-Number(Jt.has("KeyA")||Jt.has("ArrowLeft")),dt=kt+a.current.moveY,vt=ua+a.current.moveX,ia=Math.hypot(dt,vt),Es=ia>1?dt/ia:dt,ma=ia>1?vt/ia:vt,Zn=(Jt.has("ShiftLeft")||Jt.has("ShiftRight"))&&!Z&&!q,Kn=Z?3.1:q?3.6:Zn?8.1:5.4,Ir=(ma*Math.cos(he)-Es*Math.sin(he))*Kn*Ce,mi=(-Es*Math.cos(he)-ma*Math.sin(he))*Kn*Ce,zt=0;Lr(M.position.x+Ir,M.position.z)||(M.position.x+=Ir,zt+=Math.abs(Ir)),Lr(M.position.x,M.position.z+mi)||(M.position.z+=mi,zt+=Math.abs(mi)),zt>.001&&ue<=.02&&(Kt+=zt,Kt>=(Zn?2.3:1.85)&&(Kt=0,Ie.playFootstep(Zn))),st=Math.max(0,st-Ce*6.8);let yo=q?0:.38,wr=(q?-.225:-.39)-st*.058+(ia>.1&&ue<=.02?Math.sin(Te*(Zn?13:9.5))*(q?.004:.012):0)-(k.reloading?.15:0),qi=(q?-.58:-.78)+st*.1;O.position.x=fi.lerp(O.position.x,yo,Ce*15),O.position.y=fi.lerp(O.position.y,wr,Ce*16),O.position.z=fi.lerp(O.position.z,qi,Ce*16),O.rotation.y=fi.lerp(O.rotation.y,q?0:-.06,Ce*14),O.rotation.z=fi.lerp(O.rotation.z,k.reloading?-.44:ma*-.035-(q?0:.02),Ce*7),O.rotation.x=fi.lerp(O.rotation.x,k.reloading?-.26:-.02+st*.08,Ce*7);for(let Fe=Ln.length-1;Fe>=0;Fe--){let Lt=Ln[Fe];Math.hypot(M.position.x-Lt.x,M.position.z-Lt.z)<=1.7&&(Ln.splice(Fe,1),Lt.kind==="medkit"?k.medkits<5?k.medkits++:k.health=Math.min(100,k.health+25):(k.ammos={rifle:aa.rifle.magazine,shotgun:aa.shotgun.magazine,dmr:aa.dmr.magazine},k.ammo=k.ammos[k.weapon],k.reloading=!1,ee.updateWeaponAmmoBar(k.ammo,aa[k.weapon].magazine),k.health=Math.min(100,k.health+15)),k.points+=50,Ie.playPickup(Lt.kind),ot(Lt.kind==="medkit"?"\u271A TI\u1EBEP T\u1EBE B\u1ED8 C\u1EE8U TH\u01AF\u01A0NG (+50 PTS)":"\u26A1 \u0110\u1EA6Y \u0110\u1EA0N TO\xC0N B\u1ED8 V\u0168 KH\xCD & +15 HP",1700),ta())}if(ee.syncPickups(Ln,Te),k.mode==="waves"&&re.filter(Lt=>!Lt.dead&&Lt.group.visible).length===0&&Pa.length===0)if(Za){if(Te>=Za){Za=0,k.wave++;let Lt=Gv(k.wave,1),An=Lt.slice(0,6);Pa=Lt.slice(6),k.remaining=Lt.length,re.forEach((Ka,ga)=>{if(ga<An.length){let an=Bd[(ga+k.wave)%Bd.length];ee.configureBotKind(Ka,An[ga]),Ka.group.position.set(an[0],0,an[1]),Ka.health=Ka.maxHealth,Ka.dead=!1,Ka.group.visible=!0,Ka.group.rotation.z=0,Ka.cooldown=1.5+Math.random()}else Ka.dead=!0,Ka.group.visible=!1}),ot(`\u0110\u1EE2T ${String(k.wave).padStart(2,"0")} XU\u1EA4T K\xCDCH \xB7 ${Lt.length} M\u1EE4C TI\xCAU`),ta()}}else{Za=Te+2.3;let Lt=k.wave*250;k.points+=Lt,k.medkits=Math.min(5,k.medkits+1),Ie.playWaveClear(),ot(`HO\xC0N TH\xC0NH \u0110\u1EE2T ${String(k.wave).padStart(2,"0")} \xB7 +${Lt} PTS \xB7 +1 M\xC1U`),ta()}let Is=Hv[x.current];if(re.forEach((Fe,Lt)=>{if(W!=="playing")return;if(Fe.dead){if(Fe.group.visible&&(Fe.group.rotation.z=Math.min(1.4,(Te-Fe.deathAt)*4.2),Te-Fe.deathAt>.75&&(Fe.group.visible=!1)),Te>=Fe.cooldown){let ga="striker";if(k.mode==="waves"){if(Pa.length===0){Fe.cooldown=Number.POSITIVE_INFINITY;return}ga=Pa.shift()}else ga=I1(pi++);let an=Bd[(Lt+pi)%Bd.length];ee.configureBotKind(Fe,ga),Fe.group.position.set(an[0],0,an[1]),Fe.health=Fe.maxHealth,Fe.dead=!1,Fe.group.visible=!0,Fe.group.rotation.z=0,Fe.cooldown=k.mode==="timeattack"?1.2:1.7}return}let An=xo[Fe.kind];Fe.hitFlash=Math.max(0,Fe.hitFlash-Ce),Fe.body.material.emissive.set(Fe.hitFlash>0?"#ff6644":"#000000"),Yn.set(M.position.x-Fe.group.position.x,0,M.position.z-Fe.group.position.z);let Ka=Yn.length();if(Fe.group.rotation.y=Math.atan2(Yn.x,Yn.z),Fe.limbs.forEach((ga,an)=>{ga.rotation.x=Math.sin(Te*7.5+Fe.phase+(an%2?Math.PI:0))*(Ka>An.stopDistance?.34:.05)}),Ka>An.stopDistance){let[ga,an]=k1(Fe.group.position.x,Fe.group.position.z,M.position.x,M.position.z,.6,Lt%2===0?1:-1),su=Fe.speed*Is.speedMult*Ce,ru=Fe.group.position.x+ga*su,Dm=Fe.group.position.z+an*su;Lr(ru,Fe.group.position.z,.6)||(Fe.group.position.x=ru),Lr(Fe.group.position.x,Dm,.6)||(Fe.group.position.z=Dm)}else{let ga=Fe.group.position.x+Math.cos(Te*1.5+Fe.phase)*Ce*.48;Lr(ga,Fe.group.position.z,.6)||(Fe.group.position.x=ga)}if(Fe.cooldown-=Ce,Ka<An.fireRange&&Fe.cooldown<=0){Fe.cooldown=(An.cooldownBase+Math.random()*An.cooldownJitter)*Is.cooldownMult;let ga=Fe.group.position.clone().add(new H(0,1.5*An.scale,0)),an=M.position.clone().add(new H(0,-.1,0)),su=an.clone().sub(ga),ru=su.length();if(Cn.set(ga,su.normalize()),Cn.far=ru,!Cn.intersectObjects(ee.obstacleMeshes,!1).some(Pm=>Pm.distance<ru-.25)){ee.spawnTracer(ga,an,An.glowColor);let Pm=Math.max(1,Math.round(An.damage*Is.damageMult));k.health=Math.max(0,k.health-Pm);let Q1=(Math.atan2(Fe.group.position.x-M.position.x,-(Fe.group.position.z-M.position.z))+he)*180/Math.PI;oa(Q1),Ie.playHurt(),ta()}k.health<=0&&Er(!1)}}),o.current.showMinimap&&e.current){let Fe=re.filter(Lt=>!Lt.dead&&Lt.group.visible).map(Lt=>({x:Lt.group.position.x,z:Lt.group.position.z,kind:Lt.kind}));z1(e.current,M.position.x,M.position.z,he,Fe,Ln,Mr[o.current.theme].accentColor,Te)}Te-ge>.14&&(ge=Te,ta())}else if(W==="ready"){O.visible=!1;let yt=Ft*.12;M.position.set(Math.sin(yt)*19.5,6.8+Math.sin(Ft*.35)*.6,Math.cos(yt)*19.5),M.lookAt(0,1.4,-2)}ee.renderFrame()}return lt(),()=>{Xn=!0,cancelAnimationFrame(Wn),n.current=null,i.current=null,document.removeEventListener("pointerlockchange",de),document.removeEventListener("mousemove",_e),document.removeEventListener("mousedown",Ge),document.removeEventListener("mouseup",nt),window.removeEventListener("wheel",Re),I.domElement.removeEventListener("contextmenu",tt),window.removeEventListener("keydown",Gt),window.removeEventListener("keyup",bt),window.removeEventListener("blur",St),window.removeEventListener("resize",na),document.removeEventListener("fullscreenchange",we),document.pointerLockElement===I.domElement&&document.exitPointerLock(),ee.dispose(),Ie.dispose(),rt.current&&clearTimeout(rt.current),Qe.current&&clearTimeout(Qe.current),Bt.current&&clearTimeout(Bt.current)}},[Nt,oa,za,ba,ot]),(0,Ze.useEffect)(()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register(new URL("./sw.js",document.baseURI).href)},[]);function F(){let ye=(Kv.indexOf(s.theme)+1)%Kv.length;Pt({...s,theme:Kv[ye]})}let Ya=Mr[s.theme],ct=aa[y],Mt=V.shots?Math.round(V.hits/V.shots*100):0,Se=(0,Ze.useMemo)(()=>Vv({kills:V.kills,headshots:V.headshots,wave:V.wave,difficulty:g}),[V.kills,V.headshots,V.wave,g]);return(0,z.jsxs)("main",{className:"app-shell",style:{"--theme-accent":Ya.accentColor},children:[(0,z.jsx)("div",{className:"game-canvas",ref:t}),(0,z.jsx)("div",{className:`vignette ${l==="playing"?"in-game":""}`}),(0,z.jsx)("div",{className:`damage ${He?"show":""}`}),(0,z.jsxs)("header",{className:"topbar",children:[(0,z.jsxs)("div",{className:"brand",children:[(0,z.jsx)("div",{className:"brand-mark",children:(0,z.jsx)(ho,{size:20})}),(0,z.jsxs)("div",{children:[(0,z.jsxs)("div",{className:"brand-name",children:["AIM",(0,z.jsx)("span",{children:"FORGE"}),(0,z.jsx)("i",{children:"3.0"})]}),(0,z.jsx)("div",{className:"brand-sub",children:"OFFLINE TACTICAL ARENA \xB7 HDR ENGINE"})]})]}),(0,z.jsxs)("div",{className:"top-center",children:[(0,z.jsxs)("button",{type:"button",className:"theme-pill-btn",onClick:F,title:"\u0110\u1ED5i b\u1ED1i c\u1EA3nh \xE1nh s\xE1ng 3D",children:[(0,z.jsx)(Id,{size:13})," ",Ya.label]}),(0,z.jsx)("span",{className:"top-divider"}),(0,z.jsxs)("span",{className:"quality-tag",children:[(0,z.jsx)(Ts,{size:12})," ",s.quality==="ultra"?"HDR BLOOM":s.quality==="high"?"CAO C\u1EA4P":"T\u1ED0I \u01AFU FPS"]})]}),(0,z.jsxs)("div",{className:"top-actions",children:[(0,z.jsx)("button",{title:s.muted?"B\u1EADt \xE2m thanh":"T\u1EAFt \xE2m thanh",onClick:()=>Pt({...s,muted:!s.muted}),children:s.muted?(0,z.jsx)(Dd,{size:17}):(0,z.jsx)(Rd,{size:17})}),(0,z.jsx)("button",{title:"\u0110\u1ED3 ho\u1EA1 & \u0110i\u1EC1u khi\u1EC3n",onClick:()=>G(!0),children:(0,z.jsx)(Ci,{size:17})}),(0,z.jsx)("button",{title:Xe?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh",onClick:()=>n.current?.fullscreen(),children:(0,z.jsx)(yd,{size:17})}),(0,z.jsxs)("button",{type:"button",className:"agent-badge",onClick:()=>D(!0),title:"Xem H\u1ED3 s\u01A1 Qu\xE2n h\xE0m & K\u1EF7 l\u1EE5c",children:[(0,z.jsxs)("span",{className:"agent-lv",children:["LV.",ea.level]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("b",{children:s.agentName}),(0,z.jsx)("small",{children:ea.rankTitle})]})]})]})]}),l==="playing"&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(zv,{stats:V,settings:s,hitState:Me,hurtAngleDeg:Le,banner:Y,killFeed:X,radarCanvasRef:e,onSelectWeapon:ye=>n.current?.selectWeapon(ye)}),s.touchControls&&(0,z.jsx)(Yv,{bridgeRef:a,ads:V.ads,crouching:V.crouching,onLook:(ye,ee)=>n.current?.look(ye,ee),onFireChange:ye=>n.current?.setFire(ye),onToggleAds:()=>n.current?.toggleAds(),onReload:()=>n.current?.reload(),onJump:()=>n.current?.jump(),onToggleCrouch:()=>n.current?.toggleCrouch(),onHeal:()=>n.current?.heal(),onPause:()=>n.current?.pause()})]}),l!=="playing"&&(0,z.jsx)("div",{className:"command-overlay",children:(0,z.jsxs)("div",{className:"command-grid",children:[(0,z.jsxs)("div",{className:"mission-deck",children:[(0,z.jsxs)("div",{className:"eyebrow",children:[(0,z.jsx)("span",{className:"eyebrow-line"}),l==="gameover"?c?"HO\xC0N TH\xC0NH CHI\u1EBEN D\u1ECACH":"B\xC1O C\xC1O SAU TR\u1EACN \u0110\u1EA4U":l==="paused"?"T\u1EA0M D\u1EEANG M\xD4 PH\u1ECENG":"\u0110\u1EA4U TR\u01AF\u1EDCNG HU\u1EA4N LUY\u1EC6N NGO\u1EA0I TUY\u1EBEN"]}),(0,z.jsx)("h1",{children:l==="gameover"?c?(0,z.jsxs)(z.Fragment,{children:["CHI\u1EBEN TH\u1EAENG",(0,z.jsx)("br",{}),(0,z.jsx)("em",{children:"XU\u1EA4T S\u1EAEC."})]}):(0,z.jsxs)(z.Fragment,{children:["NHI\u1EC6M V\u1EE4",(0,z.jsx)("br",{}),(0,z.jsx)("em",{children:"K\u1EBET TH\xDAC."})]}):l==="paused"?(0,z.jsxs)(z.Fragment,{children:["T\u1EA0M",(0,z.jsx)("br",{}),(0,z.jsx)("em",{children:"D\u1EEANG."})]}):(0,z.jsxs)(z.Fragment,{children:["L\xC0M CH\u1EE6",(0,z.jsx)("br",{}),(0,z.jsx)("em",{children:"\u0110\u01AF\u1EDCNG \u0110\u1EA0N."})]})}),(0,z.jsx)("p",{className:"deck-lead",children:l==="gameover"?`B\u1EA1n ghi \u0111\u01B0\u1EE3c ${V.points.toLocaleString("vi-VN")} \u0111i\u1EC3m v\u1EDBi ${V.kills} m\u1EE5c ti\xEAu b\u1ECB h\u1EA1 (${V.headshots} Headshot) trong ${kv(V.time)}.`:l==="paused"?"Tr\u1EADn \u0111\u1EA5u ngo\u1EA1i tuy\u1EBFn \u0111ang \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn tr\u1EA1ng th\xE1i. Ch\u1EC9nh \u0111\u1ED3 ho\u1EA1, \u0111\u1ED9 nh\u1EA1y chu\u1ED9t ho\u1EB7c quay l\u1EA1i chi\u1EBFn \u0111\u1EA5u ngay.":"Tr\u1EA3i nghi\u1EC7m b\u1EAFn s\xFAng chi\u1EBFn thu\u1EADt 3D t\u1ED1c \u0111\u1ED9 cao ho\xE0n to\xE0n ngo\u1EA1i tuy\u1EBFn \u2014 kh\xF4ng \u0111\u1ED9 tr\u1EC5, kh\xF4ng c\u1EA7n m\xE1y ch\u1EE7, l\u01B0u tr\u1EEF qu\xE2n h\xE0m tr\u1EF1c ti\u1EBFp tr\xEAn thi\u1EBFt b\u1ECB."}),(0,z.jsx)("div",{className:"mode-cards-grid",children:[{id:"waves",title:"CHI\u1EBEN D\u1ECACH WAVE",sub:"\u0110\u1EE3t t\u1EA5n c\xF4ng t\u0103ng d\u1EA7n & Boss Titan",Icon:Sr},{id:"timeattack",title:"\u0110UA \u0110I\u1EC2M 90 GI\xC2Y",sub:"T\u1ED1c \u0111\u1ED9 cao & Nh\xE2n \u0111i\u1EC3m chu\u1ED7i Combo",Icon:Sd},{id:"endless",title:"HU\u1EA4N LUY\u1EC6N T\u1EF0 DO",sub:"Kh\xF4ng gi\u1EDBi h\u1EA1n th\u1EDDi gian \xB7 Luy\u1EC7n t\xE2m",Icon:bd}].map(({id:ye,title:ee,sub:Ie,Icon:I})=>(0,z.jsxs)("button",{type:"button",disabled:l==="paused",className:`mode-tile ${d===ye?"selected":""}`,onClick:()=>{_.current=ye,m(ye)},children:[(0,z.jsx)(I,{size:18}),(0,z.jsxs)("div",{children:[(0,z.jsx)("b",{children:ee}),(0,z.jsx)("span",{children:Ie})]})]},ye))}),(0,z.jsxs)("div",{className:"difficulty-bar",children:[(0,z.jsx)("span",{children:"C\u1EA4P \u0110\u1ED8 AI"}),[["easy","D\u1EC4 (0.85x \u0110I\u1EC2M)"],["normal","TH\u01AF\u1EDCNG (1.0x)"],["hard","KH\xD3 (1.35x \u0110I\u1EC2M)"]].map(([ye,ee])=>(0,z.jsx)("button",{type:"button",disabled:l==="paused",className:g===ye?"selected":"",onClick:()=>{x.current=ye,S(ye)},children:ee},ye))]}),(0,z.jsxs)("div",{className:"launch-row",children:[(0,z.jsxs)("button",{type:"button",className:"launch-button",onClick:()=>n.current?.start(),disabled:Ne,children:[(0,z.jsx)("span",{children:l==="paused"?"TI\u1EBEP T\u1EE4C CHI\u1EBEN \u0110\u1EA4U":l==="gameover"?"T\xC1I \u0110\u1EA4U NGAY":"B\u1EAET \u0110\u1EA6U XU\u1EA4T K\xCDCH"}),(0,z.jsx)("span",{className:"arrow",children:"\u2197"})]}),l==="paused"&&(0,z.jsx)("button",{type:"button",className:"square-btn wide",onClick:()=>n.current?.returnToLobby(),title:"V\u1EC1 s\u1EA3nh ch\xEDnh \u0111\u1ED5i ch\u1EBF \u0111\u1ED9",children:"\u0110\u1ED4I CH\u1EBE \u0110\u1ED8"}),(0,z.jsx)("button",{type:"button",className:"square-btn",onClick:()=>G(!0),title:"C\xE0i \u0111\u1EB7t \u0110\u1ED3 ho\u1EA1 & T\xE2m ng\u1EAFm",children:(0,z.jsx)(Ci,{size:18})}),(0,z.jsx)("button",{type:"button",className:"square-btn",onClick:()=>n.current?.fullscreen(),title:"To\xE0n m\xE0n h\xECnh",children:(0,z.jsx)(Cd,{size:18})})]}),(0,z.jsxs)("div",{className:"deck-links",children:[(0,z.jsxs)("span",{className:"offline-ready",children:[(0,z.jsx)("i",{})," CH\u1EBE \u0110\u1ED8 OFFLINE 100% \xB7 S\u1EB4N S\xC0NG KH\xD4NG C\u1EA6N M\u1EA0NG"]}),(0,z.jsxs)("button",{type:"button",className:"text-link-btn",onClick:()=>D(!0),children:[(0,z.jsx)(mo,{size:14})," H\u1ED2 S\u01A0 & K\u1EF6 L\u1EE4C (",v.length,") \u2197"]})]}),le&&(0,z.jsx)("div",{className:"notice",children:le}),Ne&&(0,z.jsx)("div",{className:"notice",children:"Kh\xF4ng th\u1EC3 kh\u1EDFi t\u1EA1o WebGL. H\xE3y b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng tr\xEAn tr\xECnh duy\u1EC7t c\u1EE7a b\u1EA1n."})]}),(0,z.jsx)("aside",{className:"intel-deck",children:l==="gameover"?(0,z.jsxs)("div",{className:"debrief-card",children:[(0,z.jsxs)("div",{className:"intel-head",children:[(0,z.jsx)("span",{children:"T\u1ED4NG K\u1EBET NHI\u1EC6M V\u1EE4"}),f&&(0,z.jsxs)("em",{className:"record-badge",children:[(0,z.jsx)(Ts,{size:12})," K\u1EF6 L\u1EE4C M\u1EDAI!"]})]}),(0,z.jsxs)("div",{className:"debrief-score",children:[(0,z.jsx)("small",{children:"T\u1ED4NG \u0110I\u1EC2M \u0110\u1EA0T \u0110\u01AF\u1EE2C"}),(0,z.jsx)("strong",{children:V.points.toLocaleString("vi-VN")})]}),(0,z.jsxs)("div",{className:"debrief-grid",children:[(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"H\u1EA0 G\u1EE4C"}),(0,z.jsx)("b",{children:V.kills})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"HEADSHOT"}),(0,z.jsx)("b",{children:V.headshots})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"\u0110\u1ED8 CH\xCDNH X\xC1C"}),(0,z.jsxs)("b",{children:[Mt,"%"]})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"CHU\u1ED6I T\u1ED0I \u0110A"}),(0,z.jsxs)("b",{children:["\xD7",V.maxStreak]})]})]}),(0,z.jsxs)("div",{className:"debrief-xp",children:[(0,z.jsxs)("div",{className:"xp-row",children:[(0,z.jsxs)("span",{children:[(0,z.jsx)(fo,{size:14})," ",ea.rankTitle," (LV.",ea.level,")"]}),(0,z.jsxs)("b",{children:["+",Se," XP"]})]}),(0,z.jsx)("div",{className:"xp-track",children:(0,z.jsx)("i",{style:{width:`${ea.xpPercent}%`}})})]})]}):(0,z.jsxs)("div",{className:"arsenal-card",children:[(0,z.jsxs)("div",{className:"intel-head",children:[(0,z.jsx)("span",{children:"KHO V\u0168 KH\xCD XU\u1EA4T K\xCDCH"}),(0,z.jsx)("small",{children:"PH\xCDM 1 \xB7 2 \xB7 3 TRONG TR\u1EACN"})]}),(0,z.jsx)("div",{className:"arsenal-tabs",children:_r.map(ye=>{let ee=aa[ye];return(0,z.jsxs)("button",{type:"button",className:y===ye?"active":"",onClick:()=>{E.current=ye,T(ye),n.current?.selectWeapon(ye)},children:[(0,z.jsxs)("small",{children:["[",ee.slot,"]"]})," ",ee.code]},ye)})}),(0,z.jsxs)("div",{className:"weapon-detail",children:[(0,z.jsxs)("div",{className:"wd-title",children:[(0,z.jsx)("b",{children:ct.code}),(0,z.jsx)("span",{children:ct.label})]}),(0,z.jsx)("p",{children:ct.description}),(0,z.jsxs)("div",{className:"stat-bars",children:[(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"S\xC1T TH\u01AF\u01A0NG"}),(0,z.jsx)("div",{className:"bar-track",children:(0,z.jsx)("i",{style:{width:`${ct.bars.power}%`}})})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"NH\u1ECAP \u0110\u1ED8 B\u1EAEN"}),(0,z.jsx)("div",{className:"bar-track",children:(0,z.jsx)("i",{style:{width:`${ct.bars.cadence}%`}})})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{children:"\u0110\u1ED8 CH\xCDNH X\xC1C"}),(0,z.jsx)("div",{className:"bar-track",children:(0,z.jsx)("i",{style:{width:`${ct.bars.precision}%`}})})]})]})]}),(0,z.jsxs)("div",{className:"threat-intel",children:[(0,z.jsx)("small",{children:"PH\xC2N LO\u1EA0I M\u1EE4C TI\xCAU AI"}),(0,z.jsxs)("div",{className:"threat-chips",children:[(0,z.jsxs)("span",{children:[(0,z.jsx)("i",{style:{background:"#ff7b47"}})," STRIKER \xB7 100 HP"]}),(0,z.jsxs)("span",{children:[(0,z.jsx)("i",{style:{background:"#ffdd4a"}})," RUSHER \xB7 C\u01A0 \u0110\u1ED8NG"]}),(0,z.jsxs)("span",{children:[(0,z.jsx)("i",{style:{background:"#ff3b7f"}})," TITAN \xB7 240 HP"]})]})]})]})})]})}),U&&(0,z.jsx)(qv,{onCleared:()=>C([]),onClose:()=>D(!1)}),B&&(0,z.jsx)(Xv,{settings:s,onChange:Pt,onClose:()=>G(!1)}),(0,z.jsxs)("footer",{className:"bottom-bar",children:[(0,z.jsxs)("div",{className:"controls",children:[(0,z.jsxs)("div",{children:[(0,z.jsx)(Ld,{size:16}),(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:"WASD \xB7 SHIFT \xB7 SPACE \xB7 C"}),(0,z.jsx)("small",{children:"CH\u1EA0Y \xB7 NH\u1EA2Y \xB7 NG\u1ED2I N\u1EA4P"})]})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)(Ad,{size:15}),(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:"CHU\u1ED8T TR\xC1I / PH\u1EA2I"}),(0,z.jsx)("small",{children:"B\u1EAEN & NG\u1EAEM ADS"})]})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{className:"key-icon",children:"1-3"}),(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:"PH\xCDM 1 \xB7 2 \xB7 3"}),(0,z.jsx)("small",{children:"\u0110\u1ED4I S\xDANG NHANH"})]})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("span",{className:"key-icon",children:"R/Q"}),(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:"N\u1EA0P \u0110\u1EA0N / +35 HP"}),(0,z.jsx)("small",{children:"ESC T\u1EA0M D\u1EEANG"})]})]})]}),(0,z.jsxs)("div",{className:"bottom-right",children:[(0,z.jsx)(Md,{size:15}),(0,z.jsx)("span",{children:"\xC2M THANH 3D T\u1ED4NG H\u1EE2P"}),(0,z.jsx)("i",{}),(0,z.jsxs)("b",{children:[(0,z.jsx)(po,{size:13})," ",(0,z.jsx)(Pd,{size:13})," AIMFORGE 3.0 OFFLINE"]})]})]}),!s.touchControls&&!K&&(0,z.jsxs)("div",{className:"mobile-warning",children:[(0,z.jsx)(vd,{size:22}),(0,z.jsx)("b",{children:"THI\u1EBET B\u1ECA M\xC0N H\xCCNH C\u1EA2M \u1EE8NG"}),(0,z.jsx)("span",{children:"AimForge ph\xE1t huy t\u1ED1i \u0111a s\u1EE9c m\u1EA1nh v\u1EDBi chu\u1ED9t & b\xE0n ph\xEDm, ho\u1EB7c b\u1EADt giao di\u1EC7n \u0111i\u1EC1u khi\u1EC3n c\u1EA3m \u1EE9ng \u0111a \u0111i\u1EC3m \u0111\u1EC3 ch\u01A1i ngay."}),(0,z.jsxs)("div",{className:"mobile-warning-actions",children:[(0,z.jsx)("button",{type:"button",className:"tactical-btn primary",onClick:()=>{Pt({...s,touchControls:!0}),N(!0)},children:"B\u1EACT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG & CH\u01A0I NGAY"}),(0,z.jsx)("button",{type:"button",className:"tactical-btn secondary",onClick:()=>N(!0),children:"T\xD4I \u0110ANG D\xD9NG B\xC0N PH\xCDM & CHU\u1ED8T R\u1EDCI"})]})]})]})}var J1=Ca(Vn(),1),Z1=document.getElementById("root");Z1&&(0,K1.createRoot)(Z1).render((0,J1.jsx)(Qv,{}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/activity.mjs:
lucide-react/dist/esm/icons/award.mjs:
lucide-react/dist/esm/icons/clock.mjs:
lucide-react/dist/esm/icons/crosshair.mjs:
lucide-react/dist/esm/icons/expand.mjs:
lucide-react/dist/esm/icons/flame.mjs:
lucide-react/dist/esm/icons/gauge.mjs:
lucide-react/dist/esm/icons/headphones.mjs:
lucide-react/dist/esm/icons/infinity.mjs:
lucide-react/dist/esm/icons/keyboard.mjs:
lucide-react/dist/esm/icons/layers.mjs:
lucide-react/dist/esm/icons/maximize.mjs:
lucide-react/dist/esm/icons/monitor.mjs:
lucide-react/dist/esm/icons/mouse-pointer-2.mjs:
lucide-react/dist/esm/icons/shield.mjs:
lucide-react/dist/esm/icons/sliders-vertical.mjs:
lucide-react/dist/esm/icons/sparkles.mjs:
lucide-react/dist/esm/icons/sun.mjs:
lucide-react/dist/esm/icons/target.mjs:
lucide-react/dist/esm/icons/trash.mjs:
lucide-react/dist/esm/icons/trophy.mjs:
lucide-react/dist/esm/icons/volume-2.mjs:
lucide-react/dist/esm/icons/volume-x.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/icons/zap.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.70.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
