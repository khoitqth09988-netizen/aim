"use strict";(()=>{var _T=Object.create;var hS=Object.defineProperty;var MT=Object.getOwnPropertyDescriptor;var bT=Object.getOwnPropertyNames;var CT=Object.getPrototypeOf,LT=Object.prototype.hasOwnProperty;var Fi=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var TT=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of bT(e))!LT.call(t,i)&&i!==a&&hS(t,i,{get:()=>e[i],enumerable:!(n=MT(e,i))||n.enumerable});return t};var ya=(t,e,a)=>(a=t!=null?_T(CT(t)):{},TT(e||!t||!t.__esModule?hS(a,"default",{value:t,enumerable:!0}):a,t));var bS=Fi(ua=>{"use strict";function Qm(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<tf(i,e))t[n]=e,t[a]=i,a=n;else break e}}function ki(t){return t.length===0?null:t[0]}function nf(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>tf(o,a))l<i&&0>tf(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>tf(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function tf(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}ua.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(pS=performance,ua.unstable_now=function(){return pS.now()}):(Zm=Date,mS=Zm.now(),ua.unstable_now=function(){return Zm.now()-mS});var pS,Zm,mS,ls=[],Ys=[],AT=1,$n=null,nn=3,jm=!1,vu=!1,_u=!1,$m=!1,yS=typeof setTimeout=="function"?setTimeout:null,SS=typeof clearTimeout=="function"?clearTimeout:null,gS=typeof setImmediate<"u"?setImmediate:null;function af(t){for(var e=ki(Ys);e!==null;){if(e.callback===null)nf(Ys);else if(e.startTime<=t)nf(Ys),e.sortIndex=e.expirationTime,Qm(ls,e);else break;e=ki(Ys)}}function eg(t){if(_u=!1,af(t),!vu)if(ki(ls)!==null)vu=!0,Oo||(Oo=!0,Bo());else{var e=ki(Ys);e!==null&&tg(eg,e.startTime-t)}}var Oo=!1,Mu=-1,vS=5,_S=-1;function MS(){return $m?!0:!(ua.unstable_now()-_S<vS)}function Km(){if($m=!1,Oo){var t=ua.unstable_now();_S=t;var e=!0;try{e:{vu=!1,_u&&(_u=!1,SS(Mu),Mu=-1),jm=!0;var a=nn;try{t:{for(af(t),$n=ki(ls);$n!==null&&!($n.expirationTime>t&&MS());){var n=$n.callback;if(typeof n=="function"){$n.callback=null,nn=$n.priorityLevel;var i=n($n.expirationTime<=t);if(t=ua.unstable_now(),typeof i=="function"){$n.callback=i,af(t),e=!0;break t}$n===ki(ls)&&nf(ls),af(t)}else nf(ls);$n=ki(ls)}if($n!==null)e=!0;else{var s=ki(Ys);s!==null&&tg(eg,s.startTime-t),e=!1}}break e}finally{$n=null,nn=a,jm=!1}e=void 0}}finally{e?Bo():Oo=!1}}}var Bo;typeof gS=="function"?Bo=function(){gS(Km)}:typeof MessageChannel<"u"?(Jm=new MessageChannel,xS=Jm.port2,Jm.port1.onmessage=Km,Bo=function(){xS.postMessage(null)}):Bo=function(){yS(Km,0)};var Jm,xS;function tg(t,e){Mu=yS(function(){t(ua.unstable_now())},e)}ua.unstable_IdlePriority=5;ua.unstable_ImmediatePriority=1;ua.unstable_LowPriority=4;ua.unstable_NormalPriority=3;ua.unstable_Profiling=null;ua.unstable_UserBlockingPriority=2;ua.unstable_cancelCallback=function(t){t.callback=null};ua.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vS=0<t?Math.floor(1e3/t):5};ua.unstable_getCurrentPriorityLevel=function(){return nn};ua.unstable_next=function(t){switch(nn){case 1:case 2:case 3:var e=3;break;default:e=nn}var a=nn;nn=e;try{return t()}finally{nn=a}};ua.unstable_requestPaint=function(){$m=!0};ua.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=nn;nn=t;try{return e()}finally{nn=a}};ua.unstable_scheduleCallback=function(t,e,a){var n=ua.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:AT++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Qm(Ys,t),ki(ls)===null&&t===ki(Ys)&&(_u?(SS(Mu),Mu=-1):_u=!0,tg(eg,a-n))):(t.sortIndex=i,Qm(ls,t),vu||jm||(vu=!0,Oo||(Oo=!0,Bo()))),t};ua.unstable_shouldYield=MS;ua.unstable_wrapCallback=function(t){var e=nn;return function(){var a=nn;nn=e;try{return t.apply(this,arguments)}finally{nn=a}}}});var LS=Fi((pP,CS)=>{"use strict";CS.exports=bS()});var BS=Fi(ft=>{"use strict";var ig=Symbol.for("react.transitional.element"),wT=Symbol.for("react.portal"),IT=Symbol.for("react.fragment"),ET=Symbol.for("react.strict_mode"),RT=Symbol.for("react.profiler"),DT=Symbol.for("react.consumer"),PT=Symbol.for("react.context"),NT=Symbol.for("react.forward_ref"),UT=Symbol.for("react.suspense"),BT=Symbol.for("react.memo"),ES=Symbol.for("react.lazy"),OT=Symbol.for("react.activity"),TS=Symbol.iterator;function FT(t){return t===null||typeof t!="object"?null:(t=TS&&t[TS]||t["@@iterator"],typeof t=="function"?t:null)}var RS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},DS=Object.assign,PS={};function ko(t,e,a){this.props=t,this.context=e,this.refs=PS,this.updater=a||RS}ko.prototype.isReactComponent={};ko.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ko.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function NS(){}NS.prototype=ko.prototype;function sg(t,e,a){this.props=t,this.context=e,this.refs=PS,this.updater=a||RS}var rg=sg.prototype=new NS;rg.constructor=sg;DS(rg,ko.prototype);rg.isPureReactComponent=!0;var AS=Array.isArray;function ng(){}var aa={H:null,A:null,T:null,S:null},US=Object.prototype.hasOwnProperty;function og(t,e,a){var n=a.ref;return{$$typeof:ig,type:t,key:e,ref:n!==void 0?n:null,props:a}}function kT(t,e){return og(t.type,e,t.props)}function lg(t){return typeof t=="object"&&t!==null&&t.$$typeof===ig}function zT(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var wS=/\/+/g;function ag(t,e){return typeof t=="object"&&t!==null&&t.key!=null?zT(""+t.key):e.toString(36)}function HT(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(ng,ng):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Fo(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case ig:case wT:r=!0;break;case ES:return r=t._init,Fo(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+ag(t,0):n,AS(i)?(a="",r!=null&&(a=r.replace(wS,"$&/")+"/"),Fo(i,e,a,"",function(u){return u})):i!=null&&(lg(i)&&(i=kT(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(wS,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(AS(t))for(var l=0;l<t.length;l++)n=t[l],s=o+ag(n,l),r+=Fo(n,e,a,s,i);else if(l=FT(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+ag(n,l++),r+=Fo(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Fo(HT(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function sf(t,e,a){if(t==null)return t;var n=[],i=0;return Fo(t,n,"","",function(s){return e.call(a,s,i++)}),n}function GT(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var IS=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},VT={map:sf,forEach:function(t,e,a){sf(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return sf(t,function(){e++}),e},toArray:function(t){return sf(t,function(e){return e})||[]},only:function(t){if(!lg(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ft.Activity=OT;ft.Children=VT;ft.Component=ko;ft.Fragment=IT;ft.Profiler=RT;ft.PureComponent=sg;ft.StrictMode=ET;ft.Suspense=UT;ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=aa;ft.__COMPILER_RUNTIME={__proto__:null,c:function(t){return aa.H.useMemoCache(t)}};ft.cache=function(t){return function(){return t.apply(null,arguments)}};ft.cacheSignal=function(){return null};ft.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=DS({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!US.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return og(t.type,i,n)};ft.createContext=function(t){return t={$$typeof:PT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:DT,_context:t},t};ft.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)US.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return og(t,s,i)};ft.createRef=function(){return{current:null}};ft.forwardRef=function(t){return{$$typeof:NT,render:t}};ft.isValidElement=lg;ft.lazy=function(t){return{$$typeof:ES,_payload:{_status:-1,_result:t},_init:GT}};ft.memo=function(t,e){return{$$typeof:BT,type:t,compare:e===void 0?null:e}};ft.startTransition=function(t){var e=aa.T,a={};aa.T=a;try{var n=t(),i=aa.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(ng,IS)}catch(s){IS(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),aa.T=e}};ft.unstable_useCacheRefresh=function(){return aa.H.useCacheRefresh()};ft.use=function(t){return aa.H.use(t)};ft.useActionState=function(t,e,a){return aa.H.useActionState(t,e,a)};ft.useCallback=function(t,e){return aa.H.useCallback(t,e)};ft.useContext=function(t){return aa.H.useContext(t)};ft.useDebugValue=function(){};ft.useDeferredValue=function(t,e){return aa.H.useDeferredValue(t,e)};ft.useEffect=function(t,e){return aa.H.useEffect(t,e)};ft.useEffectEvent=function(t){return aa.H.useEffectEvent(t)};ft.useId=function(){return aa.H.useId()};ft.useImperativeHandle=function(t,e,a){return aa.H.useImperativeHandle(t,e,a)};ft.useInsertionEffect=function(t,e){return aa.H.useInsertionEffect(t,e)};ft.useLayoutEffect=function(t,e){return aa.H.useLayoutEffect(t,e)};ft.useMemo=function(t,e){return aa.H.useMemo(t,e)};ft.useOptimistic=function(t,e){return aa.H.useOptimistic(t,e)};ft.useReducer=function(t,e,a){return aa.H.useReducer(t,e,a)};ft.useRef=function(t){return aa.H.useRef(t)};ft.useState=function(t){return aa.H.useState(t)};ft.useSyncExternalStore=function(t,e,a){return aa.H.useSyncExternalStore(t,e,a)};ft.useTransition=function(){return aa.H.useTransition()};ft.version="19.2.6"});var us=Fi((gP,OS)=>{"use strict";OS.exports=BS()});var kS=Fi(fn=>{"use strict";var qT=us();function FS(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Zs(){}var dn={d:{f:Zs,r:function(){throw Error(FS(522))},D:Zs,C:Zs,L:Zs,m:Zs,X:Zs,S:Zs,M:Zs},p:0,findDOMNode:null},WT=Symbol.for("react.portal");function XT(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:WT,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var bu=qT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function rf(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=dn;fn.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(FS(299));return XT(t,e,null,a)};fn.flushSync=function(t){var e=bu.T,a=dn.p;try{if(bu.T=null,dn.p=2,t)return t()}finally{bu.T=e,dn.p=a,dn.d.f()}};fn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,dn.d.C(t,e))};fn.prefetchDNS=function(t){typeof t=="string"&&dn.d.D(t)};fn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=rf(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?dn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&dn.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};fn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=rf(e.as,e.crossOrigin);dn.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&dn.d.M(t)};fn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=rf(a,e.crossOrigin);dn.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};fn.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=rf(e.as,e.crossOrigin);dn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else dn.d.m(t)};fn.requestFormReset=function(t){dn.d.r(t)};fn.unstable_batchedUpdates=function(t,e){return t(e)};fn.useFormState=function(t,e,a){return bu.H.useFormState(t,e,a)};fn.useFormStatus=function(){return bu.H.useHostTransitionStatus()};fn.version="19.2.6"});var GS=Fi((yP,HS)=>{"use strict";function zS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zS)}catch(t){console.error(t)}}zS(),HS.exports=kS()});var e1=Fi(Rh=>{"use strict";var Ba=LS(),p_=us(),YT=GS();function re(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function uc(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function g_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function x_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function VS(t){if(uc(t)!==t)throw Error(re(188))}function ZT(t){var e=t.alternate;if(!e){if(e=uc(t),e===null)throw Error(re(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return VS(i),t;if(s===n)return VS(i),e;s=s.sibling}throw Error(re(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(re(189))}}if(a.alternate!==n)throw Error(re(190))}if(a.tag!==3)throw Error(re(188));return a.stateNode.current===a?t:e}function y_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=y_(t),e!==null)return e;t=t.sibling}return null}var sa=Object.assign,KT=Symbol.for("react.element"),of=Symbol.for("react.transitional.element"),Ru=Symbol.for("react.portal"),Wo=Symbol.for("react.fragment"),S_=Symbol.for("react.strict_mode"),Gg=Symbol.for("react.profiler"),v_=Symbol.for("react.consumer"),xs=Symbol.for("react.context"),O0=Symbol.for("react.forward_ref"),Vg=Symbol.for("react.suspense"),qg=Symbol.for("react.suspense_list"),F0=Symbol.for("react.memo"),Ks=Symbol.for("react.lazy"),Wg=Symbol.for("react.activity"),JT=Symbol.for("react.memo_cache_sentinel"),qS=Symbol.iterator;function Cu(t){return t===null||typeof t!="object"?null:(t=qS&&t[qS]||t["@@iterator"],typeof t=="function"?t:null)}var QT=Symbol.for("react.client.reference");function Xg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===QT?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Wo:return"Fragment";case Gg:return"Profiler";case S_:return"StrictMode";case Vg:return"Suspense";case qg:return"SuspenseList";case Wg:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Ru:return"Portal";case xs:return t.displayName||"Context";case v_:return(t._context.displayName||"Context")+".Consumer";case O0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case F0:return e=t.displayName||null,e!==null?e:Xg(t.type)||"Memo";case Ks:e=t._payload,t=t._init;try{return Xg(t(e))}catch{}}return null}var Du=Array.isArray,rt=p_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=YT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,eo={pending:!1,data:null,method:null,action:null},Yg=[],Xo=-1;function qi(t){return{current:t}}function qa(t){0>Xo||(t.current=Yg[Xo],Yg[Xo]=null,Xo--)}function Qt(t,e){Xo++,Yg[Xo]=t.current,t.current=e}var Vi=qi(null),Ku=qi(null),rr=qi(null),zf=qi(null);function Hf(t,e){switch(Qt(rr,e),Qt(Ku,t),Qt(Vi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Qv(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Qv(e),t=zb(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}qa(Vi),Qt(Vi,t)}function cl(){qa(Vi),qa(Ku),qa(rr)}function Zg(t){t.memoizedState!==null&&Qt(zf,t);var e=Vi.current,a=zb(e,t.type);e!==a&&(Qt(Ku,t),Qt(Vi,a))}function Gf(t){Ku.current===t&&(qa(Vi),qa(Ku)),zf.current===t&&(qa(zf),rc._currentValue=eo)}var ug,WS;function Jr(t){if(ug===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);ug=e&&e[1]||"",WS=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ug+t+WS}var cg=!1;function dg(t,e){if(!t||cg)return"";cg=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var d=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){d=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){d=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&d&&typeof h.stack=="string")return[h.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var c=`
`+l[n].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=n&&0<=i);break}}}finally{cg=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Jr(a):""}function jT(t,e){switch(t.tag){case 26:case 27:case 5:return Jr(t.type);case 16:return Jr("Lazy");case 13:return t.child!==e&&e!==null?Jr("Suspense Fallback"):Jr("Suspense");case 19:return Jr("SuspenseList");case 0:case 15:return dg(t.type,!1);case 11:return dg(t.type.render,!1);case 1:return dg(t.type,!0);case 31:return Jr("Activity");default:return""}}function XS(t){try{var e="",a=null;do e+=jT(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Kg=Object.prototype.hasOwnProperty,k0=Ba.unstable_scheduleCallback,fg=Ba.unstable_cancelCallback,$T=Ba.unstable_shouldYield,eA=Ba.unstable_requestPaint,zn=Ba.unstable_now,tA=Ba.unstable_getCurrentPriorityLevel,__=Ba.unstable_ImmediatePriority,M_=Ba.unstable_UserBlockingPriority,Vf=Ba.unstable_NormalPriority,aA=Ba.unstable_LowPriority,b_=Ba.unstable_IdlePriority,nA=Ba.log,iA=Ba.unstable_setDisableYieldValue,cc=null,Hn=null;function tr(t){if(typeof nA=="function"&&iA(t),Hn&&typeof Hn.setStrictMode=="function")try{Hn.setStrictMode(cc,t)}catch{}}var Gn=Math.clz32?Math.clz32:oA,sA=Math.log,rA=Math.LN2;function oA(t){return t>>>=0,t===0?32:31-(sA(t)/rA|0)|0}var lf=256,uf=262144,cf=4194304;function Qr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function mh(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Qr(n):(r&=o,r!==0?i=Qr(r):a||(a=o&~t,a!==0&&(i=Qr(a))))):(o=n&~s,o!==0?i=Qr(o):r!==0?i=Qr(r):a||(a=n&~t,a!==0&&(i=Qr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function dc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function lA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function C_(){var t=cf;return cf<<=1,(cf&62914560)===0&&(cf=4194304),t}function hg(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function fc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function uA(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var c=31-Gn(a),p=1<<c;o[c]=0,l[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var h=d[c];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&L_(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function L_(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Gn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function T_(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Gn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function A_(t,e){var a=e&-e;return a=(a&42)!==0?1:z0(a),(a&(t.suspendedLanes|e))!==0?0:a}function z0(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function H0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function w_(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:Qb(t.type))}function YS(t,e){var a=Ft.p;try{return Ft.p=t,e()}finally{Ft.p=a}}var Sr=Math.random().toString(36).slice(2),Ja="__reactFiber$"+Sr,Cn="__reactProps$"+Sr,_l="__reactContainer$"+Sr,Jg="__reactEvents$"+Sr,cA="__reactListeners$"+Sr,dA="__reactHandles$"+Sr,ZS="__reactResources$"+Sr,hc="__reactMarker$"+Sr;function G0(t){delete t[Ja],delete t[Cn],delete t[Jg],delete t[cA],delete t[dA]}function Yo(t){var e=t[Ja];if(e)return e;for(var a=t.parentNode;a;){if(e=a[_l]||a[Ja]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=a_(t);t!==null;){if(a=t[Ja])return a;t=a_(t)}return e}t=a,a=t.parentNode}return null}function Ml(t){if(t=t[Ja]||t[_l]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Pu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(re(33))}function nl(t){var e=t[ZS];return e||(e=t[ZS]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Va(t){t[hc]=!0}var I_=new Set,E_={};function co(t,e){dl(t,e),dl(t+"Capture",e)}function dl(t,e){for(E_[t]=e,t=0;t<e.length;t++)I_.add(e[t])}var fA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),KS={},JS={};function hA(t){return Kg.call(JS,t)?!0:Kg.call(KS,t)?!1:fA.test(t)?JS[t]=!0:(KS[t]=!0,!1)}function Lf(t,e,a){if(hA(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function df(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function cs(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function R_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function pA(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Qg(t){if(!t._valueTracker){var e=R_(t)?"checked":"value";t._valueTracker=pA(t,e,""+t[e])}}function D_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=R_(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function qf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var mA=/[\n"\\]/g;function ii(t){return t.replace(mA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function jg(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ti(e)):t.value!==""+ti(e)&&(t.value=""+ti(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?$g(t,r,ti(e)):a!=null?$g(t,r,ti(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+ti(o):t.removeAttribute("name")}function P_(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Qg(t);return}a=a!=null?""+ti(a):"",e=e!=null?""+ti(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Qg(t)}function $g(t,e,a){e==="number"&&qf(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function il(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function N_(t,e,a){if(e!=null&&(e=""+ti(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+ti(a):""}function U_(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(re(92));if(Du(n)){if(1<n.length)throw Error(re(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=ti(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Qg(t)}function fl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var gA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function QS(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||gA.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function B_(t,e,a){if(e!=null&&typeof e!="object")throw Error(re(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&QS(t,i,n)}else for(var s in e)e.hasOwnProperty(s)&&QS(t,s,e[s])}function V0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tf(t){return yA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ys(){}var e0=null;function q0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zo=null,sl=null;function jS(t){var e=Ml(t);if(e&&(t=e.stateNode)){var a=t[Cn]||null;e:switch(t=e.stateNode,e.type){case"input":if(jg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ii(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Cn]||null;if(!i)throw Error(re(90));jg(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&D_(n)}break e;case"textarea":N_(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&il(t,!!a.multiple,e,!1)}}}var pg=!1;function O_(t,e,a){if(pg)return t(e,a);pg=!0;try{var n=t(e);return n}finally{if(pg=!1,(Zo!==null||sl!==null)&&(Ah(),Zo&&(e=Zo,t=sl,sl=Zo=null,jS(e),t)))for(e=0;e<t.length;e++)jS(t[e])}}function Ju(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Cn]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(re(231,e,typeof a));return a}var bs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),t0=!1;if(bs)try{zo={},Object.defineProperty(zo,"passive",{get:function(){t0=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{t0=!1}var zo,ar=null,W0=null,Af=null;function F_(){if(Af)return Af;var t,e=W0,a=e.length,n,i="value"in ar?ar.value:ar.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Af=i.slice(t,1<n?1-n:void 0)}function wf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ff(){return!0}function $S(){return!1}function Ln(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ff:$S,this.isPropagationStopped=$S,this}return sa(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ff)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ff)},persist:function(){},isPersistent:ff}),e}var fo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gh=Ln(fo),pc=sa({},fo,{view:0,detail:0}),SA=Ln(pc),mg,gg,Lu,xh=sa({},pc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:X0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Lu&&(Lu&&t.type==="mousemove"?(mg=t.screenX-Lu.screenX,gg=t.screenY-Lu.screenY):gg=mg=0,Lu=t),mg)},movementY:function(t){return"movementY"in t?t.movementY:gg}}),ev=Ln(xh),vA=sa({},xh,{dataTransfer:0}),_A=Ln(vA),MA=sa({},pc,{relatedTarget:0}),xg=Ln(MA),bA=sa({},fo,{animationName:0,elapsedTime:0,pseudoElement:0}),CA=Ln(bA),LA=sa({},fo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TA=Ln(LA),AA=sa({},fo,{data:0}),tv=Ln(AA),wA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},EA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function RA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=EA[t])?!!e[t]:!1}function X0(){return RA}var DA=sa({},pc,{key:function(t){if(t.key){var e=wA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=wf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:X0,charCode:function(t){return t.type==="keypress"?wf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),PA=Ln(DA),NA=sa({},xh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),av=Ln(NA),UA=sa({},pc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:X0}),BA=Ln(UA),OA=sa({},fo,{propertyName:0,elapsedTime:0,pseudoElement:0}),FA=Ln(OA),kA=sa({},xh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),zA=Ln(kA),HA=sa({},fo,{newState:0,oldState:0}),GA=Ln(HA),VA=[9,13,27,32],Y0=bs&&"CompositionEvent"in window,Bu=null;bs&&"documentMode"in document&&(Bu=document.documentMode);var qA=bs&&"TextEvent"in window&&!Bu,k_=bs&&(!Y0||Bu&&8<Bu&&11>=Bu),nv=" ",iv=!1;function z_(t,e){switch(t){case"keyup":return VA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function H_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ko=!1;function WA(t,e){switch(t){case"compositionend":return H_(e);case"keypress":return e.which!==32?null:(iv=!0,nv);case"textInput":return t=e.data,t===nv&&iv?null:t;default:return null}}function XA(t,e){if(Ko)return t==="compositionend"||!Y0&&z_(t,e)?(t=F_(),Af=W0=ar=null,Ko=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return k_&&e.locale!=="ko"?null:e.data;default:return null}}var YA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!YA[t.type]:e==="textarea"}function G_(t,e,a,n){Zo?sl?sl.push(n):sl=[n]:Zo=n,e=lh(e,"onChange"),0<e.length&&(a=new gh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Ou=null,Qu=null;function ZA(t){Ob(t,0)}function yh(t){var e=Pu(t);if(D_(e))return t}function rv(t,e){if(t==="change")return e}var V_=!1;bs&&(bs?(pf="oninput"in document,pf||(yg=document.createElement("div"),yg.setAttribute("oninput","return;"),pf=typeof yg.oninput=="function"),hf=pf):hf=!1,V_=hf&&(!document.documentMode||9<document.documentMode));var hf,pf,yg;function ov(){Ou&&(Ou.detachEvent("onpropertychange",q_),Qu=Ou=null)}function q_(t){if(t.propertyName==="value"&&yh(Qu)){var e=[];G_(e,Qu,t,q0(t)),O_(ZA,e)}}function KA(t,e,a){t==="focusin"?(ov(),Ou=e,Qu=a,Ou.attachEvent("onpropertychange",q_)):t==="focusout"&&ov()}function JA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return yh(Qu)}function QA(t,e){if(t==="click")return yh(e)}function jA(t,e){if(t==="input"||t==="change")return yh(e)}function $A(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var qn=typeof Object.is=="function"?Object.is:$A;function ju(t,e){if(qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Kg.call(e,i)||!qn(t[i],e[i]))return!1}return!0}function lv(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function uv(t,e){var a=lv(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=lv(a)}}function W_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?W_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function X_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=qf(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=qf(t.document)}return e}function Z0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var ew=bs&&"documentMode"in document&&11>=document.documentMode,Jo=null,a0=null,Fu=null,n0=!1;function cv(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;n0||Jo==null||Jo!==qf(n)||(n=Jo,"selectionStart"in n&&Z0(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Fu&&ju(Fu,n)||(Fu=n,n=lh(a0,"onSelect"),0<n.length&&(e=new gh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Jo)))}function Kr(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Qo={animationend:Kr("Animation","AnimationEnd"),animationiteration:Kr("Animation","AnimationIteration"),animationstart:Kr("Animation","AnimationStart"),transitionrun:Kr("Transition","TransitionRun"),transitionstart:Kr("Transition","TransitionStart"),transitioncancel:Kr("Transition","TransitionCancel"),transitionend:Kr("Transition","TransitionEnd")},Sg={},Y_={};bs&&(Y_=document.createElement("div").style,"AnimationEvent"in window||(delete Qo.animationend.animation,delete Qo.animationiteration.animation,delete Qo.animationstart.animation),"TransitionEvent"in window||delete Qo.transitionend.transition);function ho(t){if(Sg[t])return Sg[t];if(!Qo[t])return t;var e=Qo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Y_)return Sg[t]=e[a];return t}var Z_=ho("animationend"),K_=ho("animationiteration"),J_=ho("animationstart"),tw=ho("transitionrun"),aw=ho("transitionstart"),nw=ho("transitioncancel"),Q_=ho("transitionend"),j_=new Map,i0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");i0.push("scrollEnd");function Mi(t,e){j_.set(t,e),co(e,[t])}var Wf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ei=[],jo=0,K0=0;function Sh(){for(var t=jo,e=K0=jo=0;e<t;){var a=ei[e];ei[e++]=null;var n=ei[e];ei[e++]=null;var i=ei[e];ei[e++]=null;var s=ei[e];if(ei[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&$_(a,i,s)}}function vh(t,e,a,n){ei[jo++]=t,ei[jo++]=e,ei[jo++]=a,ei[jo++]=n,K0|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function J0(t,e,a,n){return vh(t,e,a,n),Xf(t)}function po(t,e){return vh(t,null,null,e),Xf(t)}function $_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Gn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Xf(t){if(50<Yu)throw Yu=0,L0=null,Error(re(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var $o={};function iw(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fn(t,e,a,n){return new iw(t,e,a,n)}function Q0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function vs(t,e){var a=t.alternate;return a===null?(a=Fn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function eM(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function If(t,e,a,n,i,s){var r=0;if(n=t,typeof t=="function")Q0(t)&&(r=1);else if(typeof t=="string")r=oI(t,a,Vi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Wg:return t=Fn(31,a,e,i),t.elementType=Wg,t.lanes=s,t;case Wo:return to(a.children,i,s,e);case S_:r=8,i|=24;break;case Gg:return t=Fn(12,a,e,i|2),t.elementType=Gg,t.lanes=s,t;case Vg:return t=Fn(13,a,e,i),t.elementType=Vg,t.lanes=s,t;case qg:return t=Fn(19,a,e,i),t.elementType=qg,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case xs:r=10;break e;case v_:r=9;break e;case O0:r=11;break e;case F0:r=14;break e;case Ks:r=16,n=null;break e}r=29,a=Error(re(130,t===null?"null":typeof t,"")),n=null}return e=Fn(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function to(t,e,a,n){return t=Fn(7,t,n,e),t.lanes=a,t}function vg(t,e,a){return t=Fn(6,t,null,e),t.lanes=a,t}function tM(t){var e=Fn(18,null,null,0);return e.stateNode=t,e}function _g(t,e,a){return e=Fn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var dv=new WeakMap;function si(t,e){if(typeof t=="object"&&t!==null){var a=dv.get(t);return a!==void 0?a:(e={value:t,source:e,stack:XS(e)},dv.set(t,e),e)}return{value:t,source:e,stack:XS(e)}}var el=[],tl=0,Yf=null,$u=0,ai=[],ni=0,mr=null,zi=1,Hi="";function ms(t,e){el[tl++]=$u,el[tl++]=Yf,Yf=t,$u=e}function aM(t,e,a){ai[ni++]=zi,ai[ni++]=Hi,ai[ni++]=mr,mr=t;var n=zi;t=Hi;var i=32-Gn(n)-1;n&=~(1<<i),a+=1;var s=32-Gn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,zi=1<<32-Gn(e)+i|a<<i|n,Hi=s+t}else zi=1<<s|a<<i|n,Hi=t}function j0(t){t.return!==null&&(ms(t,1),aM(t,1,0))}function $0(t){for(;t===Yf;)Yf=el[--tl],el[tl]=null,$u=el[--tl],el[tl]=null;for(;t===mr;)mr=ai[--ni],ai[ni]=null,Hi=ai[--ni],ai[ni]=null,zi=ai[--ni],ai[ni]=null}function nM(t,e){ai[ni++]=zi,ai[ni++]=Hi,ai[ni++]=mr,zi=e.id,Hi=e.overflow,mr=t}var Qa=null,ia=null,Rt=!1,or=null,ri=!1,s0=Error(re(519));function gr(t){var e=Error(re(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ec(si(e,t)),s0}function fv(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ja]=t,e[Cn]=n,a){case"dialog":Tt("cancel",e),Tt("close",e);break;case"iframe":case"object":case"embed":Tt("load",e);break;case"video":case"audio":for(a=0;a<ic.length;a++)Tt(ic[a],e);break;case"source":Tt("error",e);break;case"img":case"image":case"link":Tt("error",e),Tt("load",e);break;case"details":Tt("toggle",e);break;case"input":Tt("invalid",e),P_(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Tt("invalid",e);break;case"textarea":Tt("invalid",e),U_(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||kb(e.textContent,a)?(n.popover!=null&&(Tt("beforetoggle",e),Tt("toggle",e)),n.onScroll!=null&&Tt("scroll",e),n.onScrollEnd!=null&&Tt("scrollend",e),n.onClick!=null&&(e.onclick=ys),e=!0):e=!1,e||gr(t,!0)}function hv(t){for(Qa=t.return;Qa;)switch(Qa.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:Qa=Qa.return}}function Ho(t){if(t!==Qa)return!1;if(!Rt)return hv(t),Rt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||E0(t.type,t.memoizedProps)),a=!a),a&&ia&&gr(t),hv(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(317));ia=t_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(317));ia=t_(t)}else e===27?(e=ia,vr(t.type)?(t=N0,N0=null,ia=t):ia=e):ia=Qa?li(t.stateNode.nextSibling):null;return!0}function so(){ia=Qa=null,Rt=!1}function Mg(){var t=or;return t!==null&&(Mn===null?Mn=t:Mn.push.apply(Mn,t),or=null),t}function ec(t){or===null?or=[t]:or.push(t)}var r0=qi(null),mo=null,Ss=null;function Qs(t,e,a){Qt(r0,e._currentValue),e._currentValue=a}function _s(t){t._currentValue=r0.current,qa(r0)}function o0(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function l0(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),o0(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(re(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),o0(r,a,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function bl(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(re(387));if(r=r.memoizedProps,r!==null){var o=i.type;qn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===zf.current){if(r=i.alternate,r===null)throw Error(re(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(rc):t=[rc])}i=i.return}t!==null&&l0(e,t,a,n),e.flags|=262144}function Zf(t){for(t=t.firstContext;t!==null;){if(!qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ro(t){mo=t,Ss=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ja(t){return iM(mo,t)}function mf(t,e){return mo===null&&ro(t),iM(t,e)}function iM(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ss===null){if(t===null)throw Error(re(308));Ss=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ss=Ss.next=e;return a}var sw=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},rw=Ba.unstable_scheduleCallback,ow=Ba.unstable_NormalPriority,La={$$typeof:xs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ex(){return{controller:new sw,data:new Map,refCount:0}}function mc(t){t.refCount--,t.refCount===0&&rw(ow,function(){t.controller.abort()})}var ku=null,u0=0,hl=0,rl=null;function lw(t,e){if(ku===null){var a=ku=[];u0=0,hl=Lx(),rl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return u0++,e.then(pv,pv),e}function pv(){if(--u0===0&&ku!==null){rl!==null&&(rl.status="fulfilled");var t=ku;ku=null,hl=0,rl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function uw(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var mv=rt.S;rt.S=function(t,e){yb=zn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&lw(t,e),mv!==null&&mv(t,e)};var ao=qi(null);function tx(){var t=ao.current;return t!==null?t:Jt.pooledCache}function Ef(t,e){e===null?Qt(ao,ao.current):Qt(ao,e.pool)}function sM(){var t=tx();return t===null?null:{parent:La._currentValue,pool:t}}var Cl=Error(re(460)),ax=Error(re(474)),_h=Error(re(542)),Kf={then:function(){}};function gv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rM(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ys,ys),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,yv(t),t;default:if(typeof e.status=="string")e.then(ys,ys);else{if(t=Jt,t!==null&&100<t.shellSuspendCounter)throw Error(re(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,yv(t),t}throw no=e,Cl}}function jr(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(no=a,Cl):a}}var no=null;function xv(){if(no===null)throw Error(re(459));var t=no;return no=null,t}function yv(t){if(t===Cl||t===_h)throw Error(re(483))}var ol=null,tc=0;function gf(t){var e=tc;return tc+=1,ol===null&&(ol=[]),rM(ol,t,e)}function Tu(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function xf(t,e){throw e.$$typeof===KT?Error(re(525)):(t=Object.prototype.toString.call(e),Error(re(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function oM(t){function e(f,m){if(t){var v=f.deletions;v===null?(f.deletions=[m],f.flags|=16):v.push(m)}}function a(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function n(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function i(f,m){return f=vs(f,m),f.index=0,f.sibling=null,f}function s(f,m,v){return f.index=v,t?(v=f.alternate,v!==null?(v=v.index,v<m?(f.flags|=67108866,m):v):(f.flags|=67108866,m)):(f.flags|=1048576,m)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,m,v,_){return m===null||m.tag!==6?(m=vg(v,f.mode,_),m.return=f,m):(m=i(m,v),m.return=f,m)}function l(f,m,v,_){var T=v.type;return T===Wo?c(f,m,v.props.children,_,v.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ks&&jr(T)===m.type)?(m=i(m,v.props),Tu(m,v),m.return=f,m):(m=If(v.type,v.key,v.props,null,f.mode,_),Tu(m,v),m.return=f,m)}function u(f,m,v,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=_g(v,f.mode,_),m.return=f,m):(m=i(m,v.children||[]),m.return=f,m)}function c(f,m,v,_,T){return m===null||m.tag!==7?(m=to(v,f.mode,_,T),m.return=f,m):(m=i(m,v),m.return=f,m)}function p(f,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=vg(""+m,f.mode,v),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case of:return v=If(m.type,m.key,m.props,null,f.mode,v),Tu(v,m),v.return=f,v;case Ru:return m=_g(m,f.mode,v),m.return=f,m;case Ks:return m=jr(m),p(f,m,v)}if(Du(m)||Cu(m))return m=to(m,f.mode,v,null),m.return=f,m;if(typeof m.then=="function")return p(f,gf(m),v);if(m.$$typeof===xs)return p(f,mf(f,m),v);xf(f,m)}return null}function d(f,m,v,_){var T=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return T!==null?null:o(f,m,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case of:return v.key===T?l(f,m,v,_):null;case Ru:return v.key===T?u(f,m,v,_):null;case Ks:return v=jr(v),d(f,m,v,_)}if(Du(v)||Cu(v))return T!==null?null:c(f,m,v,_,null);if(typeof v.then=="function")return d(f,m,gf(v),_);if(v.$$typeof===xs)return d(f,m,mf(f,v),_);xf(f,v)}return null}function h(f,m,v,_,T){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return f=f.get(v)||null,o(m,f,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case of:return f=f.get(_.key===null?v:_.key)||null,l(m,f,_,T);case Ru:return f=f.get(_.key===null?v:_.key)||null,u(m,f,_,T);case Ks:return _=jr(_),h(f,m,v,_,T)}if(Du(_)||Cu(_))return f=f.get(v)||null,c(m,f,_,T,null);if(typeof _.then=="function")return h(f,m,v,gf(_),T);if(_.$$typeof===xs)return h(f,m,v,mf(m,_),T);xf(m,_)}return null}function x(f,m,v,_){for(var T=null,A=null,y=m,L=m=0,N=null;y!==null&&L<v.length;L++){y.index>L?(N=y,y=null):N=y.sibling;var I=d(f,y,v[L],_);if(I===null){y===null&&(y=N);break}t&&y&&I.alternate===null&&e(f,y),m=s(I,m,L),A===null?T=I:A.sibling=I,A=I,y=N}if(L===v.length)return a(f,y),Rt&&ms(f,L),T;if(y===null){for(;L<v.length;L++)y=p(f,v[L],_),y!==null&&(m=s(y,m,L),A===null?T=y:A.sibling=y,A=y);return Rt&&ms(f,L),T}for(y=n(y);L<v.length;L++)N=h(y,f,L,v[L],_),N!==null&&(t&&N.alternate!==null&&y.delete(N.key===null?L:N.key),m=s(N,m,L),A===null?T=N:A.sibling=N,A=N);return t&&y.forEach(function(k){return e(f,k)}),Rt&&ms(f,L),T}function S(f,m,v,_){if(v==null)throw Error(re(151));for(var T=null,A=null,y=m,L=m=0,N=null,I=v.next();y!==null&&!I.done;L++,I=v.next()){y.index>L?(N=y,y=null):N=y.sibling;var k=d(f,y,I.value,_);if(k===null){y===null&&(y=N);break}t&&y&&k.alternate===null&&e(f,y),m=s(k,m,L),A===null?T=k:A.sibling=k,A=k,y=N}if(I.done)return a(f,y),Rt&&ms(f,L),T;if(y===null){for(;!I.done;L++,I=v.next())I=p(f,I.value,_),I!==null&&(m=s(I,m,L),A===null?T=I:A.sibling=I,A=I);return Rt&&ms(f,L),T}for(y=n(y);!I.done;L++,I=v.next())I=h(y,f,L,I.value,_),I!==null&&(t&&I.alternate!==null&&y.delete(I.key===null?L:I.key),m=s(I,m,L),A===null?T=I:A.sibling=I,A=I);return t&&y.forEach(function(V){return e(f,V)}),Rt&&ms(f,L),T}function g(f,m,v,_){if(typeof v=="object"&&v!==null&&v.type===Wo&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case of:e:{for(var T=v.key;m!==null;){if(m.key===T){if(T=v.type,T===Wo){if(m.tag===7){a(f,m.sibling),_=i(m,v.props.children),_.return=f,f=_;break e}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ks&&jr(T)===m.type){a(f,m.sibling),_=i(m,v.props),Tu(_,v),_.return=f,f=_;break e}a(f,m);break}else e(f,m);m=m.sibling}v.type===Wo?(_=to(v.props.children,f.mode,_,v.key),_.return=f,f=_):(_=If(v.type,v.key,v.props,null,f.mode,_),Tu(_,v),_.return=f,f=_)}return r(f);case Ru:e:{for(T=v.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){a(f,m.sibling),_=i(m,v.children||[]),_.return=f,f=_;break e}else{a(f,m);break}else e(f,m);m=m.sibling}_=_g(v,f.mode,_),_.return=f,f=_}return r(f);case Ks:return v=jr(v),g(f,m,v,_)}if(Du(v))return x(f,m,v,_);if(Cu(v)){if(T=Cu(v),typeof T!="function")throw Error(re(150));return v=T.call(v),S(f,m,v,_)}if(typeof v.then=="function")return g(f,m,gf(v),_);if(v.$$typeof===xs)return g(f,m,mf(f,v),_);xf(f,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(a(f,m.sibling),_=i(m,v),_.return=f,f=_):(a(f,m),_=vg(v,f.mode,_),_.return=f,f=_),r(f)):a(f,m)}return function(f,m,v,_){try{tc=0;var T=g(f,m,v,_);return ol=null,T}catch(y){if(y===Cl||y===_h)throw y;var A=Fn(29,y,null,f.mode);return A.lanes=_,A.return=f,A}}}var oo=oM(!0),lM=oM(!1),Js=!1;function nx(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function c0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function lr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ur(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(Ot&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Xf(t),$_(t,null,a),e}return vh(t,n,e,a),Xf(t)}function zu(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,T_(t,a)}}function bg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var d0=!1;function Hu(){if(d0){var t=rl;if(t!==null)throw t}}function Gu(t,e,a,n){d0=!1;var i=t.updateQueue;Js=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==r&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,c=u=l=null,o=s;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(wt&d)===d:(n&d)===d){d!==0&&d===hl&&(d0=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,S=o;d=e;var g=a;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){p=x.call(g,p,d);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,d=typeof x=="function"?x.call(g,p,d):x,d==null)break e;p=sa({},p,d);break e;case 2:Js=!0}}d=o.callback,d!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=p):c=c.next=h,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);c===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=c,s===null&&(i.shared.lanes=0),yr|=r,t.lanes=r,t.memoizedState=p}}function uM(t,e){if(typeof t!="function")throw Error(re(191,t));t.call(e)}function cM(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)uM(a[t],e)}var pl=qi(null),Jf=qi(0);function Sv(t,e){t=As,Qt(Jf,t),Qt(pl,e),As=t|e.baseLanes}function f0(){Qt(Jf,As),Qt(pl,pl.current)}function ix(){As=Jf.current,qa(pl),qa(Jf)}var Wn=qi(null),oi=null;function js(t){var e=t.alternate;Qt(Sa,Sa.current&1),Qt(Wn,t),oi===null&&(e===null||pl.current!==null||e.memoizedState!==null)&&(oi=t)}function h0(t){Qt(Sa,Sa.current),Qt(Wn,t),oi===null&&(oi=t)}function dM(t){t.tag===22?(Qt(Sa,Sa.current),Qt(Wn,t),oi===null&&(oi=t)):$s(t)}function $s(){Qt(Sa,Sa.current),Qt(Wn,Wn.current)}function On(t){qa(Wn),oi===t&&(oi=null),qa(Sa)}var Sa=qi(0);function Qf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||D0(a)||P0(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Cs=0,pt=null,Xt=null,ba=null,jf=!1,ll=!1,lo=!1,$f=0,ac=0,ul=null,cw=0;function ga(){throw Error(re(321))}function sx(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!qn(t[a],e[a]))return!1;return!0}function rx(t,e,a,n,i,s){return Cs=s,pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rt.H=t===null||t.memoizedState===null?GM:xx,lo=!1,s=a(n,i),lo=!1,ll&&(s=hM(e,a,n,i)),fM(t),s}function fM(t){rt.H=nc;var e=Xt!==null&&Xt.next!==null;if(Cs=0,ba=Xt=pt=null,jf=!1,ac=0,ul=null,e)throw Error(re(300));t===null||Ta||(t=t.dependencies,t!==null&&Zf(t)&&(Ta=!0))}function hM(t,e,a,n){pt=t;var i=0;do{if(ll&&(ul=null),ac=0,ll=!1,25<=i)throw Error(re(301));if(i+=1,ba=Xt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}rt.H=VM,s=e(a,n)}while(ll);return s}function dw(){var t=rt.H,e=t.useState()[0];return e=typeof e.then=="function"?gc(e):e,t=t.useState()[0],(Xt!==null?Xt.memoizedState:null)!==t&&(pt.flags|=1024),e}function ox(){var t=$f!==0;return $f=0,t}function lx(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function ux(t){if(jf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}jf=!1}Cs=0,ba=Xt=pt=null,ll=!1,ac=$f=0,ul=null}function hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ba===null?pt.memoizedState=ba=t:ba=ba.next=t,ba}function va(){if(Xt===null){var t=pt.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var e=ba===null?pt.memoizedState:ba.next;if(e!==null)ba=e,Xt=t;else{if(t===null)throw pt.alternate===null?Error(re(467)):Error(re(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},ba===null?pt.memoizedState=ba=t:ba=ba.next=t}return ba}function Mh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gc(t){var e=ac;return ac+=1,ul===null&&(ul=[]),t=rM(ul,t,e),e=pt,(ba===null?e.memoizedState:ba.next)===null&&(e=e.alternate,rt.H=e===null||e.memoizedState===null?GM:xx),t}function bh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return gc(t);if(t.$$typeof===xs)return ja(t)}throw Error(re(438,String(t)))}function cx(t){var e=null,a=pt.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=pt.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Mh(),pt.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=JT;return e.index++,a}function Ls(t,e){return typeof e=="function"?e(t):e}function Rf(t){var e=va();return dx(e,Xt,t)}function dx(t,e,a){var n=t.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(wt&p)===p:(Cs&p)===p){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===hl&&(c=!0);else if((Cs&d)===d){u=u.next,d===hl&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,pt.lanes|=d,yr|=d;p=u.action,lo&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,pt.lanes|=p,yr|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!qn(s,t.memoizedState)&&(Ta=!0,c&&(a=rl,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Cg(t){var e=va(),a=e.queue;if(a===null)throw Error(re(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);qn(s,e.memoizedState)||(Ta=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function pM(t,e,a){var n=pt,i=va(),s=Rt;if(s){if(a===void 0)throw Error(re(407));a=a()}else a=e();var r=!qn((Xt||i).memoizedState,a);if(r&&(i.memoizedState=a,Ta=!0),i=i.queue,fx(xM.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||ba!==null&&ba.memoizedState.tag&1){if(n.flags|=2048,ml(9,{destroy:void 0},gM.bind(null,n,i,a,e),null),Jt===null)throw Error(re(349));s||(Cs&127)!==0||mM(n,e,a)}return a}function mM(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=pt.updateQueue,e===null?(e=Mh(),pt.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function gM(t,e,a,n){e.value=a,e.getSnapshot=n,yM(e)&&SM(t)}function xM(t,e,a){return a(function(){yM(e)&&SM(t)})}function yM(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!qn(t,a)}catch{return!0}}function SM(t){var e=po(t,2);e!==null&&bn(e,t,2)}function p0(t){var e=hn();if(typeof t=="function"){var a=t;if(t=a(),lo){tr(!0);try{a()}finally{tr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:t},e}function vM(t,e,a,n){return t.baseState=a,dx(t,Xt,typeof n=="function"?n:Ls)}function fw(t,e,a,n,i){if(Lh(t))throw Error(re(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};rt.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,_M(e,s)):(s.next=a.next,e.pending=a.next=s)}}function _M(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=rt.T,r={};rt.T=r;try{var o=a(i,n),l=rt.S;l!==null&&l(r,o),vv(t,e,o)}catch(u){m0(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),rt.T=s}}else try{s=a(i,n),vv(t,e,s)}catch(u){m0(t,e,u)}}function vv(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){_v(t,e,n)},function(n){return m0(t,e,n)}):_v(t,e,a)}function _v(t,e,a){e.status="fulfilled",e.value=a,MM(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,_M(t,a)))}function m0(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,MM(e),e=e.next;while(e!==n)}t.action=null}function MM(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function bM(t,e){return e}function Mv(t,e){if(Rt){var a=Jt.formState;if(a!==null){e:{var n=pt;if(Rt){if(ia){t:{for(var i=ia,s=ri;i.nodeType!==8;){if(!s){i=null;break t}if(i=li(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){ia=li(i.nextSibling),n=i.data==="F!";break e}}gr(n)}n=!1}n&&(e=a[0])}}return a=hn(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bM,lastRenderedState:e},a.queue=n,a=kM.bind(null,pt,n),n.dispatch=a,n=p0(!1),s=gx.bind(null,pt,!1,n.queue),n=hn(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=fw.bind(null,pt,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function bv(t){var e=va();return CM(e,Xt,t)}function CM(t,e,a){if(e=dx(t,e,bM)[0],t=Rf(Ls)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=gc(e)}catch(r){throw r===Cl?_h:r}else n=e;e=va();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(pt.flags|=2048,ml(9,{destroy:void 0},hw.bind(null,i,a),null)),[n,s,t]}function hw(t,e){t.action=e}function Cv(t){var e=va(),a=Xt;if(a!==null)return CM(e,a,t);va(),e=e.memoizedState,a=va();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function ml(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=pt.updateQueue,e===null&&(e=Mh(),pt.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function LM(){return va().memoizedState}function Df(t,e,a,n){var i=hn();pt.flags|=t,i.memoizedState=ml(1|e,{destroy:void 0},a,n===void 0?null:n)}function Ch(t,e,a,n){var i=va();n=n===void 0?null:n;var s=i.memoizedState.inst;Xt!==null&&n!==null&&sx(n,Xt.memoizedState.deps)?i.memoizedState=ml(e,s,a,n):(pt.flags|=t,i.memoizedState=ml(1|e,s,a,n))}function Lv(t,e){Df(8390656,8,t,e)}function fx(t,e){Ch(2048,8,t,e)}function pw(t){pt.flags|=4;var e=pt.updateQueue;if(e===null)e=Mh(),pt.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function TM(t){var e=va().memoizedState;return pw({ref:e,nextImpl:t}),function(){if((Ot&2)!==0)throw Error(re(440));return e.impl.apply(void 0,arguments)}}function AM(t,e){return Ch(4,2,t,e)}function wM(t,e){return Ch(4,4,t,e)}function IM(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function EM(t,e,a){a=a!=null?a.concat([t]):null,Ch(4,4,IM.bind(null,e,t),a)}function hx(){}function RM(t,e){var a=va();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&sx(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function DM(t,e){var a=va();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&sx(e,n[1]))return n[0];if(n=t(),lo){tr(!0);try{t()}finally{tr(!1)}}return a.memoizedState=[n,e],n}function px(t,e,a){return a===void 0||(Cs&1073741824)!==0&&(wt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=vb(),pt.lanes|=t,yr|=t,a)}function PM(t,e,a,n){return qn(a,e)?a:pl.current!==null?(t=px(t,a,n),qn(t,e)||(Ta=!0),t):(Cs&42)===0||(Cs&1073741824)!==0&&(wt&261930)===0?(Ta=!0,t.memoizedState=a):(t=vb(),pt.lanes|=t,yr|=t,e)}function NM(t,e,a,n,i){var s=Ft.p;Ft.p=s!==0&&8>s?s:8;var r=rt.T,o={};rt.T=o,gx(t,!1,e,a);try{var l=i(),u=rt.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=uw(l,n);Vu(t,e,c,Vn(t))}else Vu(t,e,n,Vn(t))}catch(p){Vu(t,e,{then:function(){},status:"rejected",reason:p},Vn())}finally{Ft.p=s,r!==null&&o.types!==null&&(r.types=o.types),rt.T=r}}function mw(){}function g0(t,e,a,n){if(t.tag!==5)throw Error(re(476));var i=UM(t).queue;NM(t,i,e,eo,a===null?mw:function(){return BM(t),a(n)})}function UM(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:eo,baseState:eo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:eo},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function BM(t){var e=UM(t);e.next===null&&(e=t.alternate.memoizedState),Vu(t,e.next.queue,{},Vn())}function mx(){return ja(rc)}function OM(){return va().memoizedState}function FM(){return va().memoizedState}function gw(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Vn();t=lr(a);var n=ur(e,t,a);n!==null&&(bn(n,e,a),zu(n,e,a)),e={cache:ex()},t.payload=e;return}e=e.return}}function xw(t,e,a){var n=Vn();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Lh(t)?zM(e,a):(a=J0(t,e,a,n),a!==null&&(bn(a,t,n),HM(a,e,n)))}function kM(t,e,a){var n=Vn();Vu(t,e,a,n)}function Vu(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Lh(t))zM(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,qn(o,r))return vh(t,e,i,0),Jt===null&&Sh(),!1}catch{}if(a=J0(t,e,i,n),a!==null)return bn(a,t,n),HM(a,e,n),!0}return!1}function gx(t,e,a,n){if(n={lane:2,revertLane:Lx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Lh(t)){if(e)throw Error(re(479))}else e=J0(t,a,n,2),e!==null&&bn(e,t,2)}function Lh(t){var e=t.alternate;return t===pt||e!==null&&e===pt}function zM(t,e){ll=jf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function HM(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,T_(t,a)}}var nc={readContext:ja,use:bh,useCallback:ga,useContext:ga,useEffect:ga,useImperativeHandle:ga,useLayoutEffect:ga,useInsertionEffect:ga,useMemo:ga,useReducer:ga,useRef:ga,useState:ga,useDebugValue:ga,useDeferredValue:ga,useTransition:ga,useSyncExternalStore:ga,useId:ga,useHostTransitionStatus:ga,useFormState:ga,useActionState:ga,useOptimistic:ga,useMemoCache:ga,useCacheRefresh:ga};nc.useEffectEvent=ga;var GM={readContext:ja,use:bh,useCallback:function(t,e){return hn().memoizedState=[t,e===void 0?null:e],t},useContext:ja,useEffect:Lv,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Df(4194308,4,IM.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Df(4194308,4,t,e)},useInsertionEffect:function(t,e){Df(4,2,t,e)},useMemo:function(t,e){var a=hn();e=e===void 0?null:e;var n=t();if(lo){tr(!0);try{t()}finally{tr(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=hn();if(a!==void 0){var i=a(e);if(lo){tr(!0);try{a(e)}finally{tr(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=xw.bind(null,pt,t),[n.memoizedState,t]},useRef:function(t){var e=hn();return t={current:t},e.memoizedState=t},useState:function(t){t=p0(t);var e=t.queue,a=kM.bind(null,pt,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:hx,useDeferredValue:function(t,e){var a=hn();return px(a,t,e)},useTransition:function(){var t=p0(!1);return t=NM.bind(null,pt,t.queue,!0,!1),hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=pt,i=hn();if(Rt){if(a===void 0)throw Error(re(407));a=a()}else{if(a=e(),Jt===null)throw Error(re(349));(wt&127)!==0||mM(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,Lv(xM.bind(null,n,s,t),[t]),n.flags|=2048,ml(9,{destroy:void 0},gM.bind(null,n,s,a,e),null),a},useId:function(){var t=hn(),e=Jt.identifierPrefix;if(Rt){var a=Hi,n=zi;a=(n&~(1<<32-Gn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=$f++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=cw++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:mx,useFormState:Mv,useActionState:Mv,useOptimistic:function(t){var e=hn();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=gx.bind(null,pt,!0,a),a.dispatch=e,[t,e]},useMemoCache:cx,useCacheRefresh:function(){return hn().memoizedState=gw.bind(null,pt)},useEffectEvent:function(t){var e=hn(),a={impl:t};return e.memoizedState=a,function(){if((Ot&2)!==0)throw Error(re(440));return a.impl.apply(void 0,arguments)}}},xx={readContext:ja,use:bh,useCallback:RM,useContext:ja,useEffect:fx,useImperativeHandle:EM,useInsertionEffect:AM,useLayoutEffect:wM,useMemo:DM,useReducer:Rf,useRef:LM,useState:function(){return Rf(Ls)},useDebugValue:hx,useDeferredValue:function(t,e){var a=va();return PM(a,Xt.memoizedState,t,e)},useTransition:function(){var t=Rf(Ls)[0],e=va().memoizedState;return[typeof t=="boolean"?t:gc(t),e]},useSyncExternalStore:pM,useId:OM,useHostTransitionStatus:mx,useFormState:bv,useActionState:bv,useOptimistic:function(t,e){var a=va();return vM(a,Xt,t,e)},useMemoCache:cx,useCacheRefresh:FM};xx.useEffectEvent=TM;var VM={readContext:ja,use:bh,useCallback:RM,useContext:ja,useEffect:fx,useImperativeHandle:EM,useInsertionEffect:AM,useLayoutEffect:wM,useMemo:DM,useReducer:Cg,useRef:LM,useState:function(){return Cg(Ls)},useDebugValue:hx,useDeferredValue:function(t,e){var a=va();return Xt===null?px(a,t,e):PM(a,Xt.memoizedState,t,e)},useTransition:function(){var t=Cg(Ls)[0],e=va().memoizedState;return[typeof t=="boolean"?t:gc(t),e]},useSyncExternalStore:pM,useId:OM,useHostTransitionStatus:mx,useFormState:Cv,useActionState:Cv,useOptimistic:function(t,e){var a=va();return Xt!==null?vM(a,Xt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:cx,useCacheRefresh:FM};VM.useEffectEvent=TM;function Lg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:sa({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var x0={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Vn(),i=lr(n);i.payload=e,a!=null&&(i.callback=a),e=ur(t,i,n),e!==null&&(bn(e,t,n),zu(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Vn(),i=lr(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=ur(t,i,n),e!==null&&(bn(e,t,n),zu(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Vn(),n=lr(a);n.tag=2,e!=null&&(n.callback=e),e=ur(t,n,a),e!==null&&(bn(e,t,a),zu(e,t,a))}};function Tv(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!ju(a,n)||!ju(i,s):!0}function Av(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&x0.enqueueReplaceState(e,e.state,null)}function uo(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=sa({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function qM(t){Wf(t)}function WM(t){console.error(t)}function XM(t){Wf(t)}function eh(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function wv(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function y0(t,e,a){return a=lr(a),a.tag=3,a.payload={element:null},a.callback=function(){eh(t,e)},a}function YM(t){return t=lr(t),t.tag=3,t}function ZM(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){wv(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){wv(e,a,n),typeof i!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function yw(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&bl(e,a,i,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:return oi===null?sh():a.alternate===null&&xa===0&&(xa=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Kf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Bg(t,n,i)),!1;case 22:return a.flags|=65536,n===Kf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Bg(t,n,i)),!1}throw Error(re(435,a.tag))}return Bg(t,n,i),sh(),!1}if(Rt)return e=Wn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==s0&&(t=Error(re(422),{cause:n}),ec(si(t,a)))):(n!==s0&&(e=Error(re(423),{cause:n}),ec(si(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=si(n,a),i=y0(t.stateNode,n,i),bg(t,i),xa!==4&&(xa=2)),!1;var s=Error(re(520),{cause:n});if(s=si(s,a),Xu===null?Xu=[s]:Xu.push(s),xa!==4&&(xa=2),e===null)return!0;n=si(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=y0(a.stateNode,n,t),bg(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(cr===null||!cr.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=YM(i),ZM(i,t,a,n),bg(a,i),!1}a=a.return}while(a!==null);return!1}var yx=Error(re(461)),Ta=!1;function Ka(t,e,a,n){e.child=t===null?lM(e,null,a,n):oo(e,t.child,a,n)}function Iv(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return ro(e),n=rx(t,e,a,r,s,i),o=ox(),t!==null&&!Ta?(lx(t,e,i),Ts(t,e,i)):(Rt&&o&&j0(e),e.flags|=1,Ka(t,e,n,i),e.child)}function Ev(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Q0(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,KM(t,e,s,n,i)):(t=If(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Sx(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:ju,a(r,n)&&t.ref===e.ref)return Ts(t,e,i)}return e.flags|=1,t=vs(s,n),t.ref=e.ref,t.return=e,e.child=t}function KM(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(ju(s,n)&&t.ref===e.ref)if(Ta=!1,e.pendingProps=n=s,Sx(t,i))(t.flags&131072)!==0&&(Ta=!0);else return e.lanes=t.lanes,Ts(t,e,i)}return S0(t,e,a,n,i)}function JM(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return Rv(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ef(e,s!==null?s.cachePool:null),s!==null?Sv(e,s):f0(),dM(e);else return n=e.lanes=536870912,Rv(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(Ef(e,s.cachePool),Sv(e,s),$s(e),e.memoizedState=null):(t!==null&&Ef(e,null),f0(),$s(e));return Ka(t,e,i,a),e.child}function Nu(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Rv(t,e,a,n,i){var s=tx();return s=s===null?null:{parent:La._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&Ef(e,null),f0(),dM(e),t!==null&&bl(t,e,n,!0),e.childLanes=i,null}function Pf(t,e){return e=th({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Dv(t,e,a){return oo(e,t.child,null,a),t=Pf(e,e.pendingProps),t.flags|=2,On(e),e.memoizedState=null,t}function Sw(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Rt){if(n.mode==="hidden")return t=Pf(e,n),e.lanes=536870912,Nu(null,t);if(h0(e),(t=ia)?(t=Gb(t,ri),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:mr!==null?{id:zi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=tM(t),a.return=e,e.child=a,Qa=e,ia=null)):t=null,t===null)throw gr(e);return e.lanes=536870912,null}return Pf(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(h0(e),i)if(e.flags&256)e.flags&=-257,e=Dv(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(re(558));else if(Ta||bl(t,e,a,!1),i=(a&t.childLanes)!==0,Ta||i){if(n=Jt,n!==null&&(r=A_(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,po(t,r),bn(n,t,r),yx;sh(),e=Dv(t,e,a)}else t=s.treeContext,ia=li(r.nextSibling),Qa=e,Rt=!0,or=null,ri=!1,t!==null&&nM(e,t),e=Pf(e,n),e.flags|=4096;return e}return t=vs(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Nf(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(re(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function S0(t,e,a,n,i){return ro(e),a=rx(t,e,a,n,void 0,i),n=ox(),t!==null&&!Ta?(lx(t,e,i),Ts(t,e,i)):(Rt&&n&&j0(e),e.flags|=1,Ka(t,e,a,i),e.child)}function Pv(t,e,a,n,i,s){return ro(e),e.updateQueue=null,a=hM(e,n,a,i),fM(t),n=ox(),t!==null&&!Ta?(lx(t,e,s),Ts(t,e,s)):(Rt&&n&&j0(e),e.flags|=1,Ka(t,e,a,s),e.child)}function Nv(t,e,a,n,i){if(ro(e),e.stateNode===null){var s=$o,r=a.contextType;typeof r=="object"&&r!==null&&(s=ja(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=x0,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},nx(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?ja(r):$o,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Lg(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&x0.enqueueReplaceState(s,s.state,null),Gu(e,n,s,i),Hu(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=uo(a,o);s.props=l;var u=s.context,c=a.contextType;r=$o,typeof c=="object"&&c!==null&&(r=ja(c));var p=a.getDerivedStateFromProps;c=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&Av(e,s,n,r),Js=!1;var d=e.memoizedState;s.state=d,Gu(e,n,s,i),Hu(),u=e.memoizedState,o||d!==u||Js?(typeof p=="function"&&(Lg(e,a,p,n),u=e.memoizedState),(l=Js||Tv(e,a,l,n,d,u,r))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,c0(t,e),r=e.memoizedProps,c=uo(a,r),s.props=c,p=e.pendingProps,d=s.context,u=a.contextType,l=$o,typeof u=="object"&&u!==null&&(l=ja(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||d!==l)&&Av(e,s,n,l),Js=!1,d=e.memoizedState,s.state=d,Gu(e,n,s,i),Hu();var h=e.memoizedState;r!==p||d!==h||Js||t!==null&&t.dependencies!==null&&Zf(t.dependencies)?(typeof o=="function"&&(Lg(e,a,o,n),h=e.memoizedState),(c=Js||Tv(e,a,c,n,d,h,l)||t!==null&&t.dependencies!==null&&Zf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=c):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Nf(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=oo(e,t.child,null,i),e.child=oo(e,null,a,i)):Ka(t,e,a,i),e.memoizedState=s.state,t=e.child):t=Ts(t,e,i),t}function Uv(t,e,a,n){return so(),e.flags|=256,Ka(t,e,a,n),e.child}var Tg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ag(t){return{baseLanes:t,cachePool:sM()}}function wg(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=kn),t}function QM(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Sa.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Rt){if(i?js(e):$s(e),(t=ia)?(t=Gb(t,ri),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:mr!==null?{id:zi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=tM(t),a.return=e,e.child=a,Qa=e,ia=null)):t=null,t===null)throw gr(e);return P0(t)?e.lanes=32:e.lanes=536870912,null}var o=n.children;return n=n.fallback,i?($s(e),i=e.mode,o=th({mode:"hidden",children:o},i),n=to(n,i,a,null),o.return=e,n.return=e,o.sibling=n,e.child=o,n=e.child,n.memoizedState=Ag(a),n.childLanes=wg(t,r,a),e.memoizedState=Tg,Nu(null,n)):(js(e),v0(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(js(e),e.flags&=-257,e=Ig(t,e,a)):e.memoizedState!==null?($s(e),e.child=t.child,e.flags|=128,e=null):($s(e),o=n.fallback,i=e.mode,n=th({mode:"visible",children:n.children},i),o=to(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,oo(e,t.child,null,a),n=e.child,n.memoizedState=Ag(a),n.childLanes=wg(t,r,a),e.memoizedState=Tg,e=Nu(null,n));else if(js(e),P0(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,n=Error(re(419)),n.stack="",n.digest=r,ec({value:n,source:null,stack:null}),e=Ig(t,e,a)}else if(Ta||bl(t,e,a,!1),r=(a&t.childLanes)!==0,Ta||r){if(r=Jt,r!==null&&(n=A_(r,a),n!==0&&n!==l.retryLane))throw l.retryLane=n,po(t,n),bn(r,t,n),yx;D0(o)||sh(),e=Ig(t,e,a)}else D0(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,ia=li(o.nextSibling),Qa=e,Rt=!0,or=null,ri=!1,t!==null&&nM(e,t),e=v0(e,n.children),e.flags|=4096);return e}return i?($s(e),o=n.fallback,i=e.mode,l=t.child,u=l.sibling,n=vs(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=vs(u,o):(o=to(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,Nu(null,n),n=e.child,o=t.child.memoizedState,o===null?o=Ag(a):(i=o.cachePool,i!==null?(l=La._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=sM(),o={baseLanes:o.baseLanes|a,cachePool:i}),n.memoizedState=o,n.childLanes=wg(t,r,a),e.memoizedState=Tg,Nu(t.child,n)):(js(e),a=t.child,t=a.sibling,a=vs(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function v0(t,e){return e=th({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function th(t,e){return t=Fn(22,t,null,e),t.lanes=0,t}function Ig(t,e,a){return oo(e,t.child,null,a),t=v0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Bv(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),o0(t.return,e,a)}function Eg(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function jM(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Sa.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Qt(Sa,r),Ka(t,e,n,a),n=Rt?$u:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bv(t,a,e);else if(t.tag===19)Bv(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(a=e.child,i=null;a!==null;)t=a.alternate,t!==null&&Qf(t)===null&&(i=a),a=a.sibling;a=i,a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Eg(e,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Qf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Eg(e,!0,a,null,s,n);break;case"together":Eg(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function Ts(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),yr|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(bl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(re(153));if(e.child!==null){for(t=e.child,a=vs(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=vs(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Sx(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Zf(t)))}function vw(t,e,a){switch(e.tag){case 3:Hf(e,e.stateNode.containerInfo),Qs(e,La,t.memoizedState.cache),so();break;case 27:case 5:Zg(e);break;case 4:Hf(e,e.stateNode.containerInfo);break;case 10:Qs(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,h0(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(js(e),e.flags|=128,null):(a&e.child.childLanes)!==0?QM(t,e,a):(js(e),t=Ts(t,e,a),t!==null?t.sibling:null);js(e);break;case 19:var i=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(bl(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return jM(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Qt(Sa,Sa.current),n)break;return null;case 22:return e.lanes=0,JM(t,e,a,e.pendingProps);case 24:Qs(e,La,t.memoizedState.cache)}return Ts(t,e,a)}function $M(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Ta=!0;else{if(!Sx(t,a)&&(e.flags&128)===0)return Ta=!1,vw(t,e,a);Ta=(t.flags&131072)!==0}else Ta=!1,Rt&&(e.flags&1048576)!==0&&aM(e,$u,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=jr(e.elementType),e.type=t,typeof t=="function")Q0(t)?(n=uo(t,n),e.tag=1,e=Nv(null,e,t,n,a)):(e.tag=0,e=S0(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===O0){e.tag=11,e=Iv(null,e,t,n,a);break e}else if(i===F0){e.tag=14,e=Ev(null,e,t,n,a);break e}}throw e=Xg(t)||t,Error(re(306,e,""))}}return e;case 0:return S0(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=uo(n,e.pendingProps),Nv(t,e,n,i,a);case 3:e:{if(Hf(e,e.stateNode.containerInfo),t===null)throw Error(re(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,c0(t,e),Gu(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Qs(e,La,n),n!==s.cache&&l0(e,[La],a,!0),Hu(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=Uv(t,e,n,a);break e}else if(n!==i){i=si(Error(re(424)),e),ec(i),e=Uv(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ia=li(t.firstChild),Qa=e,Rt=!0,or=null,ri=!0,a=lM(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(so(),n===i){e=Ts(t,e,a);break e}Ka(t,e,n,a)}e=e.child}return e;case 26:return Nf(t,e),t===null?(a=i_(e.type,null,e.pendingProps,null))?e.memoizedState=a:Rt||(a=e.type,t=e.pendingProps,n=uh(rr.current).createElement(a),n[Ja]=e,n[Cn]=t,$a(n,a,t),Va(n),e.stateNode=n):e.memoizedState=i_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Zg(e),t===null&&Rt&&(n=e.stateNode=Vb(e.type,e.pendingProps,rr.current),Qa=e,ri=!0,i=ia,vr(e.type)?(N0=i,ia=li(n.firstChild)):ia=i),Ka(t,e,e.pendingProps.children,a),Nf(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Rt&&((i=n=ia)&&(n=Zw(n,e.type,e.pendingProps,ri),n!==null?(e.stateNode=n,Qa=e,ia=li(n.firstChild),ri=!1,i=!0):i=!1),i||gr(e)),Zg(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,E0(i,s)?n=null:r!==null&&E0(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=rx(t,e,dw,null,null,a),rc._currentValue=i),Nf(t,e),Ka(t,e,n,a),e.child;case 6:return t===null&&Rt&&((t=a=ia)&&(a=Kw(a,e.pendingProps,ri),a!==null?(e.stateNode=a,Qa=e,ia=null,t=!0):t=!1),t||gr(e)),null;case 13:return QM(t,e,a);case 4:return Hf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=oo(e,null,n,a):Ka(t,e,n,a),e.child;case 11:return Iv(t,e,e.type,e.pendingProps,a);case 7:return Ka(t,e,e.pendingProps,a),e.child;case 8:return Ka(t,e,e.pendingProps.children,a),e.child;case 12:return Ka(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Qs(e,e.type,n.value),Ka(t,e,n.children,a),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,ro(e),i=ja(i),n=n(i),e.flags|=1,Ka(t,e,n,a),e.child;case 14:return Ev(t,e,e.type,e.pendingProps,a);case 15:return KM(t,e,e.type,e.pendingProps,a);case 19:return jM(t,e,a);case 31:return Sw(t,e,a);case 22:return JM(t,e,a,e.pendingProps);case 24:return ro(e),n=ja(La),t===null?(i=tx(),i===null&&(i=Jt,s=ex(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},nx(e),Qs(e,La,i)):((t.lanes&a)!==0&&(c0(t,e),Gu(e,null,null,a),Hu()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Qs(e,La,n)):(n=s.cache,Qs(e,La,n),n!==i.cache&&l0(e,[La],a,!0))),Ka(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(re(156,e.tag))}function ds(t){t.flags|=4}function Rg(t,e,a,n,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(bb())t.flags|=8192;else throw no=Kf,ax}else t.flags&=-16777217}function Ov(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Xb(e))if(bb())t.flags|=8192;else throw no=Kf,ax}function yf(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?C_():536870912,t.lanes|=e,gl|=e)}function Au(t,e){if(!Rt)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function na(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function _w(t,e,a){var n=e.pendingProps;switch($0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return na(e),null;case 1:return na(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),_s(La),cl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ho(e)?ds(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Mg())),na(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ds(e),s!==null?(na(e),Ov(e,s)):(na(e),Rg(e,i,null,n,a))):s?s!==t.memoizedState?(ds(e),na(e),Ov(e,s)):(na(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ds(e),na(e),Rg(e,i,t,n,a)),null;case 27:if(Gf(e),a=rr.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ds(e);else{if(!n){if(e.stateNode===null)throw Error(re(166));return na(e),null}t=Vi.current,Ho(e)?fv(e,t):(t=Vb(i,n,a),e.stateNode=t,ds(e))}return na(e),null;case 5:if(Gf(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ds(e);else{if(!n){if(e.stateNode===null)throw Error(re(166));return na(e),null}if(s=Vi.current,Ho(e))fv(e,s);else{var r=uh(rr.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[Ja]=e,s[Cn]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch($a(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ds(e)}}return na(e),Rg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ds(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(re(166));if(t=rr.current,Ho(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=Qa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[Ja]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||kb(t.nodeValue,a)),t||gr(e,!0)}else t=uh(t).createTextNode(n),t[Ja]=e,e.stateNode=t}return na(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ho(e),a!==null){if(t===null){if(!n)throw Error(re(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(557));t[Ja]=e}else so(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;na(e),t=!1}else a=Mg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(On(e),e):(On(e),null);if((e.flags&128)!==0)throw Error(re(558))}return na(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Ho(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(re(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(re(317));i[Ja]=e}else so(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;na(e),i=!1}else i=Mg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(On(e),e):(On(e),null)}return On(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),yf(e,e.updateQueue),na(e),null);case 4:return cl(),t===null&&Tx(e.stateNode.containerInfo),na(e),null;case 10:return _s(e.type),na(e),null;case 19:if(qa(Sa),n=e.memoizedState,n===null)return na(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)Au(n,!1);else{if(xa!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Qf(t),s!==null){for(e.flags|=128,Au(n,!1),t=s.updateQueue,e.updateQueue=t,yf(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)eM(a,t),a=a.sibling;return Qt(Sa,Sa.current&1|2),Rt&&ms(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&zn()>nh&&(e.flags|=128,i=!0,Au(n,!1),e.lanes=4194304)}else{if(!i)if(t=Qf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,yf(e,t),Au(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!Rt)return na(e),null}else 2*zn()-n.renderingStartTime>nh&&a!==536870912&&(e.flags|=128,i=!0,Au(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=zn(),t.sibling=null,a=Sa.current,Qt(Sa,i?a&1|2:a&1),Rt&&ms(e,n.treeForkCount),t):(na(e),null);case 22:case 23:return On(e),ix(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(na(e),e.subtreeFlags&6&&(e.flags|=8192)):na(e),a=e.updateQueue,a!==null&&yf(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&qa(ao),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),_s(La),na(e),null;case 25:return null;case 30:return null}throw Error(re(156,e.tag))}function Mw(t,e){switch($0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _s(La),cl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Gf(e),null;case 31:if(e.memoizedState!==null){if(On(e),e.alternate===null)throw Error(re(340));so()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(On(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(re(340));so()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return qa(Sa),null;case 4:return cl(),null;case 10:return _s(e.type),null;case 22:case 23:return On(e),ix(),t!==null&&qa(ao),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return _s(La),null;case 25:return null;default:return null}}function eb(t,e){switch($0(e),e.tag){case 3:_s(La),cl();break;case 26:case 27:case 5:Gf(e);break;case 4:cl();break;case 31:e.memoizedState!==null&&On(e);break;case 13:On(e);break;case 19:qa(Sa);break;case 10:_s(e.type);break;case 22:case 23:On(e),ix(),t!==null&&qa(ao);break;case 24:_s(La)}}function xc(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){qt(e,e.return,o)}}function xr(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(c){qt(i,l,c)}}}n=n.next}while(n!==s)}}catch(c){qt(e,e.return,c)}}function tb(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{cM(e,a)}catch(n){qt(t,t.return,n)}}}function ab(t,e,a){a.props=uo(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){qt(t,e,n)}}function qu(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(i){qt(t,e,i)}}function Gi(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){qt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){qt(t,e,i)}else a.current=null}function nb(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){qt(t,t.return,i)}}function Dg(t,e,a){try{var n=t.stateNode;Gw(n,t.type,a,e),n[Cn]=e}catch(i){qt(t,t.return,i)}}function ib(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&vr(t.type)||t.tag===4}function Pg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ib(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&vr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _0(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ys));else if(n!==4&&(n===27&&vr(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(_0(t,e,a),t=t.sibling;t!==null;)_0(t,e,a),t=t.sibling}function ah(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&vr(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(ah(t,e,a),t=t.sibling;t!==null;)ah(t,e,a),t=t.sibling}function sb(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);$a(e,n,a),e[Ja]=t,e[Cn]=a}catch(s){qt(t,t.return,s)}}var gs=!1,Ca=!1,Ng=!1,Fv=typeof WeakSet=="function"?WeakSet:Set,Ga=null;function bw(t,e){if(t=t.containerInfo,w0=hh,t=X_(t),Z0(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,o=-1,l=-1,u=0,c=0,p=t,d=null;t:for(;;){for(var h;p!==a||i!==0&&p.nodeType!==3||(o=r+i),p!==s||n!==0&&p.nodeType!==3||(l=r+n),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)d=p,p=h;for(;;){if(p===t)break t;if(d===a&&++u===i&&(o=r),d===s&&++c===n&&(l=r),(h=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=h}a=o===-1||l===-1?null:{start:o,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(I0={focusedElem:t,selectionRange:a},hh=!1,Ga=e;Ga!==null;)if(e=Ga,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ga=t;else for(;Ga!==null;){switch(e=Ga,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)i=t[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,a=e,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var x=uo(a.type,i);t=n.getSnapshotBeforeUpdate(x,s),n.__reactInternalSnapshotBeforeUpdate=t}catch(S){qt(a,a.return,S)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)R0(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":R0(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(re(163))}if(t=e.sibling,t!==null){t.return=e.return,Ga=t;break}Ga=e.return}}function rb(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:hs(t,a),n&4&&xc(5,a);break;case 1:if(hs(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){qt(a,a.return,r)}else{var i=uo(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){qt(a,a.return,r)}}n&64&&tb(a),n&512&&qu(a,a.return);break;case 3:if(hs(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{cM(t,e)}catch(r){qt(a,a.return,r)}}break;case 27:e===null&&n&4&&sb(a);case 26:case 5:hs(t,a),e===null&&n&4&&nb(a),n&512&&qu(a,a.return);break;case 12:hs(t,a);break;case 31:hs(t,a),n&4&&ub(t,a);break;case 13:hs(t,a),n&4&&cb(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Dw.bind(null,a),Jw(t,a))));break;case 22:if(n=a.memoizedState!==null||gs,!n){e=e!==null&&e.memoizedState!==null||Ca,i=gs;var s=Ca;gs=n,(Ca=e)&&!s?ps(t,a,(a.subtreeFlags&8772)!==0):hs(t,a),gs=i,Ca=s}break;case 30:break;default:hs(t,a)}}function ob(t){var e=t.alternate;e!==null&&(t.alternate=null,ob(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&G0(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ca=null,_n=!1;function fs(t,e,a){for(a=a.child;a!==null;)lb(t,e,a),a=a.sibling}function lb(t,e,a){if(Hn&&typeof Hn.onCommitFiberUnmount=="function")try{Hn.onCommitFiberUnmount(cc,a)}catch{}switch(a.tag){case 26:Ca||Gi(a,e),fs(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ca||Gi(a,e);var n=ca,i=_n;vr(a.type)&&(ca=a.stateNode,_n=!1),fs(t,e,a),Zu(a.stateNode),ca=n,_n=i;break;case 5:Ca||Gi(a,e);case 6:if(n=ca,i=_n,ca=null,fs(t,e,a),ca=n,_n=i,ca!==null)if(_n)try{(ca.nodeType===9?ca.body:ca.nodeName==="HTML"?ca.ownerDocument.body:ca).removeChild(a.stateNode)}catch(s){qt(a,e,s)}else try{ca.removeChild(a.stateNode)}catch(s){qt(a,e,s)}break;case 18:ca!==null&&(_n?(t=ca,$v(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vl(t)):$v(ca,a.stateNode));break;case 4:n=ca,i=_n,ca=a.stateNode.containerInfo,_n=!0,fs(t,e,a),ca=n,_n=i;break;case 0:case 11:case 14:case 15:xr(2,a,e),Ca||xr(4,a,e),fs(t,e,a);break;case 1:Ca||(Gi(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&ab(a,e,n)),fs(t,e,a);break;case 21:fs(t,e,a);break;case 22:Ca=(n=Ca)||a.memoizedState!==null,fs(t,e,a),Ca=n;break;default:fs(t,e,a)}}function ub(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vl(t)}catch(a){qt(e,e.return,a)}}}function cb(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vl(t)}catch(a){qt(e,e.return,a)}}function Cw(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Fv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Fv),e;default:throw Error(re(435,t.tag))}}function Sf(t,e){var a=Cw(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=Pw.bind(null,t,n);n.then(i,i)}})}function Sn(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(vr(o.type)){ca=o.stateNode,_n=!1;break e}break;case 5:ca=o.stateNode,_n=!1;break e;case 3:case 4:ca=o.stateNode.containerInfo,_n=!0;break e}o=o.return}if(ca===null)throw Error(re(160));lb(s,r,i),ca=null,_n=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)db(e,t),e=e.sibling}var _i=null;function db(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Sn(e,t),vn(t),n&4&&(xr(3,t,t.return),xc(3,t),xr(5,t,t.return));break;case 1:Sn(e,t),vn(t),n&512&&(Ca||a===null||Gi(a,a.return)),n&64&&gs&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=_i;if(Sn(e,t),vn(t),n&512&&(Ca||a===null||Gi(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[hc]||s[Ja]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),$a(s,n,a),s[Ja]=t,Va(s),n=s;break e;case"link":var r=r_("link","href",i).get(n+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break t}}s=i.createElement(n),$a(s,n,a),i.head.appendChild(s);break;case"meta":if(r=r_("meta","content",i).get(n+(a.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break t}}s=i.createElement(n),$a(s,n,a),i.head.appendChild(s);break;default:throw Error(re(468,n))}s[Ja]=t,Va(s),n=s}t.stateNode=n}else o_(i,t.type,t.stateNode);else t.stateNode=s_(i,n,t.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?o_(i,t.type,t.stateNode):s_(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Dg(t,t.memoizedProps,a.memoizedProps)}break;case 27:Sn(e,t),vn(t),n&512&&(Ca||a===null||Gi(a,a.return)),a!==null&&n&4&&Dg(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Sn(e,t),vn(t),n&512&&(Ca||a===null||Gi(a,a.return)),t.flags&32){i=t.stateNode;try{fl(i,"")}catch(x){qt(t,t.return,x)}}n&4&&t.stateNode!=null&&(i=t.memoizedProps,Dg(t,i,a!==null?a.memoizedProps:i)),n&1024&&(Ng=!0);break;case 6:if(Sn(e,t),vn(t),n&4){if(t.stateNode===null)throw Error(re(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(x){qt(t,t.return,x)}}break;case 3:if(Of=null,i=_i,_i=ch(e.containerInfo),Sn(e,t),_i=i,vn(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{vl(e.containerInfo)}catch(x){qt(t,t.return,x)}Ng&&(Ng=!1,fb(t));break;case 4:n=_i,_i=ch(t.stateNode.containerInfo),Sn(e,t),vn(t),_i=n;break;case 12:Sn(e,t),vn(t);break;case 31:Sn(e,t),vn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sf(t,n)));break;case 13:Sn(e,t),vn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Th=zn()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sf(t,n)));break;case 22:i=t.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=gs,c=Ca;if(gs=u||i,Ca=c||l,Sn(e,t),Ca=c,gs=u,vn(t),n&8192)e:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(a===null||l||gs||Ca||$r(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){l=a=e;try{if(s=l.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,d=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(x){qt(l,l.return,x)}}}else if(e.tag===6){if(a===null){l=e;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(x){qt(l,l.return,x)}}}else if(e.tag===18){if(a===null){l=e;try{var h=l.stateNode;i?e_(h,!0):e_(l.stateNode,!1)}catch(x){qt(l,l.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Sf(t,a))));break;case 19:Sn(e,t),vn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sf(t,n)));break;case 30:break;case 21:break;default:Sn(e,t),vn(t)}}function vn(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(ib(n)){a=n;break}n=n.return}if(a==null)throw Error(re(160));switch(a.tag){case 27:var i=a.stateNode,s=Pg(t);ah(t,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(fl(r,""),a.flags&=-33);var o=Pg(t);ah(t,o,r);break;case 3:case 4:var l=a.stateNode.containerInfo,u=Pg(t);_0(t,u,l);break;default:throw Error(re(161))}}catch(c){qt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function fb(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;fb(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function hs(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)rb(t,e.alternate,e),e=e.sibling}function $r(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:xr(4,e,e.return),$r(e);break;case 1:Gi(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&ab(e,e.return,a),$r(e);break;case 27:Zu(e.stateNode);case 26:case 5:Gi(e,e.return),$r(e);break;case 22:e.memoizedState===null&&$r(e);break;case 30:$r(e);break;default:$r(e)}t=t.sibling}}function ps(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:ps(i,s,a),xc(4,s);break;case 1:if(ps(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){qt(n,n.return,u)}if(n=s,i=n.updateQueue,i!==null){var o=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)uM(l[i],o)}catch(u){qt(n,n.return,u)}}a&&r&64&&tb(s),qu(s,s.return);break;case 27:sb(s);case 26:case 5:ps(i,s,a),a&&n===null&&r&4&&nb(s),qu(s,s.return);break;case 12:ps(i,s,a);break;case 31:ps(i,s,a),a&&r&4&&ub(i,s);break;case 13:ps(i,s,a),a&&r&4&&cb(i,s);break;case 22:s.memoizedState===null&&ps(i,s,a),qu(s,s.return);break;case 30:break;default:ps(i,s,a)}e=e.sibling}}function vx(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&mc(a))}function _x(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&mc(t))}function vi(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hb(t,e,a,n),e=e.sibling}function hb(t,e,a,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:vi(t,e,a,n),i&2048&&xc(9,e);break;case 1:vi(t,e,a,n);break;case 3:vi(t,e,a,n),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&mc(t)));break;case 12:if(i&2048){vi(t,e,a,n),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){qt(e,e.return,l)}}else vi(t,e,a,n);break;case 31:vi(t,e,a,n);break;case 13:vi(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?vi(t,e,a,n):Wu(t,e):s._visibility&2?vi(t,e,a,n):(s._visibility|=2,Vo(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&vx(r,e);break;case 24:vi(t,e,a,n),i&2048&&_x(e.alternate,e);break;default:vi(t,e,a,n)}}function Vo(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Vo(s,r,o,l,i),xc(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?Vo(s,r,o,l,i):Wu(s,r):(c._visibility|=2,Vo(s,r,o,l,i)),i&&u&2048&&vx(r.alternate,r);break;case 24:Vo(s,r,o,l,i),i&&u&2048&&_x(r.alternate,r);break;default:Vo(s,r,o,l,i)}e=e.sibling}}function Wu(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Wu(a,n),i&2048&&vx(n.alternate,n);break;case 24:Wu(a,n),i&2048&&_x(n.alternate,n);break;default:Wu(a,n)}e=e.sibling}}var Uu=8192;function Go(t,e,a){if(t.subtreeFlags&Uu)for(t=t.child;t!==null;)pb(t,e,a),t=t.sibling}function pb(t,e,a){switch(t.tag){case 26:Go(t,e,a),t.flags&Uu&&t.memoizedState!==null&&lI(a,_i,t.memoizedState,t.memoizedProps);break;case 5:Go(t,e,a);break;case 3:case 4:var n=_i;_i=ch(t.stateNode.containerInfo),Go(t,e,a),_i=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Uu,Uu=16777216,Go(t,e,a),Uu=n):Go(t,e,a));break;default:Go(t,e,a)}}function mb(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function wu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ga=n,xb(n,t)}mb(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gb(t),t=t.sibling}function gb(t){switch(t.tag){case 0:case 11:case 15:wu(t),t.flags&2048&&xr(9,t,t.return);break;case 3:wu(t);break;case 12:wu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Uf(t)):wu(t);break;default:wu(t)}}function Uf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ga=n,xb(n,t)}mb(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:xr(8,e,e.return),Uf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Uf(e));break;default:Uf(e)}t=t.sibling}}function xb(t,e){for(;Ga!==null;){var a=Ga;switch(a.tag){case 0:case 11:case 15:xr(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:mc(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ga=n;else e:for(a=t;Ga!==null;){n=Ga;var i=n.sibling,s=n.return;if(ob(n),n===a){Ga=null;break e}if(i!==null){i.return=s,Ga=i;break e}Ga=s}}}var Lw={getCacheForType:function(t){var e=ja(La),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ja(La).controller.signal}},Tw=typeof WeakMap=="function"?WeakMap:Map,Ot=0,Jt=null,At=null,wt=0,Vt=0,Bn=null,nr=!1,Ll=!1,Mx=!1,As=0,xa=0,yr=0,io=0,bx=0,kn=0,gl=0,Xu=null,Mn=null,M0=!1,Th=0,yb=0,nh=1/0,ih=null,cr=null,Ua=0,dr=null,xl=null,Ms=0,b0=0,C0=null,Sb=null,Yu=0,L0=null;function Vn(){return(Ot&2)!==0&&wt!==0?wt&-wt:rt.T!==null?Lx():w_()}function vb(){if(kn===0)if((wt&536870912)===0||Rt){var t=uf;uf<<=1,(uf&3932160)===0&&(uf=262144),kn=t}else kn=536870912;return t=Wn.current,t!==null&&(t.flags|=32),kn}function bn(t,e,a){(t===Jt&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)&&(yl(t,0),ir(t,wt,kn,!1)),fc(t,a),((Ot&2)===0||t!==Jt)&&(t===Jt&&((Ot&2)===0&&(io|=a),xa===4&&ir(t,wt,kn,!1)),Wi(t))}function _b(t,e,a){if((Ot&6)!==0)throw Error(re(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||dc(t,e),i=n?Iw(t,e):Ug(t,e,!0),s=n;do{if(i===0){Ll&&!n&&ir(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!Aw(a)){i=Ug(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Xu;var l=o.current.memoizedState.isDehydrated;if(l&&(yl(o,r).flags|=256),r=Ug(o,r,!1),r!==2){if(Mx&&!l){o.errorRecoveryDisabledLanes|=s,io|=s,i=4;break e}s=Mn,Mn=i,s!==null&&(Mn===null?Mn=s:Mn.push.apply(Mn,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){yl(t,0),ir(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(re(345));case 4:if((e&4194048)!==e)break;case 6:ir(n,e,kn,!nr);break e;case 2:Mn=null;break;case 3:case 5:break;default:throw Error(re(329))}if((e&62914560)===e&&(i=Th+300-zn(),10<i)){if(ir(n,e,kn,!nr),mh(n,0,!0)!==0)break e;Ms=e,n.timeoutHandle=Hb(kv.bind(null,n,a,Mn,ih,M0,e,kn,io,gl,nr,s,"Throttled",-0,0),i);break e}kv(n,a,Mn,ih,M0,e,kn,io,gl,nr,s,null,-0,0)}}break}while(!0);Wi(t)}function kv(t,e,a,n,i,s,r,o,l,u,c,p,d,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ys},pb(e,s,p);var x=(s&62914560)===s?Th-zn():(s&4194048)===s?yb-zn():0;if(x=uI(p,x),x!==null){Ms=s,t.cancelPendingCommit=x(Hv.bind(null,t,e,s,a,n,i,r,o,l,c,p,null,d,h)),ir(t,s,r,!u);return}}Hv(t,e,s,a,n,i,r,o,l)}function Aw(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!qn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ir(t,e,a,n){e&=~bx,e&=~io,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Gn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&L_(t,a,e)}function Ah(){return(Ot&6)===0?(yc(0,!1),!1):!0}function Cx(){if(At!==null){if(Vt===0)var t=At.return;else t=At,Ss=mo=null,ux(t),ol=null,tc=0,t=At;for(;t!==null;)eb(t.alternate,t),t=t.return;At=null}}function yl(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Ww(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ms=0,Cx(),Jt=t,At=a=vs(t.current,null),wt=e,Vt=0,Bn=null,nr=!1,Ll=dc(t,e),Mx=!1,gl=kn=bx=io=yr=xa=0,Mn=Xu=null,M0=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-Gn(n),s=1<<i;e|=t[i],n&=~s}return As=e,Sh(),a}function Mb(t,e){pt=null,rt.H=nc,e===Cl||e===_h?(e=xv(),Vt=3):e===ax?(e=xv(),Vt=4):Vt=e===yx?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Bn=e,At===null&&(xa=1,eh(t,si(e,t.current)))}function bb(){var t=Wn.current;return t===null?!0:(wt&4194048)===wt?oi===null:(wt&62914560)===wt||(wt&536870912)!==0?t===oi:!1}function Cb(){var t=rt.H;return rt.H=nc,t===null?nc:t}function Lb(){var t=rt.A;return rt.A=Lw,t}function sh(){xa=4,nr||(wt&4194048)!==wt&&Wn.current!==null||(Ll=!0),(yr&134217727)===0&&(io&134217727)===0||Jt===null||ir(Jt,wt,kn,!1)}function Ug(t,e,a){var n=Ot;Ot|=2;var i=Cb(),s=Lb();(Jt!==t||wt!==e)&&(ih=null,yl(t,e)),e=!1;var r=xa;e:do try{if(Vt!==0&&At!==null){var o=At,l=Bn;switch(Vt){case 8:Cx(),r=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(e=!0);var u=Vt;if(Vt=0,Bn=null,al(t,o,l,u),a&&Ll){r=0;break e}break;default:u=Vt,Vt=0,Bn=null,al(t,o,l,u)}}ww(),r=xa;break}catch(c){Mb(t,c)}while(!0);return e&&t.shellSuspendCounter++,Ss=mo=null,Ot=n,rt.H=i,rt.A=s,At===null&&(Jt=null,wt=0,Sh()),r}function ww(){for(;At!==null;)Tb(At)}function Iw(t,e){var a=Ot;Ot|=2;var n=Cb(),i=Lb();Jt!==t||wt!==e?(ih=null,nh=zn()+500,yl(t,e)):Ll=dc(t,e);e:do try{if(Vt!==0&&At!==null){e=At;var s=Bn;t:switch(Vt){case 1:Vt=0,Bn=null,al(t,e,s,1);break;case 2:case 9:if(gv(s)){Vt=0,Bn=null,zv(e);break}e=function(){Vt!==2&&Vt!==9||Jt!==t||(Vt=7),Wi(t)},s.then(e,e);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:gv(s)?(Vt=0,Bn=null,zv(e)):(Vt=0,Bn=null,al(t,e,s,7));break;case 5:var r=null;switch(At.tag){case 26:r=At.memoizedState;case 5:case 27:var o=At;if(r?Xb(r):o.stateNode.complete){Vt=0,Bn=null;var l=o.sibling;if(l!==null)At=l;else{var u=o.return;u!==null?(At=u,wh(u)):At=null}break t}}Vt=0,Bn=null,al(t,e,s,5);break;case 6:Vt=0,Bn=null,al(t,e,s,6);break;case 8:Cx(),xa=6;break e;default:throw Error(re(462))}}Ew();break}catch(c){Mb(t,c)}while(!0);return Ss=mo=null,rt.H=n,rt.A=i,Ot=a,At!==null?0:(Jt=null,wt=0,Sh(),xa)}function Ew(){for(;At!==null&&!$T();)Tb(At)}function Tb(t){var e=$M(t.alternate,t,As);t.memoizedProps=t.pendingProps,e===null?wh(t):At=e}function zv(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Pv(a,e,e.pendingProps,e.type,void 0,wt);break;case 11:e=Pv(a,e,e.pendingProps,e.type.render,e.ref,wt);break;case 5:ux(e);default:eb(a,e),e=At=eM(e,As),e=$M(a,e,As)}t.memoizedProps=t.pendingProps,e===null?wh(t):At=e}function al(t,e,a,n){Ss=mo=null,ux(e),ol=null,tc=0;var i=e.return;try{if(yw(t,i,e,a,wt)){xa=1,eh(t,si(a,t.current)),At=null;return}}catch(s){if(i!==null)throw At=i,s;xa=1,eh(t,si(a,t.current)),At=null;return}e.flags&32768?(Rt||n===1?t=!0:Ll||(wt&536870912)!==0?t=!1:(nr=t=!0,(n===2||n===9||n===3||n===6)&&(n=Wn.current,n!==null&&n.tag===13&&(n.flags|=16384))),Ab(e,t)):wh(e)}function wh(t){var e=t;do{if((e.flags&32768)!==0){Ab(e,nr);return}t=e.return;var a=_w(e.alternate,e,As);if(a!==null){At=a;return}if(e=e.sibling,e!==null){At=e;return}At=e=t}while(e!==null);xa===0&&(xa=5)}function Ab(t,e){do{var a=Mw(t.alternate,t);if(a!==null){a.flags&=32767,At=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){At=t;return}At=t=a}while(t!==null);xa=6,At=null}function Hv(t,e,a,n,i,s,r,o,l){t.cancelPendingCommit=null;do Ih();while(Ua!==0);if((Ot&6)!==0)throw Error(re(327));if(e!==null){if(e===t.current)throw Error(re(177));if(s=e.lanes|e.childLanes,s|=K0,uA(t,a,s,r,o,l),t===Jt&&(At=Jt=null,wt=0),xl=e,dr=t,Ms=a,b0=s,C0=i,Sb=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Nw(Vf,function(){return Db(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=rt.T,rt.T=null,i=Ft.p,Ft.p=2,r=Ot,Ot|=4;try{bw(t,e,a)}finally{Ot=r,Ft.p=i,rt.T=n}}Ua=1,wb(),Ib(),Eb()}}function wb(){if(Ua===1){Ua=0;var t=dr,e=xl,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=rt.T,rt.T=null;var n=Ft.p;Ft.p=2;var i=Ot;Ot|=4;try{db(e,t);var s=I0,r=X_(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&W_(o.ownerDocument.documentElement,o)){if(l!==null&&Z0(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var p=o.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),x=o.textContent.length,S=Math.min(l.start,x),g=l.end===void 0?S:Math.min(l.end,x);!h.extend&&S>g&&(r=g,g=S,S=r);var f=uv(o,S),m=uv(o,g);if(f&&m&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var v=p.createRange();v.setStart(f.node,f.offset),h.removeAllRanges(),S>g?(h.addRange(v),h.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),h.addRange(v))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var _=p[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}hh=!!w0,I0=w0=null}finally{Ot=i,Ft.p=n,rt.T=a}}t.current=e,Ua=2}}function Ib(){if(Ua===2){Ua=0;var t=dr,e=xl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=rt.T,rt.T=null;var n=Ft.p;Ft.p=2;var i=Ot;Ot|=4;try{rb(t,e.alternate,e)}finally{Ot=i,Ft.p=n,rt.T=a}}Ua=3}}function Eb(){if(Ua===4||Ua===3){Ua=0,eA();var t=dr,e=xl,a=Ms,n=Sb;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ua=5:(Ua=0,xl=dr=null,Rb(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(cr=null),H0(a),e=e.stateNode,Hn&&typeof Hn.onCommitFiberRoot=="function")try{Hn.onCommitFiberRoot(cc,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=rt.T,i=Ft.p,Ft.p=2,rt.T=null;try{for(var s=t.onRecoverableError,r=0;r<n.length;r++){var o=n[r];s(o.value,{componentStack:o.stack})}}finally{rt.T=e,Ft.p=i}}(Ms&3)!==0&&Ih(),Wi(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===L0?Yu++:(Yu=0,L0=t):Yu=0,yc(0,!1)}}function Rb(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,mc(e)))}function Ih(){return wb(),Ib(),Eb(),Db()}function Db(){if(Ua!==5)return!1;var t=dr,e=b0;b0=0;var a=H0(Ms),n=rt.T,i=Ft.p;try{Ft.p=32>a?32:a,rt.T=null,a=C0,C0=null;var s=dr,r=Ms;if(Ua=0,xl=dr=null,Ms=0,(Ot&6)!==0)throw Error(re(331));var o=Ot;if(Ot|=4,gb(s.current),hb(s,s.current,r,a),Ot=o,yc(0,!1),Hn&&typeof Hn.onPostCommitFiberRoot=="function")try{Hn.onPostCommitFiberRoot(cc,s)}catch{}return!0}finally{Ft.p=i,rt.T=n,Rb(t,e)}}function Gv(t,e,a){e=si(a,e),e=y0(t.stateNode,e,2),t=ur(t,e,2),t!==null&&(fc(t,2),Wi(t))}function qt(t,e,a){if(t.tag===3)Gv(t,t,a);else for(;e!==null;){if(e.tag===3){Gv(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(cr===null||!cr.has(n))){t=si(a,t),a=YM(2),n=ur(e,a,2),n!==null&&(ZM(a,n,e,t),fc(n,2),Wi(n));break}}e=e.return}}function Bg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new Tw;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Mx=!0,i.add(a),t=Rw.bind(null,t,e,a),e.then(t,t))}function Rw(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Jt===t&&(wt&a)===a&&(xa===4||xa===3&&(wt&62914560)===wt&&300>zn()-Th?(Ot&2)===0&&yl(t,0):bx|=a,gl===wt&&(gl=0)),Wi(t)}function Pb(t,e){e===0&&(e=C_()),t=po(t,e),t!==null&&(fc(t,e),Wi(t))}function Dw(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Pb(t,a)}function Pw(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(re(314))}n!==null&&n.delete(e),Pb(t,a)}function Nw(t,e){return k0(t,e)}var rh=null,qo=null,T0=!1,oh=!1,Og=!1,sr=0;function Wi(t){t!==qo&&t.next===null&&(qo===null?rh=qo=t:qo=qo.next=t),oh=!0,T0||(T0=!0,Bw())}function yc(t,e){if(!Og&&oh){Og=!0;do for(var a=!1,n=rh;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Gn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,Vv(n,s))}else s=wt,s=mh(n,n===Jt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||dc(n,s)||(a=!0,Vv(n,s));n=n.next}while(a);Og=!1}}function Uw(){Nb()}function Nb(){oh=T0=!1;var t=0;sr!==0&&qw()&&(t=sr);for(var e=zn(),a=null,n=rh;n!==null;){var i=n.next,s=Ub(n,e);s===0?(n.next=null,a===null?rh=i:a.next=i,i===null&&(qo=a)):(a=n,(t!==0||(s&3)!==0)&&(oh=!0)),n=i}Ua!==0&&Ua!==5||yc(t,!1),sr!==0&&(sr=0)}function Ub(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Gn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=lA(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Jt,a=wt,a=mh(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&fg(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||dc(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&fg(n),H0(a)){case 2:case 8:a=M_;break;case 32:a=Vf;break;case 268435456:a=b_;break;default:a=Vf}return n=Bb.bind(null,t),a=k0(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&fg(n),t.callbackPriority=2,t.callbackNode=null,2}function Bb(t,e){if(Ua!==0&&Ua!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ih()&&t.callbackNode!==a)return null;var n=wt;return n=mh(t,t===Jt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(_b(t,n,e),Ub(t,zn()),t.callbackNode!=null&&t.callbackNode===a?Bb.bind(null,t):null)}function Vv(t,e){if(Ih())return null;_b(t,e,!0)}function Bw(){Xw(function(){(Ot&6)!==0?k0(__,Uw):Nb()})}function Lx(){if(sr===0){var t=hl;t===0&&(t=lf,lf<<=1,(lf&261888)===0&&(lf=256)),sr=t}return sr}function qv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Tf(""+t)}function Wv(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function Ow(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=qv((i[Cn]||null).action),r=n.submitter;r&&(e=(e=r[Cn]||null)?qv(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new gh("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(sr!==0){var l=r?Wv(i,r):new FormData(i);g0(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?Wv(i,r):new FormData(i),g0(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(vf=0;vf<i0.length;vf++)_f=i0[vf],Xv=_f.toLowerCase(),Yv=_f[0].toUpperCase()+_f.slice(1),Mi(Xv,"on"+Yv);var _f,Xv,Yv,vf;Mi(Z_,"onAnimationEnd");Mi(K_,"onAnimationIteration");Mi(J_,"onAnimationStart");Mi("dblclick","onDoubleClick");Mi("focusin","onFocus");Mi("focusout","onBlur");Mi(tw,"onTransitionRun");Mi(aw,"onTransitionStart");Mi(nw,"onTransitionCancel");Mi(Q_,"onTransitionEnd");dl("onMouseEnter",["mouseout","mouseover"]);dl("onMouseLeave",["mouseout","mouseover"]);dl("onPointerEnter",["pointerout","pointerover"]);dl("onPointerLeave",["pointerout","pointerover"]);co("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));co("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));co("onBeforeInput",["compositionend","keypress","textInput","paste"]);co("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));co("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));co("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ic="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ic));function Ob(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Wf(c)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Wf(c)}i.currentTarget=null,s=l}}}}function Tt(t,e){var a=e[Jg];a===void 0&&(a=e[Jg]=new Set);var n=t+"__bubble";a.has(n)||(Fb(e,t,2,!1),a.add(n))}function Fg(t,e,a){var n=0;e&&(n|=4),Fb(a,t,n,e)}var Mf="_reactListening"+Math.random().toString(36).slice(2);function Tx(t){if(!t[Mf]){t[Mf]=!0,I_.forEach(function(a){a!=="selectionchange"&&(Fw.has(a)||Fg(a,!1,t),Fg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Mf]||(e[Mf]=!0,Fg("selectionchange",!1,e))}}function Fb(t,e,a,n){switch(Qb(e)){case 2:var i=fI;break;case 8:i=hI;break;default:i=Ex}a=i.bind(null,e,a,t),i=void 0,!t0||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function kg(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Yo(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}O_(function(){var u=s,c=q0(a),p=[];e:{var d=j_.get(t);if(d!==void 0){var h=gh,x=t;switch(t){case"keypress":if(wf(a)===0)break e;case"keydown":case"keyup":h=PA;break;case"focusin":x="focus",h=xg;break;case"focusout":x="blur",h=xg;break;case"beforeblur":case"afterblur":h=xg;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=ev;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=_A;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=BA;break;case Z_:case K_:case J_:h=CA;break;case Q_:h=FA;break;case"scroll":case"scrollend":h=SA;break;case"wheel":h=zA;break;case"copy":case"cut":case"paste":h=TA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=av;break;case"toggle":case"beforetoggle":h=GA}var S=(e&4)!==0,g=!S&&(t==="scroll"||t==="scrollend"),f=S?d!==null?d+"Capture":null:d;S=[];for(var m=u,v;m!==null;){var _=m;if(v=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||v===null||f===null||(_=Ju(m,f),_!=null&&S.push(sc(m,_,v))),g)break;m=m.return}0<S.length&&(d=new h(d,x,null,a,c),p.push({event:d,listeners:S}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&a!==e0&&(x=a.relatedTarget||a.fromElement)&&(Yo(x)||x[_l]))break e;if((h||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,h?(x=a.relatedTarget||a.toElement,h=u,x=x?Yo(x):null,x!==null&&(g=uc(x),S=x.tag,x!==g||S!==5&&S!==27&&S!==6)&&(x=null)):(h=null,x=u),h!==x)){if(S=ev,_="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=av,_="onPointerLeave",f="onPointerEnter",m="pointer"),g=h==null?d:Pu(h),v=x==null?d:Pu(x),d=new S(_,m+"leave",h,a,c),d.target=g,d.relatedTarget=v,_=null,Yo(c)===u&&(S=new S(f,m+"enter",x,a,c),S.target=v,S.relatedTarget=g,_=S),g=_,h&&x)t:{for(S=kw,f=h,m=x,v=0,_=f;_;_=S(_))v++;_=0;for(var T=m;T;T=S(T))_++;for(;0<v-_;)f=S(f),v--;for(;0<_-v;)m=S(m),_--;for(;v--;){if(f===m||m!==null&&f===m.alternate){S=f;break t}f=S(f),m=S(m)}S=null}else S=null;h!==null&&Zv(p,d,h,S,!1),x!==null&&g!==null&&Zv(p,g,x,S,!0)}}e:{if(d=u?Pu(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var A=rv;else if(sv(d))if(V_)A=jA;else{A=JA;var y=KA}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&V0(u.elementType)&&(A=rv):A=QA;if(A&&(A=A(t,u))){G_(p,A,a,c);break e}y&&y(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&$g(d,"number",d.value)}switch(y=u?Pu(u):window,t){case"focusin":(sv(y)||y.contentEditable==="true")&&(Jo=y,a0=u,Fu=null);break;case"focusout":Fu=a0=Jo=null;break;case"mousedown":n0=!0;break;case"contextmenu":case"mouseup":case"dragend":n0=!1,cv(p,a,c);break;case"selectionchange":if(ew)break;case"keydown":case"keyup":cv(p,a,c)}var L;if(Y0)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Ko?z_(t,a)&&(N="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(N="onCompositionStart");N&&(k_&&a.locale!=="ko"&&(Ko||N!=="onCompositionStart"?N==="onCompositionEnd"&&Ko&&(L=F_()):(ar=c,W0="value"in ar?ar.value:ar.textContent,Ko=!0)),y=lh(u,N),0<y.length&&(N=new tv(N,t,null,a,c),p.push({event:N,listeners:y}),L?N.data=L:(L=H_(a),L!==null&&(N.data=L)))),(L=qA?WA(t,a):XA(t,a))&&(N=lh(u,"onBeforeInput"),0<N.length&&(y=new tv("onBeforeInput","beforeinput",null,a,c),p.push({event:y,listeners:N}),y.data=L)),Ow(p,t,u,a,c)}Ob(p,e)})}function sc(t,e,a){return{instance:t,listener:e,currentTarget:a}}function lh(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Ju(t,a),i!=null&&n.unshift(sc(t,i,s)),i=Ju(t,e),i!=null&&n.push(sc(t,i,s))),t.tag===3)return n;t=t.return}return[]}function kw(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Zv(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Ju(a,s),u!=null&&r.unshift(sc(a,u,l))):i||(u=Ju(a,s),u!=null&&r.push(sc(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var zw=/\r\n?/g,Hw=/\u0000|\uFFFD/g;function Kv(t){return(typeof t=="string"?t:""+t).replace(zw,`
`).replace(Hw,"")}function kb(t,e){return e=Kv(e),Kv(t)===e}function Wt(t,e,a,n,i,s){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||fl(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&fl(t,""+n);break;case"className":df(t,"class",n);break;case"tabIndex":df(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":df(t,a,n);break;case"style":B_(t,n,s);break;case"data":if(e!=="object"){df(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Tf(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&Wt(t,e,"name",i.name,i,null),Wt(t,e,"formEncType",i.formEncType,i,null),Wt(t,e,"formMethod",i.formMethod,i,null),Wt(t,e,"formTarget",i.formTarget,i,null)):(Wt(t,e,"encType",i.encType,i,null),Wt(t,e,"method",i.method,i,null),Wt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Tf(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ys);break;case"onScroll":n!=null&&Tt("scroll",t);break;case"onScrollEnd":n!=null&&Tt("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(re(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(re(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Tf(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":Tt("beforetoggle",t),Tt("toggle",t),Lf(t,"popover",n);break;case"xlinkActuate":cs(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":cs(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":cs(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":cs(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":cs(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":cs(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":cs(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":cs(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":cs(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Lf(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=xA.get(a)||a,Lf(t,a,n))}}function A0(t,e,a,n,i,s){switch(a){case"style":B_(t,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(re(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(re(60));t.innerHTML=a}}break;case"children":typeof n=="string"?fl(t,n):(typeof n=="number"||typeof n=="bigint")&&fl(t,""+n);break;case"onScroll":n!=null&&Tt("scroll",t);break;case"onScrollEnd":n!=null&&Tt("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ys);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!E_.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),e=a.slice(2,i?a.length-7:void 0),s=t[Cn]||null,s=s!=null?s[a]:null,typeof s=="function"&&t.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,i);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):Lf(t,a,n)}}}function $a(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",t),Tt("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(re(137,e));default:Wt(t,e,s,r,a,null)}}i&&Wt(t,e,"srcSet",a.srcSet,a,null),n&&Wt(t,e,"src",a.src,a,null);return;case"input":Tt("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case"name":i=c;break;case"type":r=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":s=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(re(137,e));break;default:Wt(t,e,n,c,a,null)}}P_(t,s,o,l,u,r,i,!1);return;case"select":Tt("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:Wt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?il(t,!!n,e,!1):a!=null&&il(t,!!n,a,!0);return;case"textarea":Tt("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(re(91));break;default:Wt(t,e,r,o,a,null)}U_(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Wt(t,e,l,n,a,null));return;case"dialog":Tt("beforetoggle",t),Tt("toggle",t),Tt("cancel",t),Tt("close",t);break;case"iframe":case"object":Tt("load",t);break;case"video":case"audio":for(n=0;n<ic.length;n++)Tt(ic[n],t);break;case"image":Tt("error",t),Tt("load",t);break;case"details":Tt("toggle",t);break;case"embed":case"source":case"link":Tt("error",t),Tt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(re(137,e));default:Wt(t,e,u,n,a,null)}return;default:if(V0(e)){for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!==void 0&&A0(t,e,c,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Wt(t,e,o,n,a,null))}function Gw(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,c=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||Wt(t,e,h,null,n,p)}}for(var d in n){var h=n[d];if(p=a[d],n.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":s=h;break;case"name":i=h;break;case"checked":u=h;break;case"defaultChecked":c=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(re(137,e));break;default:h!==p&&Wt(t,e,d,h,n,p)}}jg(t,r,o,l,u,c,s,i);return;case"select":h=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||Wt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":d=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&Wt(t,e,i,s,n,l)}e=o,a=r,n=h,d!=null?il(t,!!a,d,!1):!!n!=!!a&&(e!=null?il(t,!!a,e,!0):il(t,!!a,a?[]:"",!1));return;case"textarea":h=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Wt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":d=i;break;case"defaultValue":h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(re(91));break;default:i!==s&&Wt(t,e,r,i,n,s)}N_(t,d,h);return;case"option":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:Wt(t,e,x,null,n,d));for(l in n)d=n[l],h=a[l],n.hasOwnProperty(l)&&d!==h&&(d!=null||h!=null)&&(l==="selected"?t.selected=d&&typeof d!="function"&&typeof d!="symbol":Wt(t,e,l,d,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)d=a[S],a.hasOwnProperty(S)&&d!=null&&!n.hasOwnProperty(S)&&Wt(t,e,S,null,n,d);for(u in n)if(d=n[u],h=a[u],n.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(re(137,e));break;default:Wt(t,e,u,d,n,h)}return;default:if(V0(e)){for(var g in a)d=a[g],a.hasOwnProperty(g)&&d!==void 0&&!n.hasOwnProperty(g)&&A0(t,e,g,void 0,n,d);for(c in n)d=n[c],h=a[c],!n.hasOwnProperty(c)||d===h||d===void 0&&h===void 0||A0(t,e,c,d,n,h);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&Wt(t,e,f,null,n,d);for(p in n)d=n[p],h=a[p],!n.hasOwnProperty(p)||d===h||d==null&&h==null||Wt(t,e,p,d,n,h)}function Jv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Vw(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Jv(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var c=l.transferSize,p=l.initiatorType;c&&Jv(p)&&(l=l.responseEnd,r+=c*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var w0=null,I0=null;function uh(t){return t.nodeType===9?t:t.ownerDocument}function Qv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zb(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function E0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zg=null;function qw(){var t=window.event;return t&&t.type==="popstate"?t===zg?!1:(zg=t,!0):(zg=null,!1)}var Hb=typeof setTimeout=="function"?setTimeout:void 0,Ww=typeof clearTimeout=="function"?clearTimeout:void 0,jv=typeof Promise=="function"?Promise:void 0,Xw=typeof queueMicrotask=="function"?queueMicrotask:typeof jv<"u"?function(t){return jv.resolve(null).then(t).catch(Yw)}:Hb;function Yw(t){setTimeout(function(){throw t})}function vr(t){return t==="head"}function $v(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),vl(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Zu(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Zu(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[hc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Zu(t.ownerDocument.body);a=i}while(a);vl(e)}function e_(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function R0(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":R0(a),G0(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Zw(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[hc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=li(t.nextSibling),t===null)break}return null}function Kw(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=li(t.nextSibling),t===null))return null;return t}function Gb(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=li(t.nextSibling),t===null))return null;return t}function D0(t){return t.data==="$?"||t.data==="$~"}function P0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Jw(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function li(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var N0=null;function t_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return li(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function a_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Vb(t,e,a){switch(e=uh(a),t){case"html":if(t=e.documentElement,!t)throw Error(re(452));return t;case"head":if(t=e.head,!t)throw Error(re(453));return t;case"body":if(t=e.body,!t)throw Error(re(454));return t;default:throw Error(re(451))}}function Zu(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);G0(t)}var ui=new Map,n_=new Set;function ch(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ws=Ft.d;Ft.d={f:Qw,r:jw,D:$w,C:eI,L:tI,m:aI,X:iI,S:nI,M:sI};function Qw(){var t=ws.f(),e=Ah();return t||e}function jw(t){var e=Ml(t);e!==null&&e.tag===5&&e.type==="form"?BM(e):ws.r(t)}var Tl=typeof document>"u"?null:document;function qb(t,e,a){var n=Tl;if(n&&typeof e=="string"&&e){var i=ii(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),n_.has(i)||(n_.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),$a(e,"link",t),Va(e),n.head.appendChild(e)))}}function $w(t){ws.D(t),qb("dns-prefetch",t,null)}function eI(t,e){ws.C(t,e),qb("preconnect",t,e)}function tI(t,e,a){ws.L(t,e,a);var n=Tl;if(n&&t&&e){var i='link[rel="preload"][as="'+ii(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+ii(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+ii(a.imageSizes)+'"]')):i+='[href="'+ii(t)+'"]';var s=i;switch(e){case"style":s=Sl(t);break;case"script":s=Al(t)}ui.has(s)||(t=sa({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ui.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Sc(s))||e==="script"&&n.querySelector(vc(s))||(e=n.createElement("link"),$a(e,"link",t),Va(e),n.head.appendChild(e)))}}function aI(t,e){ws.m(t,e);var a=Tl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+ii(n)+'"][href="'+ii(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Al(t)}if(!ui.has(s)&&(t=sa({rel:"modulepreload",href:t},e),ui.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vc(s)))return}n=a.createElement("link"),$a(n,"link",t),Va(n),a.head.appendChild(n)}}}function nI(t,e,a){ws.S(t,e,a);var n=Tl;if(n&&t){var i=nl(n).hoistableStyles,s=Sl(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Sc(s)))o.loading=5;else{t=sa({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ui.get(s))&&Ax(t,a);var l=r=n.createElement("link");Va(l),$a(l,"link",t),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Bf(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function iI(t,e){ws.X(t,e);var a=Tl;if(a&&t){var n=nl(a).hoistableScripts,i=Al(t),s=n.get(i);s||(s=a.querySelector(vc(i)),s||(t=sa({src:t,async:!0},e),(e=ui.get(i))&&wx(t,e),s=a.createElement("script"),Va(s),$a(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function sI(t,e){ws.M(t,e);var a=Tl;if(a&&t){var n=nl(a).hoistableScripts,i=Al(t),s=n.get(i);s||(s=a.querySelector(vc(i)),s||(t=sa({src:t,async:!0,type:"module"},e),(e=ui.get(i))&&wx(t,e),s=a.createElement("script"),Va(s),$a(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function i_(t,e,a,n){var i=(i=rr.current)?ch(i):null;if(!i)throw Error(re(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Sl(a.href),a=nl(i).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Sl(a.href);var s=nl(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Sc(t)))&&!s._p&&(r.instance=s,r.state.loading=5),ui.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ui.set(t,a),s||rI(i,t,a,r.state))),e&&n===null)throw Error(re(528,""));return r}if(e&&n!==null)throw Error(re(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Al(a),a=nl(i).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(re(444,t))}}function Sl(t){return'href="'+ii(t)+'"'}function Sc(t){return'link[rel="stylesheet"]['+t+"]"}function Wb(t){return sa({},t,{"data-precedence":t.precedence,precedence:null})}function rI(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),$a(e,"link",a),Va(e),t.head.appendChild(e))}function Al(t){return'[src="'+ii(t)+'"]'}function vc(t){return"script[async]"+t}function s_(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+ii(a.href)+'"]');if(n)return e.instance=n,Va(n),n;var i=sa({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Va(n),$a(n,"style",i),Bf(n,a.precedence,t),e.instance=n;case"stylesheet":i=Sl(a.href);var s=t.querySelector(Sc(i));if(s)return e.state.loading|=4,e.instance=s,Va(s),s;n=Wb(a),(i=ui.get(i))&&Ax(n,i),s=(t.ownerDocument||t).createElement("link"),Va(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),$a(s,"link",n),e.state.loading|=4,Bf(s,a.precedence,t),e.instance=s;case"script":return s=Al(a.src),(i=t.querySelector(vc(s)))?(e.instance=i,Va(i),i):(n=a,(i=ui.get(s))&&(n=sa({},a),wx(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),Va(i),$a(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(re(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Bf(n,a.precedence,t));return e.instance}function Bf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Ax(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function wx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Of=null;function r_(t,e,a){if(Of===null){var n=new Map,i=Of=new Map;i.set(a,n)}else i=Of,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[hc]||s[Ja]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function o_(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function oI(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Xb(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function lI(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Sl(n.href),s=e.querySelector(Sc(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=dh.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,Va(s);return}s=e.ownerDocument||e,n=Wb(n),(i=ui.get(i))&&Ax(n,i),s=s.createElement("link"),Va(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),$a(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dh.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Hg=0;function uI(t,e){return t.stylesheets&&t.count===0&&Ff(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Ff(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Hg===0&&(Hg=62500*Vw());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ff(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Hg?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function dh(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ff(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fh=null;function Ff(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fh=new Map,e.forEach(cI,t),fh=null,dh.call(t))}function cI(t,e){if(!(e.state.loading&4)){var a=fh.get(t);if(a)var n=a.get(null);else{a=new Map,fh.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=dh.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var rc={$$typeof:xs,Provider:null,Consumer:null,_currentValue:eo,_currentValue2:eo,_threadCount:0};function dI(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hg(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hg(0),this.hiddenUpdates=hg(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function Yb(t,e,a,n,i,s,r,o,l,u,c,p){return t=new dI(t,e,a,r,l,u,c,p,o),e=1,s===!0&&(e|=24),s=Fn(3,null,null,e),t.current=s,s.stateNode=t,e=ex(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},nx(s),t}function Zb(t){return t?(t=$o,t):$o}function Kb(t,e,a,n,i,s){i=Zb(i),n.context===null?n.context=i:n.pendingContext=i,n=lr(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=ur(t,n,e),a!==null&&(bn(a,t,e),zu(a,t,e))}function l_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Ix(t,e){l_(t,e),(t=t.alternate)&&l_(t,e)}function Jb(t){if(t.tag===13||t.tag===31){var e=po(t,67108864);e!==null&&bn(e,t,67108864),Ix(t,67108864)}}function u_(t){if(t.tag===13||t.tag===31){var e=Vn();e=z0(e);var a=po(t,e);a!==null&&bn(a,t,e),Ix(t,e)}}var hh=!0;function fI(t,e,a,n){var i=rt.T;rt.T=null;var s=Ft.p;try{Ft.p=2,Ex(t,e,a,n)}finally{Ft.p=s,rt.T=i}}function hI(t,e,a,n){var i=rt.T;rt.T=null;var s=Ft.p;try{Ft.p=8,Ex(t,e,a,n)}finally{Ft.p=s,rt.T=i}}function Ex(t,e,a,n){if(hh){var i=U0(n);if(i===null)kg(t,e,n,ph,a),c_(t,n);else if(mI(i,t,e,a,n))n.stopPropagation();else if(c_(t,n),e&4&&-1<pI.indexOf(t)){for(;i!==null;){var s=Ml(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Qr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Gn(r);o.entanglements[1]|=l,r&=~l}Wi(s),(Ot&6)===0&&(nh=zn()+500,yc(0,!1))}}break;case 31:case 13:o=po(s,2),o!==null&&bn(o,s,2),Ah(),Ix(s,2)}if(s=U0(n),s===null&&kg(t,e,n,ph,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else kg(t,e,n,null,a)}}function U0(t){return t=q0(t),Rx(t)}var ph=null;function Rx(t){if(ph=null,t=Yo(t),t!==null){var e=uc(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=g_(e),t!==null)return t;t=null}else if(a===31){if(t=x_(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ph=t,null}function Qb(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(tA()){case __:return 2;case M_:return 8;case Vf:case aA:return 32;case b_:return 268435456;default:return 32}default:return 32}}var B0=!1,fr=null,hr=null,pr=null,oc=new Map,lc=new Map,er=[],pI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c_(t,e){switch(t){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":oc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":lc.delete(e.pointerId)}}function Iu(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Ml(e),e!==null&&Jb(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function mI(t,e,a,n,i){switch(e){case"focusin":return fr=Iu(fr,t,e,a,n,i),!0;case"dragenter":return hr=Iu(hr,t,e,a,n,i),!0;case"mouseover":return pr=Iu(pr,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return oc.set(s,Iu(oc.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,lc.set(s,Iu(lc.get(s)||null,t,e,a,n,i)),!0}return!1}function jb(t){var e=Yo(t.target);if(e!==null){var a=uc(e);if(a!==null){if(e=a.tag,e===13){if(e=g_(a),e!==null){t.blockedOn=e,YS(t.priority,function(){u_(a)});return}}else if(e===31){if(e=x_(a),e!==null){t.blockedOn=e,YS(t.priority,function(){u_(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=U0(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);e0=n,a.target.dispatchEvent(n),e0=null}else return e=Ml(a),e!==null&&Jb(e),t.blockedOn=a,!1;e.shift()}return!0}function d_(t,e,a){kf(t)&&a.delete(e)}function gI(){B0=!1,fr!==null&&kf(fr)&&(fr=null),hr!==null&&kf(hr)&&(hr=null),pr!==null&&kf(pr)&&(pr=null),oc.forEach(d_),lc.forEach(d_)}function bf(t,e){t.blockedOn===e&&(t.blockedOn=null,B0||(B0=!0,Ba.unstable_scheduleCallback(Ba.unstable_NormalPriority,gI)))}var Cf=null;function f_(t){Cf!==t&&(Cf=t,Ba.unstable_scheduleCallback(Ba.unstable_NormalPriority,function(){Cf===t&&(Cf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(Rx(n||a)===null)continue;break}var s=Ml(a);s!==null&&(t.splice(e,3),e-=3,g0(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function vl(t){function e(l){return bf(l,t)}fr!==null&&bf(fr,t),hr!==null&&bf(hr,t),pr!==null&&bf(pr,t),oc.forEach(e),lc.forEach(e);for(var a=0;a<er.length;a++){var n=er[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<er.length&&(a=er[0],a.blockedOn===null);)jb(a),a.blockedOn===null&&er.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Cn]||null;if(typeof s=="function")r||f_(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Cn]||null)o=r.formAction;else if(Rx(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),f_(a)}}}function $b(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Dx(t){this._internalRoot=t}Eh.prototype.render=Dx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(re(409));var a=e.current,n=Vn();Kb(a,n,t,e,null,null)};Eh.prototype.unmount=Dx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Kb(t.current,2,null,t,null,null),Ah(),e[_l]=null}};function Eh(t){this._internalRoot=t}Eh.prototype.unstable_scheduleHydration=function(t){if(t){var e=w_();t={blockedOn:null,target:t,priority:e};for(var a=0;a<er.length&&e!==0&&e<er[a].priority;a++);er.splice(a,0,t),a===0&&jb(t)}};var h_=p_.version;if(h_!=="19.2.6")throw Error(re(527,h_,"19.2.6"));Ft.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(re(188)):(t=Object.keys(t).join(","),Error(re(268,t)));return t=ZT(e),t=t!==null?y_(t):null,t=t===null?null:t.stateNode,t};var xI={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:rt,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Eu.isDisabled&&Eu.supportsFiber))try{cc=Eu.inject(xI),Hn=Eu}catch{}var Eu;Rh.createRoot=function(t,e){if(!m_(t))throw Error(re(299));var a=!1,n="",i=qM,s=WM,r=XM;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Yb(t,1,!1,null,null,a,n,null,i,s,r,$b),t[_l]=e.current,Tx(t),new Dx(e)};Rh.hydrateRoot=function(t,e,a){if(!m_(t))throw Error(re(299));var n=!1,i="",s=qM,r=WM,o=XM,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=Yb(t,1,!0,e,a??null,n,i,l,s,r,o,$b),e.context=Zb(null),a=e.current,n=Vn(),n=z0(n),i=lr(n),i.callback=null,ur(a,i,n),a=n,e.current.lanes=a,fc(e,a),Wi(e),t[_l]=e.current,Tx(t),new Eh(e)};Rh.version="19.2.6"});var n1=Fi((vP,a1)=>{"use strict";function t1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t1)}catch(t){console.error(t)}}t1(),a1.exports=e1()});var VL=Fi(Pm=>{"use strict";var nP=Symbol.for("react.transitional.element"),iP=Symbol.for("react.fragment");function GL(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:nP,type:t,key:n,ref:e!==void 0?e:null,props:a}}Pm.Fragment=iP;Pm.jsx=GL;Pm.jsxs=GL});var xn=Fi((qF,qL)=>{"use strict";qL.exports=VL()});var yT=ya(n1(),1);var et=ya(us(),1);var k1=0,dy=1,z1=2;var od=1,Fp=2,lu=3,Pr=0,Fa=1,wn=2,Fs=0,uu=1,ld=2,fy=3,hy=4,H1=5;var To=100,G1=101,V1=102,q1=103,W1=104,X1=200,Y1=201,Z1=202,K1=203,py=204,my=205,J1=206,Q1=207,j1=208,$1=209,eC=210,tC=211,aC=212,nC=213,iC=214,lp=0,up=1,cp=2,Yl=3,dp=4,fp=5,hp=6,pp=7,kp=0,sC=1,rC=2,es=0,ud=1,cd=2,dd=3,Ao=4,fd=5,hd=6,pd=7;var gy=300,wo=301,cu=302,zp=303,Hp=304,Ai=1e3,Yi=1001,mp=1002,Xa=1003,oC=1004;var md=1005;var mn=1006,Gp=1007;var ks=1008;var In=1009,xy=1010,yy=1011,du=1012,Vp=1013,wi=1014,pi=1015,en=1016,qp=1017,Wp=1018,Io=1020,Sy=35902,vy=35899,_y=1021,My=1022,Ii=1023,Bs=1026,zs=1027,Xp=1028,Yp=1029,Nr=1030,Zp=1031;var Kp=1033,gd=33776,xd=33777,yd=33778,Sd=33779,Jp=35840,Qp=35841,jp=35842,$p=35843,em=36196,tm=37492,am=37496,nm=37488,im=37489,vd=37490,sm=37491,rm=37808,om=37809,lm=37810,um=37811,cm=37812,dm=37813,fm=37814,hm=37815,pm=37816,mm=37817,gm=37818,xm=37819,ym=37820,Sm=37821,vm=36492,_m=36494,Mm=36495,bm=36283,Cm=36284,_d=36285,Lm=36286;var Nc=2300,gp=2301,rp=2302,ty=2303,ay=2400,ny=2401,iy=2402;var lC=3200;var Md=0,uC=1,Hs="",wa="srgb",Uc="srgb-linear",Bc="linear",Ut="srgb";var op=7680;var cC=519,dC=512,fC=513,hC=514,by=515,pC=516,mC=517,Cy=518,Ly=519,Ty=35044;var Ay="300 es",di=2e3,Zl=2001;function yI(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function SI(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Oc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gC(){let t=Oc("canvas");return t.style.display="block",t}var i1={},Kl=null;function Fc(...t){let e="THREE."+t.shift();Kl?Kl("log",e,...t):console.log(e,...t)}function xC(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Qe(...t){t=xC(t);let e="THREE."+t.shift();if(Kl)Kl("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function at(...t){t=xC(t);let e="THREE."+t.shift();if(Kl)Kl("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function Rc(...t){let e=t.join(" ");e in i1||(i1[e]=!0,Qe(...t))}function yC(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var SC={[lp]:lp,[cp]:hp,[dp]:dp,[Yl]:fp,[up]:up,[hp]:cp,[pp]:pp,[fp]:Yl},Zi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],s1=1234567,Dc=Math.PI/180,Jl=180/Math.PI;function Ur(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[t&255]+sn[t>>8&255]+sn[t>>16&255]+sn[t>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[a&63|128]+sn[a>>8&255]+"-"+sn[a>>16&255]+sn[a>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function It(t,e,a){return Math.max(e,Math.min(a,t))}function wy(t,e){return(t%e+e)%e}function vI(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function _I(t,e,a){return t!==e?(a-t)/(e-t):0}function Pc(t,e,a){return(1-a)*t+a*e}function MI(t,e,a,n){return Pc(t,e,1-Math.exp(-a*n))}function bI(t,e=1){return e-Math.abs(wy(t,e*2)-e)}function CI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function LI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function TI(t,e){return t+Math.floor(Math.random()*(e-t+1))}function AI(t,e){return t+Math.random()*(e-t)}function wI(t){return t*(.5-Math.random())}function II(t){t!==void 0&&(s1=t);let e=s1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function EI(t){return t*Dc}function RI(t){return t*Jl}function DI(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function PI(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Iy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function NI(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),c=r((e+n)/2),p=s((e-n)/2),d=r((e-n)/2),h=s((n-e)/2),x=r((n-e)/2);switch(i){case"XYX":t.set(o*c,l*p,l*d,o*u);break;case"YZY":t.set(l*d,o*c,l*p,o*u);break;case"ZXZ":t.set(l*p,l*d,o*c,o*u);break;case"XZX":t.set(o*c,l*x,l*h,o*u);break;case"YXY":t.set(l*h,o*c,l*x,o*u);break;case"ZYZ":t.set(l*x,l*h,o*c,o*u);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ey(t,e){if(e.constructor===Float32Array)return t;let a=Tm(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function Ry(t,e){if(e.constructor===Float32Array)return t;let a=Tm(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}var mi={DEG2RAD:Dc,RAD2DEG:Jl,generateUUID:Ur,clamp:It,euclideanModulo:wy,mapLinear:vI,inverseLerp:_I,lerp:Pc,damp:MI,pingpong:bI,smoothstep:CI,smootherstep:LI,randInt:TI,randFloat:AI,randFloatSpread:wI,seededRandom:II,degToRad:EI,radToDeg:RI,isPowerOfTwo:DI,ceilPowerOfTwo:PI,floorPowerOfTwo:Iy,setQuaternionFromProperEuler:NI,normalize:Ry,denormalize:Ey},By=class By{constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};By.prototype.isVector2=!0;var ze=By,Ki=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],c=n[i+2],p=n[i+3],d=s[r+0],h=s[r+1],x=s[r+2],S=s[r+3];if(p!==S||l!==d||u!==h||c!==x){let g=l*d+u*h+c*x+p*S;g<0&&(d=-d,h=-h,x=-x,S=-S,g=-g);let f=1-o;if(g<.9995){let m=Math.acos(g),v=Math.sin(m);f=Math.sin(f*m)/v,o=Math.sin(o*m)/v,l=l*f+d*o,u=u*f+h*o,c=c*f+x*o,p=p*f+S*o}else{l=l*f+d*o,u=u*f+h*o,c=c*f+x*o,p=p*f+S*o;let m=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=m,u*=m,c*=m,p*=m}}e[a]=l,e[a+1]=u,e[a+2]=c,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],c=n[i+3],p=s[r],d=s[r+1],h=s[r+2],x=s[r+3];return e[a]=o*x+c*p+l*h-u*d,e[a+1]=l*x+c*d+u*p-o*h,e[a+2]=u*x+c*h+o*d-l*p,e[a+3]=c*x-o*p-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(i/2),p=o(s/2),d=l(n/2),h=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*c*p+u*h*x,this._y=u*h*p-d*c*x,this._z=u*c*x+d*h*p,this._w=u*c*p-d*h*x;break;case"YXZ":this._x=d*c*p+u*h*x,this._y=u*h*p-d*c*x,this._z=u*c*x-d*h*p,this._w=u*c*p+d*h*x;break;case"ZXY":this._x=d*c*p-u*h*x,this._y=u*h*p+d*c*x,this._z=u*c*x+d*h*p,this._w=u*c*p-d*h*x;break;case"ZYX":this._x=d*c*p-u*h*x,this._y=u*h*p+d*c*x,this._z=u*c*x-d*h*p,this._w=u*c*p+d*h*x;break;case"YZX":this._x=d*c*p+u*h*x,this._y=u*h*p+d*c*x,this._z=u*c*x-d*h*p,this._w=u*c*p-d*h*x;break;case"XZY":this._x=d*c*p-u*h*x,this._y=u*h*p-d*c*x,this._z=u*c*x+d*h*p,this._w=u*c*p+d*h*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],c=a[6],p=a[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(c-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,c=a._w;return this._x=n*c+r*o+i*u-s*l,this._y=i*c+r*l+s*o-n*u,this._z=s*c+r*u+n*l-i*o,this._w=r*c-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,a=Math.sin(a*u)/c,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oy=class Oy{constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(r1.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(r1.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),c=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*c,this.y=n+l*c+o*u-s*p,this.z=i+l*p+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this.z=It(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this.z=It(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Px.copy(this).projectOnVector(e),this.sub(Px)}reflect(e){return this.sub(Px.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oy.prototype.isVector3=!0;var z=Oy,Px=new z,r1=new Ki,Fy=class Fy{constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=a,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],c=n[4],p=n[7],d=n[2],h=n[5],x=n[8],S=i[0],g=i[3],f=i[6],m=i[1],v=i[4],_=i[7],T=i[2],A=i[5],y=i[8];return s[0]=r*S+o*m+l*T,s[3]=r*g+o*v+l*A,s[6]=r*f+o*_+l*y,s[1]=u*S+c*m+p*T,s[4]=u*g+c*v+p*A,s[7]=u*f+c*_+p*y,s[2]=d*S+h*m+x*T,s[5]=d*g+h*v+x*A,s[8]=d*f+h*_+x*y,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return a*r*c-a*o*u-n*s*c+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=c*r-o*u,d=o*l-c*s,h=u*s-r*l,x=a*p+n*d+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=p*S,e[1]=(i*u-c*n)*S,e[2]=(o*n-i*r)*S,e[3]=d*S,e[4]=(c*a-i*l)*S,e[5]=(i*s-o*a)*S,e[6]=h*S,e[7]=(n*l-u*a)*S,e[8]=(r*a-n*s)*S,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return Rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nx.makeScale(e,a)),this}rotate(e){return Rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nx.makeRotation(-e)),this}translate(e,a){return Rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nx.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fy.prototype.isMatrix3=!0;var ct=Fy,Nx=new ct,o1=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l1=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UI(){let t={enabled:!0,workingColorSpace:Uc,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ut&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ut&&(i.r=Xl(i.r),i.g=Xl(i.g),i.b=Xl(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hs?Bc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[Uc]:{primaries:e,whitePoint:n,transfer:Bc,toXYZ:o1,fromXYZ:l1,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:wa},outputColorSpaceConfig:{drawingBufferColorSpace:wa}},[wa]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:o1,fromXYZ:l1,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:wa}}}),t}var Ct=UI();function Us(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Xl(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var wl,xp=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wl===void 0&&(wl=Oc("canvas")),wl.width=e.width,wl.height=e.height;let i=wl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wl}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Oc("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Us(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Us(a[n]/255)*255):a[n]=Us(a[n]);return{data:a,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},BI=0,Ql=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BI++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ux(i[r].image)):s.push(Ux(i[r]))}else s=Ux(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function Ux(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?xp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var OI=0,Bx=new z,gn=class t extends Zi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Yi,i=Yi,s=mn,r=ks,o=Ii,l=In,u=t.DEFAULT_ANISOTROPY,c=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OI++}),this.uuid=Ur(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bx).x}get height(){return this.source.getSize(Bx).y}get depth(){return this.source.getSize(Bx).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){Qe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Qe(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case mp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case mp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=gy;gn.DEFAULT_ANISOTROPY=1;var ky=class ky{constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],c=l[4],p=l[8],d=l[1],h=l[5],x=l[9],S=l[2],g=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(p-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(p+S)<.1&&Math.abs(x+g)<.1&&Math.abs(u+h+f-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let v=(u+1)/2,_=(h+1)/2,T=(f+1)/2,A=(c+d)/4,y=(p+S)/4,L=(x+g)/4;return v>_&&v>T?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=A/n,s=y/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=L/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=y/s,i=L/s),this.set(n,i,s,a),this}let m=Math.sqrt((g-x)*(g-x)+(p-S)*(p-S)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(p-S)/m,this.z=(d-c)/m,this.w=Math.acos((u+h+f-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=It(this.x,e.x,a.x),this.y=It(this.y,e.y,a.y),this.z=It(this.z,e.z,a.z),this.w=It(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=It(this.x,e,a),this.y=It(this.y,e,a),this.z=It(this.z,e,a),this.w=It(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ky.prototype.isVector4=!0;var da=ky,yp=class extends Zi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new da(0,0,e,a),this.scissorTest=!1,this.viewport=new da(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new gn({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Ql(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oa=class extends yp{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},kc=class extends gn{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Xa,this.minFilter=Xa,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sp=class extends gn{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Xa,this.minFilter=Xa,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Op=class Op{constructor(e,a,n,i,s,r,o,l,u,c,p,d,h,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,c,p,d,h,x,S,g)}set(e,a,n,i,s,r,o,l,u,c,p,d,h,x,S,g){let f=this.elements;return f[0]=e,f[4]=a,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=u,f[6]=c,f[10]=p,f[14]=d,f[3]=h,f[7]=x,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Op().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/Il.setFromMatrixColumn(e,0).length(),s=1/Il.setFromMatrixColumn(e,1).length(),r=1/Il.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=r*c,h=r*p,x=o*c,S=o*p;a[0]=l*c,a[4]=-l*p,a[8]=u,a[1]=h+x*u,a[5]=d-S*u,a[9]=-o*l,a[2]=S-d*u,a[6]=x+h*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*c,h=l*p,x=u*c,S=u*p;a[0]=d+S*o,a[4]=x*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*c,a[9]=-o,a[2]=h*o-x,a[6]=S+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*c,h=l*p,x=u*c,S=u*p;a[0]=d-S*o,a[4]=-r*p,a[8]=x+h*o,a[1]=h+x*o,a[5]=r*c,a[9]=S-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*c,h=r*p,x=o*c,S=o*p;a[0]=l*c,a[4]=x*u-h,a[8]=d*u+S,a[1]=l*p,a[5]=S*u+d,a[9]=h*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,h=r*u,x=o*l,S=o*u;a[0]=l*c,a[4]=S-d*p,a[8]=x*p+h,a[1]=p,a[5]=r*c,a[9]=-o*c,a[2]=-u*c,a[6]=h*p+x,a[10]=d-S*p}else if(e.order==="XZY"){let d=r*l,h=r*u,x=o*l,S=o*u;a[0]=l*c,a[4]=-p,a[8]=u*c,a[1]=d*p+S,a[5]=r*c,a[9]=h*p-x,a[2]=x*p-h,a[6]=o*c,a[10]=S*p+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(FI,e,kI)}lookAt(e,a,n){let i=this.elements;return Xn.subVectors(e,a),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),_r.crossVectors(n,Xn),_r.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),_r.crossVectors(n,Xn)),_r.normalize(),Dh.crossVectors(Xn,_r),i[0]=_r.x,i[4]=Dh.x,i[8]=Xn.x,i[1]=_r.y,i[5]=Dh.y,i[9]=Xn.y,i[2]=_r.z,i[6]=Dh.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],c=n[1],p=n[5],d=n[9],h=n[13],x=n[2],S=n[6],g=n[10],f=n[14],m=n[3],v=n[7],_=n[11],T=n[15],A=i[0],y=i[4],L=i[8],N=i[12],I=i[1],k=i[5],V=i[9],Y=i[13],P=i[2],j=i[6],ee=i[10],G=i[14],he=i[3],K=i[7],ne=i[11],fe=i[15];return s[0]=r*A+o*I+l*P+u*he,s[4]=r*y+o*k+l*j+u*K,s[8]=r*L+o*V+l*ee+u*ne,s[12]=r*N+o*Y+l*G+u*fe,s[1]=c*A+p*I+d*P+h*he,s[5]=c*y+p*k+d*j+h*K,s[9]=c*L+p*V+d*ee+h*ne,s[13]=c*N+p*Y+d*G+h*fe,s[2]=x*A+S*I+g*P+f*he,s[6]=x*y+S*k+g*j+f*K,s[10]=x*L+S*V+g*ee+f*ne,s[14]=x*N+S*Y+g*G+f*fe,s[3]=m*A+v*I+_*P+T*he,s[7]=m*y+v*k+_*j+T*K,s[11]=m*L+v*V+_*ee+T*ne,s[15]=m*N+v*Y+_*G+T*fe,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],p=e[6],d=e[10],h=e[14],x=e[3],S=e[7],g=e[11],f=e[15],m=l*h-u*d,v=o*h-u*p,_=o*d-l*p,T=r*h-u*c,A=r*d-l*c,y=r*p-o*c;return a*(S*m-g*v+f*_)-n*(x*m-g*T+f*A)+i*(x*v-S*T+f*y)-s*(x*_-S*A+g*y)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return a*(r*c-o*u)-n*(s*c-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],p=e[9],d=e[10],h=e[11],x=e[12],S=e[13],g=e[14],f=e[15],m=a*o-n*r,v=a*l-i*r,_=a*u-s*r,T=n*l-i*o,A=n*u-s*o,y=i*u-s*l,L=c*S-p*x,N=c*g-d*x,I=c*f-h*x,k=p*g-d*S,V=p*f-h*S,Y=d*f-h*g,P=m*Y-v*V+_*k+T*I-A*N+y*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/P;return e[0]=(o*Y-l*V+u*k)*j,e[1]=(i*V-n*Y-s*k)*j,e[2]=(S*y-g*A+f*T)*j,e[3]=(d*A-p*y-h*T)*j,e[4]=(l*I-r*Y-u*N)*j,e[5]=(a*Y-i*I+s*N)*j,e[6]=(g*_-x*y-f*v)*j,e[7]=(c*y-d*_+h*v)*j,e[8]=(r*V-o*I+u*L)*j,e[9]=(n*I-a*V-s*L)*j,e[10]=(x*A-S*_+f*m)*j,e[11]=(p*_-c*A-h*m)*j,e[12]=(o*N-r*k-l*L)*j,e[13]=(a*k-n*N+i*L)*j,e[14]=(S*v-x*T-g*m)*j,e[15]=(c*T-p*v+d*m)*j,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,c*o+n,c*l-i*r,0,u*l-i*o,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,c=r+r,p=o+o,d=s*u,h=s*c,x=s*p,S=r*c,g=r*p,f=o*p,m=l*u,v=l*c,_=l*p,T=n.x,A=n.y,y=n.z;return i[0]=(1-(S+f))*T,i[1]=(h+_)*T,i[2]=(x-v)*T,i[3]=0,i[4]=(h-_)*A,i[5]=(1-(d+f))*A,i[6]=(g+m)*A,i[7]=0,i[8]=(x+v)*y,i[9]=(g-m)*y,i[10]=(1-(d+S))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=Il.set(i[0],i[1],i[2]).length(),o=Il.set(i[4],i[5],i[6]).length(),l=Il.set(i[8],i[9],i[10]).length();s<0&&(r=-r),bi.copy(this);let u=1/r,c=1/o,p=1/l;return bi.elements[0]*=u,bi.elements[1]*=u,bi.elements[2]*=u,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,a.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=di,l=!1){let u=this.elements,c=2*s/(a-e),p=2*s/(n-i),d=(a+e)/(a-e),h=(n+i)/(n-i),x,S;if(l)x=s/(r-s),S=r*s/(r-s);else if(o===di)x=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===Zl)x=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=di,l=!1){let u=this.elements,c=2/(a-e),p=2/(n-i),d=-(a+e)/(a-e),h=-(n+i)/(n-i),x,S;if(l)x=1/(r-s),S=r/(r-s);else if(o===di)x=-2/(r-s),S=-(r+s)/(r-s);else if(o===Zl)x=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}};Op.prototype.isMatrix4=!0;var kt=Op,Il=new z,bi=new kt,FI=new z(0,0,0),kI=new z(1,1,1),_r=new z,Dh=new z,Xn=new z,u1=new kt,c1=new Ki,Ji=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],c=i[9],p=i[2],d=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-It(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-It(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-It(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return u1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(u1,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return c1.setFromEuler(this),this.setFromQuaternion(c1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var jl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zI=0,d1=new z,El=new Ki,Is=new kt,Ph=new z,_c=new z,HI=new z,GI=new Ki,f1=new z(1,0,0),h1=new z(0,1,0),p1=new z(0,0,1),m1={type:"added"},VI={type:"removed"},Rl={type:"childadded",child:null},Ox={type:"childremoved",child:null},_a=class t extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zI++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,a=new Ji,n=new Ki,i=new z(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new ct}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return El.setFromAxisAngle(e,a),this.quaternion.multiply(El),this}rotateOnWorldAxis(e,a){return El.setFromAxisAngle(e,a),this.quaternion.premultiply(El),this}rotateX(e){return this.rotateOnAxis(f1,e)}rotateY(e){return this.rotateOnAxis(h1,e)}rotateZ(e){return this.rotateOnAxis(p1,e)}translateOnAxis(e,a){return d1.copy(e).applyQuaternion(this.quaternion),this.position.add(d1.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(f1,e)}translateY(e){return this.translateOnAxis(h1,e)}translateZ(e){return this.translateOnAxis(p1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Ph.copy(e):Ph.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_c.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(_c,Ph,this.up):Is.lookAt(Ph,_c,this.up),this.quaternion.setFromRotationMatrix(Is),i&&(Is.extractRotation(i.matrixWorld),El.setFromRotationMatrix(Is),this.quaternion.premultiply(El.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(m1),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(VI),Ox.child=e,this.dispatchEvent(Ox),Ox.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(m1),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,e,HI),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,GI,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),p=r(e.shapes),d=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_a.DEFAULT_UP=new z(0,1,0);_a.DEFAULT_MATRIX_AUTO_UPDATE=!0;_a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ia=class extends _a{constructor(){super(),this.isGroup=!0,this.type="Group"}},qI={type:"move"},$l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ia,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ia,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ia,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let S of e.hand.values()){let g=a.getJointPose(S,n),f=this._getHandJoint(u,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=c.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&d>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qI)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Ia;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},vC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Nh={h:0,s:0,l:0};function Fx(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Xe=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=wa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=Ct.workingColorSpace){return this.r=e,this.g=a,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=Ct.workingColorSpace){if(e=wy(e,1),a=It(a,0,1),n=It(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Fx(r,s,e+1/3),this.g=Fx(r,s,e),this.b=Fx(r,s,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,a=wa){function n(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=wa){let n=vC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=Xl(e.r),this.g=Xl(e.g),this.b=Xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wa){return Ct.workingToColorSpace(rn.copy(this),e),Math.round(It(rn.r*255,0,255))*65536+Math.round(It(rn.g*255,0,255))*256+Math.round(It(rn.b*255,0,255))}getHexString(e=wa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Ct.workingColorSpace){Ct.workingToColorSpace(rn.copy(this),a);let n=rn.r,i=rn.g,s=rn.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=c<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,a=Ct.workingColorSpace){return Ct.workingToColorSpace(rn.copy(this),a),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=wa){Ct.workingToColorSpace(rn.copy(this),e);let a=rn.r,n=rn.g,i=rn.b;return e!==wa?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+a,Mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Mr),e.getHSL(Nh);let n=Pc(Mr.h,Nh.h,a),i=Pc(Mr.s,Nh.s,a),s=Pc(Mr.l,Nh.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Xe;Xe.NAMES=vC;var zc=class t{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=a}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vo=class extends _a{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},Ci=new z,Es=new z,kx=new z,Rs=new z,Dl=new z,Pl=new z,g1=new z,zx=new z,Hx=new z,Gx=new z,Vx=new da,qx=new da,Wx=new da,Ns=class t{constructor(e=new z,a=new z,n=new z){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Ci.subVectors(e,a),i.cross(Ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Ci.subVectors(i,a),Es.subVectors(n,a),kx.subVectors(e,a);let r=Ci.dot(Ci),o=Ci.dot(Es),l=Ci.dot(kx),u=Es.dot(Es),c=Es.dot(kx),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,h=(u*l-o*c)*d,x=(r*c-o*l)*d;return s.set(1-h-x,x,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rs.x),l.addScaledVector(r,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Vx.setScalar(0),qx.setScalar(0),Wx.setScalar(0),Vx.fromBufferAttribute(e,a),qx.fromBufferAttribute(e,n),Wx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Vx,s.x),r.addScaledVector(qx,s.y),r.addScaledVector(Wx,s.z),r}static isFrontFacing(e,a,n,i){return Ci.subVectors(n,a),Es.subVectors(e,a),Ci.cross(Es).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Ci.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;Dl.subVectors(i,n),Pl.subVectors(s,n),zx.subVectors(e,n);let l=Dl.dot(zx),u=Pl.dot(zx);if(l<=0&&u<=0)return a.copy(n);Hx.subVectors(e,i);let c=Dl.dot(Hx),p=Pl.dot(Hx);if(c>=0&&p<=c)return a.copy(i);let d=l*p-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),a.copy(n).addScaledVector(Dl,r);Gx.subVectors(e,s);let h=Dl.dot(Gx),x=Pl.dot(Gx);if(x>=0&&h<=x)return a.copy(s);let S=h*u-l*x;if(S<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(Pl,o);let g=c*x-h*p;if(g<=0&&p-c>=0&&h-x>=0)return g1.subVectors(s,i),o=(p-c)/(p-c+(h-x)),a.copy(i).addScaledVector(g1,o);let f=1/(g+S+d);return r=S*f,o=d*f,a.copy(n).addScaledVector(Dl,r).addScaledVector(Pl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new z(1/0,1/0,1/0),a=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(Li.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(Li.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=Li.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Li):Li.fromBufferAttribute(s,r),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uh.copy(n.boundingBox)),Uh.applyMatrix4(e.matrixWorld),this.union(Uh)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mc),Bh.subVectors(this.max,Mc),Nl.subVectors(e.a,Mc),Ul.subVectors(e.b,Mc),Bl.subVectors(e.c,Mc),br.subVectors(Ul,Nl),Cr.subVectors(Bl,Ul),go.subVectors(Nl,Bl);let a=[0,-br.z,br.y,0,-Cr.z,Cr.y,0,-go.z,go.y,br.z,0,-br.x,Cr.z,0,-Cr.x,go.z,0,-go.x,-br.y,br.x,0,-Cr.y,Cr.x,0,-go.y,go.x,0];return!Xx(a,Nl,Ul,Bl,Bh)||(a=[1,0,0,0,1,0,0,0,1],!Xx(a,Nl,Ul,Bl,Bh))?!1:(Oh.crossVectors(br,Cr),a=[Oh.x,Oh.y,Oh.z],Xx(a,Nl,Ul,Bl,Bh))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ds=[new z,new z,new z,new z,new z,new z,new z,new z],Li=new z,Uh=new Qi,Nl=new z,Ul=new z,Bl=new z,br=new z,Cr=new z,go=new z,Mc=new z,Bh=new z,Oh=new z,xo=new z;function Xx(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){xo.fromArray(t,s);let o=i.x*Math.abs(xo.x)+i.y*Math.abs(xo.y)+i.z*Math.abs(xo.z),l=e.dot(xo),u=a.dot(xo),c=n.dot(xo);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Aa=new z,Fh=new ze,WI=0,Tn=class extends Zi{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WI++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Ty,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Fh.fromBufferAttribute(this,a),Fh.applyMatrix3(e),this.setXY(a,Fh.x,Fh.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Aa.fromBufferAttribute(this,a),Aa.applyMatrix3(e),this.setXYZ(a,Aa.x,Aa.y,Aa.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Aa.fromBufferAttribute(this,a),Aa.applyMatrix4(e),this.setXYZ(a,Aa.x,Aa.y,Aa.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Aa.fromBufferAttribute(this,a),Aa.applyNormalMatrix(e),this.setXYZ(a,Aa.x,Aa.y,Aa.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Aa.fromBufferAttribute(this,a),Aa.transformDirection(e),this.setXYZ(a,Aa.x,Aa.y,Aa.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Ey(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):Ry(e,this.array)}};var Hc=class extends Tn{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var Gc=class extends Tn{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var Yt=class extends Tn{constructor(e,a,n){super(new Float32Array(e),a,n)}},XI=new Qi,bc=new z,Yx=new z,ji=class{constructor(e=new z,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):XI.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bc.subVectors(e,this.center);let a=bc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(bc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yx.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bc.copy(e.center).add(Yx)),this.expandByPoint(bc.copy(e.center).sub(Yx))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},YI=0,ci=new kt,Zx=new _a,Ol=new z,Yn=new Qi,Cc=new Qi,Wa=new z,Ea=class t extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YI++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yI(e)?Gc:Hc)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,a,n){return ci.makeTranslation(e,a,n),this.applyMatrix4(ci),this}scale(e,a,n){return ci.makeScale(e,a,n),this.applyMatrix4(ci),this}lookAt(e){return Zx.lookAt(e),Zx.updateMatrix(),this.applyMatrix4(Zx.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ol).negate(),this.translate(Ol.x,Ol.y,Ol.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(Wa),Wa.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Cc.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(Yn.min,Cc.min),Yn.expandByPoint(Wa),Wa.addVectors(Yn.max,Cc.max),Yn.expandByPoint(Wa)):(Yn.expandByPoint(Cc.min),Yn.expandByPoint(Cc.max))}Yn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Wa.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wa));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Wa.fromBufferAttribute(o,u),l&&(Ol.fromBufferAttribute(e,u),Wa.add(Ol)),i=Math.max(i,n.distanceToSquared(Wa))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let c=new z,p=new z,d=new z,h=new ze,x=new ze,S=new ze,g=new z,f=new z;function m(N,I,k){u[N]=u[I]=u[k]=1,c.fromBufferAttribute(n,N),p.fromBufferAttribute(n,I),d.fromBufferAttribute(n,k),h.fromBufferAttribute(s,N),x.fromBufferAttribute(s,I),S.fromBufferAttribute(s,k),p.sub(c),d.sub(c),x.sub(h),S.sub(h);let V=1/(x.x*S.y-S.x*x.y);isFinite(V)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(V),f.copy(d).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(V),o[N].add(g),o[I].add(g),o[k].add(g),l[N].add(f),l[I].add(f),l[k].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,I=v.length;N<I;++N){let k=v[N],V=k.start,Y=k.count;for(let P=V,j=V+Y;P<j;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new z,T=new z,A=new z,y=new z;function L(N){A.fromBufferAttribute(i,N),y.copy(A);let I=o[N];_.copy(I),_.sub(A.multiplyScalar(A.dot(I))).normalize(),T.crossVectors(y,I);let V=T.dot(l[N])<0?-1:1;r.setXYZW(N,_.x,_.y,_.z,V)}for(let N=0,I=n.count;N<I;++N)u[N]&&L(N);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new Tn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,r=new z,o=new z,l=new z,u=new z,c=new z,p=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){let x=e.getX(d+0),S=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,S),r.fromBufferAttribute(a,g),c.subVectors(r,s),p.subVectors(i,s),c.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,g),o.add(c),l.add(c),u.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,h=a.count;d<h;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),c.subVectors(r,s),p.subVectors(i,s),c.cross(p),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Wa.fromBufferAttribute(e,a),Wa.normalize(),e.setXYZ(a,Wa.x,Wa.y,Wa.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,p=o.normalized,d=new u.constructor(l.length*c),h=0,x=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?h=l[S]*o.data.stride+o.offset:h=l[S]*c;for(let f=0;f<c;f++)d[x++]=u[h++]}return new Tn(d,c,p)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,p=u.length;c<p;c++){let d=u[c],h=e(d,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,d=u.length;p<d;p++){let h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(a))}let s=e.morphAttributes;for(let u in s){let c=[],p=s[u];for(let d=0,h=p.length;d<h;d++)c.push(p[d].clone(a));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vp=class{constructor(e,a){this.isInterleavedBuffer=!0,this.array=e,this.stride=a,this.count=e!==void 0?e.length/a:0,this.usage=Ty,this.updateRanges=[],this.version=0,this.uuid=Ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,a,n){e*=this.stride,n*=a.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=a.array[n+i];return this}set(e,a=0){return this.array.set(e,a),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=x1(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[a]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=x1(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:a,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function x1(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Ur()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var pn=new z,Vc=class t{constructor(e,a,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=a,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Tm(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let a=0,n=this.data.count;a<n;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix4(e),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)pn.fromBufferAttribute(this,a),pn.applyNormalMatrix(e),this.setXYZ(a,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)pn.fromBufferAttribute(this,a),pn.transformDirection(e),this.setXYZ(a,pn.x,pn.y,pn.z);return this}getComponent(e,a){let n=this.array[e*this.data.stride+this.offset+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+a]=n,this}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset]=a,this}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+1]=a,this}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+2]=a,this}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+3]=a,this}getX(e){let a=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(a=this._denormalize(a)),a}getY(e){let a=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(a=this._denormalize(a)),a}getZ(e){let a=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(a=this._denormalize(a)),a}getW(e){let a=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(a=this._denormalize(a)),a}setXY(e,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.data.array[e+0]=a,this.data.array[e+1]=n,this}setXYZ(e,a,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Fc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return new Tn(new this.array.constructor(a),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Ey(e,this.data.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):Ry(e,this.data.array)}},Kx=new z,ZI=new z,KI=new ct,Ti=class{constructor(e=new z(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Kx.subVectors(n,a).cross(ZI.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(Kx),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||KI.getNormalMatrix(e),i=this.coplanarPoint(Kx).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},JI=0,fi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JI++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=uu,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=py,this.blendDst=my,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=op,this.stencilZFail=op,this.stencilZPass=op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){Qe(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){Qe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_o=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fl,Lc=new z,kl=new z,zl=new z,Hl=new ze,Tc=new ze,_C=new kt,kh=new z,Ac=new z,zh=new z,y1=new ze,Jx=new ze,S1=new ze,eu=class extends _a{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",Fl===void 0){Fl=new Ea;let a=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vp(a,5);Fl.setIndex([0,1,2,0,2,3]),Fl.setAttribute("position",new Vc(n,3,0,!1)),Fl.setAttribute("uv",new Vc(n,2,3,!1))}this.geometry=Fl,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,a){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kl.setFromMatrixScale(this.matrixWorld),_C.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kl.multiplyScalar(-zl.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let r=this.center;Hh(kh.set(-.5,-.5,0),zl,r,kl,i,s),Hh(Ac.set(.5,-.5,0),zl,r,kl,i,s),Hh(zh.set(.5,.5,0),zl,r,kl,i,s),y1.set(0,0),Jx.set(1,0),S1.set(1,1);let o=e.ray.intersectTriangle(kh,Ac,zh,!1,Lc);if(o===null&&(Hh(Ac.set(-.5,.5,0),zl,r,kl,i,s),Jx.set(0,1),o=e.ray.intersectTriangle(kh,zh,Ac,!1,Lc),o===null))return;let l=e.ray.origin.distanceTo(Lc);l<e.near||l>e.far||a.push({distance:l,point:Lc.clone(),uv:Ns.getInterpolation(Lc,kh,Ac,zh,y1,Jx,S1,new ze),face:null,object:this})}copy(e,a){return super.copy(e,a),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let a=super.toJSON(e);return a.object.center=this.center.toArray(),a}};function Hh(t,e,a,n,i,s){Hl.subVectors(t,a).addScalar(.5).multiply(n),i!==void 0?(Tc.x=s*Hl.x-i*Hl.y,Tc.y=i*Hl.x+s*Hl.y):Tc.copy(Hl),t.copy(e),t.x+=Tc.x,t.y+=Tc.y,t.applyMatrix4(_C)}var Ps=new z,Qx=new z,Gh=new z,Vh=new z,Mo=class{constructor(e=new z,a=new z(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Ps.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,a),Ps.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Qx.copy(e).add(a).multiplyScalar(.5),Gh.copy(a).sub(e).normalize(),Vh.copy(this.origin).sub(Qx);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Gh),o=Vh.dot(this.direction),l=-Vh.dot(Gh),u=Vh.lengthSq(),c=Math.abs(1-r*r),p,d,h,x;if(c>0)if(p=r*l-o,d=r*o-l,x=s*c,p>=0)if(d>=-x)if(d<=x){let S=1/c;p*=S,d*=S,h=p*(p+r*d+2*o)+d*(r*p+d+2*l)+u}else d=s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d=-s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d<=-x?(p=Math.max(0,-(-r*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u):d<=x?(p=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+u):(p=Math.max(0,-(r*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u);else d=r>0?-s:s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Qx).addScaledVector(Gh,d),h}intersectSphere(e,a){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let n=Ps.dot(this.direction),i=Ps.dot(Ps)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,p=e.x-r.x,d=e.y-r.y,h=e.z-r.z,x=a.x-r.x,S=a.y-r.y,g=a.z-r.z,f=n.x-r.x,m=n.y-r.y,v=n.z-r.z,_=Math.abs(l),T=Math.abs(u),A=Math.abs(c),y,L,N,I,k,V,Y,P,j,ee,G,he;if(_>=T&&_>=A?(N=l,V=p,j=x,he=f,l>=0?(y=u,L=c,I=d,k=h,Y=S,P=g,ee=m,G=v):(y=c,L=u,I=h,k=d,Y=g,P=S,ee=v,G=m)):T>=A?(N=u,V=d,j=S,he=m,u>=0?(y=c,L=l,I=h,k=p,Y=g,P=x,ee=v,G=f):(y=l,L=c,I=p,k=h,Y=x,P=g,ee=f,G=v)):(N=c,V=h,j=g,he=v,c>=0?(y=l,L=u,I=p,k=d,Y=x,P=S,ee=f,G=m):(y=u,L=l,I=d,k=p,Y=S,P=x,ee=m,G=f)),N===0)return null;let K=y/N,ne=L/N,fe=1/N,Ie=I-K*V,Ye=k-ne*V,ae=Y-K*j,Ae=P-ne*j,Oe=ee-K*he,We=G-ne*he,Le=Oe*Ae-We*ae,nt=Ie*We-Ye*Oe,Zt=ae*Ye-Ae*Ie;if(i){if(Le<0||nt<0||Zt<0)return null}else if((Le<0||nt<0||Zt<0)&&(Le>0||nt>0||Zt>0))return null;let Pe=Le+nt+Zt;if(Pe===0)return null;let _t=fe*(Le*V+nt*j+Zt*he);return(Pe>0?_t<0:_t>0)?null:this.at(_t/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},v1=new kt,yo=new Mo,qh=new ji,_1=new z,Wh=new z,Xh=new z,Yh=new z,jx=new z,Zh=new z,M1=new z,Kh=new z,zt=class extends _a{constructor(e=new Ea,a=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Zh.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=o[l],p=s[l];c!==0&&(jx.fromBufferAttribute(p,e),r?Zh.addScaledVector(jx,c):Zh.addScaledVector(jx.sub(a),c))}a.add(Zh)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qh.copy(n.boundingSphere),qh.applyMatrix4(s),yo.copy(e.ray).recast(e.near),!(qh.containsPoint(yo.origin)===!1&&(yo.intersectSphere(qh,_1)===null||yo.origin.distanceToSquared(_1)>(e.far-e.near)**2))&&(v1.copy(s).invert(),yo.copy(e.ray).applyMatrix4(v1),!(n.boundingBox!==null&&yo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,yo)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,p=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,S=d.length;x<S;x++){let g=d[x],f=r[g.materialIndex],m=Math.max(g.start,h.start),v=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=m,T=v;_<T;_+=3){let A=o.getX(_),y=o.getX(_+1),L=o.getX(_+2);i=Jh(this,f,e,n,u,c,p,A,y,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let g=x,f=S;g<f;g+=3){let m=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);i=Jh(this,r,e,n,u,c,p,m,v,_),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,S=d.length;x<S;x++){let g=d[x],f=r[g.materialIndex],m=Math.max(g.start,h.start),v=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=m,T=v;_<T;_+=3){let A=_,y=_+1,L=_+2;i=Jh(this,f,e,n,u,c,p,A,y,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),S=Math.min(l.count,h.start+h.count);for(let g=x,f=S;g<f;g+=3){let m=g,v=g+1,_=g+2;i=Jh(this,r,e,n,u,c,p,m,v,_),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}}};function QI(t,e,a,n,i,s,r,o){let l;if(e.side===Fa?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Pr,o),l===null)return null;Kh.copy(o),Kh.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Kh);return u<a.near||u>a.far?null:{distance:u,point:Kh.clone(),object:t}}function Jh(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Wh),t.getVertexPosition(l,Xh),t.getVertexPosition(u,Yh);let c=QI(t,e,a,n,Wh,Xh,Yh,M1);if(c){let p=new z;Ns.getBarycoord(M1,Wh,Xh,Yh,p),i&&(c.uv=Ns.getInterpolatedAttribute(i,o,l,u,p,new ze)),s&&(c.uv1=Ns.getInterpolatedAttribute(s,o,l,u,p,new ze)),r&&(c.normal=Ns.getInterpolatedAttribute(r,o,l,u,p,new z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new z,materialIndex:0};Ns.getNormal(Wh,Xh,Yh,d.normal),c.face=d,c.barycoord=p}return c}var qc=class extends gn{constructor(e=null,a=1,n=1,i,s,r,o,l,u=Xa,c=Xa,p,d){super(null,r,o,l,u,c,i,s,p,d),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wc=class extends Tn{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gl=new kt,b1=new kt,Qh=[],C1=new Qi,jI=new kt,wc=new zt,Ic=new ji,Xc=class extends zt{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jI)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Gl),C1.copy(e.boundingBox).applyMatrix4(Gl),this.boundingBox.union(C1)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Gl),Ic.copy(e.boundingSphere).applyMatrix4(Gl),this.boundingSphere.union(Ic)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,a){return this.instanceColor===null?a.setRGB(1,1,1):a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){return a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(n),e.ray.intersectsSphere(Ic)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gl),b1.multiplyMatrices(n,Gl),wc.matrixWorld=b1,wc.raycast(e,Qh);for(let r=0,o=Qh.length;r<o;r++){let l=Qh[r];l.instanceId=s,l.object=this,a.push(l)}Qh.length=0}}setColorAt(e,a){return this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,a){return a.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(i*this.count),i,this.count,Xp,pi));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},So=new ji,$I=new ze(.5,.5),jh=new z,Tr=class{constructor(e=new Ti,a=new Ti,n=new Ti,i=new Ti,s=new Ti,r=new Ti){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=di,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],p=s[5],d=s[6],h=s[7],x=s[8],S=s[9],g=s[10],f=s[11],m=s[12],v=s[13],_=s[14],T=s[15];if(i[0].setComponents(u-r,h-c,f-x,T-m).normalize(),i[1].setComponents(u+r,h+c,f+x,T+m).normalize(),i[2].setComponents(u+o,h+p,f+S,T+v).normalize(),i[3].setComponents(u-o,h-p,f-S,T-v).normalize(),n)i[4].setComponents(l,d,g,_).normalize(),i[5].setComponents(u-l,h-d,f-g,T-_).normalize();else if(i[4].setComponents(u-l,h-d,f-g,T-_).normalize(),a===di)i[5].setComponents(u+l,h+d,f+g,T+_).normalize();else if(a===Zl)i[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),So.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(e){So.center.set(0,0,0);let a=$I.distanceTo(e.center);return So.radius=.7071067811865476+a,So.applyMatrix4(e.matrixWorld),this.intersectsSphere(So)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(jh.x=i.normal.x>0?e.max.x:e.min.x,jh.y=i.normal.y>0?e.max.y:e.min.y,jh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jh)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L1=new kt,_p=class t{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];L1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Tr),n[i].setFromProjectionMatrix(L1,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new Tr),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}};var tu=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mp=new z,bp=new z,T1=new kt,Ec=new Mo,$h=new ji,$x=new z,A1=new z,Yc=class extends _a{constructor(e=new Ea,a=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)Mp.fromBufferAttribute(a,i-1),bp.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=Mp.distanceTo(bp);e.setAttribute("lineDistance",new Yt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$h.copy(n.boundingSphere),$h.applyMatrix4(i),$h.radius+=s,e.ray.intersectsSphere($h)===!1)return;T1.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(T1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),x=Math.min(c.count,r.start+r.count);for(let S=h,g=x-1;S<g;S+=u){let f=c.getX(S),m=c.getX(S+1),v=ep(this,e,Ec,l,f,m,S);v&&a.push(v)}if(this.isLineLoop){let S=c.getX(x-1),g=c.getX(h),f=ep(this,e,Ec,l,S,g,x-1);f&&a.push(f)}}else{let h=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let S=h,g=x-1;S<g;S+=u){let f=ep(this,e,Ec,l,S,S+1,S);f&&a.push(f)}if(this.isLineLoop){let S=ep(this,e,Ec,l,x-1,h,x-1);S&&a.push(S)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ep(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(Mp.fromBufferAttribute(o,i),bp.fromBufferAttribute(o,s),a.distanceSqToSegment(Mp,bp,$x,A1)>n)return;$x.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo($x);if(!(u<e.near||u>e.far))return{distance:u,point:A1.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var au=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},w1=new kt,sy=new Mo,tp=new ji,ap=new z,Zc=class extends _a{constructor(e=new Ea,a=new au){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tp.copy(n.boundingSphere),tp.applyMatrix4(i),tp.radius+=s,e.ray.intersectsSphere(tp)===!1)return;w1.copy(i).invert(),sy.copy(e.ray).applyMatrix4(w1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let x=d,S=h;x<S;x++){let g=u.getX(x);ap.fromBufferAttribute(p,g),I1(ap,g,l,i,e,a,this)}}else{let d=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=d,S=h;x<S;x++)ap.fromBufferAttribute(p,x),I1(ap,x,l,i,e,a,this)}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function I1(t,e,a,n,i,s,r){let o=sy.distanceSqToPoint(t);if(o<a){let l=new z;sy.closestPointToPoint(t,l),l.applyMatrix4(n);let u=i.ray.origin.distanceTo(l);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Kc=class extends gn{constructor(e=[],a=wo,n,i,s,r,o,l,u,c){super(e,a,n,i,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends gn{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Os=class extends gn{constructor(e,a,n=wi,i,s,r,o=Xa,l=Xa,u,c=Bs,p=1){if(c!==Bs&&c!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:p};super(d,i,s,r,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},Jc=class extends Os{constructor(e,a=wi,n=wo,i,s,r=Xa,o=Xa,l,u=Bs){let c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qc=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class t extends Ea{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],p=[],d=0,h=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(p,2));function x(S,g,f,m,v,_,T,A,y,L,N){let I=_/y,k=T/L,V=_/2,Y=T/2,P=A/2,j=y+1,ee=L+1,G=0,he=0,K=new z;for(let ne=0;ne<ee;ne++){let fe=ne*k-Y;for(let Ie=0;Ie<j;Ie++){let Ye=Ie*I-V;K[S]=Ye*m,K[g]=fe*v,K[f]=P,u.push(K.x,K.y,K.z),K[S]=0,K[g]=0,K[f]=A>0?1:-1,c.push(K.x,K.y,K.z),p.push(Ie/y),p.push(1-ne/L),G+=1}}for(let ne=0;ne<L;ne++)for(let fe=0;fe<y;fe++){let Ie=d+fe+j*ne,Ye=d+fe+j*(ne+1),ae=d+(fe+1)+j*(ne+1),Ae=d+(fe+1)+j*ne;l.push(Ie,Ye,Ae),l.push(Ye,ae,Ae),he+=6}o.addGroup(h,he,N),h+=he,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bo=class t extends Ea{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let c=[],p=[],d=[],h=[],x=0,S=[],g=n/2,f=0;m(),r===!1&&(e>0&&v(!0),a>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(h,2));function m(){let _=new z,T=new z,A=0,y=(a-e)/n;for(let L=0;L<=s;L++){let N=[],I=L/s,k=I*(a-e)+e;for(let V=0;V<=i;V++){let Y=V/i,P=Y*l+o,j=Math.sin(P),ee=Math.cos(P);T.x=k*j,T.y=-I*n+g,T.z=k*ee,p.push(T.x,T.y,T.z),_.set(j,y,ee).normalize(),d.push(_.x,_.y,_.z),h.push(Y,1-I),N.push(x++)}S.push(N)}for(let L=0;L<i;L++)for(let N=0;N<s;N++){let I=S[N][L],k=S[N+1][L],V=S[N+1][L+1],Y=S[N][L+1];(e>0||N!==0)&&(c.push(I,k,Y),A+=3),(a>0||N!==s-1)&&(c.push(k,V,Y),A+=3)}u.addGroup(f,A,0),f+=A}function v(_){let T=x,A=new ze,y=new z,L=0,N=_===!0?e:a,I=_===!0?1:-1;for(let V=1;V<=i;V++)p.push(0,g*I,0),d.push(0,I,0),h.push(.5,.5),x++;let k=x;for(let V=0;V<=i;V++){let P=V/i*l+o,j=Math.cos(P),ee=Math.sin(P);y.x=N*ee,y.y=g*I,y.z=N*j,p.push(y.x,y.y,y.z),d.push(0,I,0),A.x=j*.5+.5,A.y=ee*.5*I+.5,h.push(A.x,A.y),x++}for(let V=0;V<i;V++){let Y=T+V,P=k+V;_===!0?c.push(P,P+1,Y):c.push(P+1,P,Y),L+=3}u.addGroup(f,L,_===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jc=class t extends Ea{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,c=l+1,p=e/o,d=a/l,h=[],x=[],S=[],g=[];for(let f=0;f<c;f++){let m=f*d-r;for(let v=0;v<u;v++){let _=v*p-s;x.push(_,-m,0),S.push(0,0,1),g.push(v/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){let v=m+u*f,_=m+u*(f+1),T=m+1+u*(f+1),A=m+1+u*f;h.push(v,_,A),h.push(_,T,A)}this.setIndex(h),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Ar=class t extends Ea{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],c=[],p=e,d=(a-e)/i,h=new z,x=new ze;for(let S=0;S<=i;S++){for(let g=0;g<=n;g++){let f=s+g/n*r;h.x=p*Math.cos(f),h.y=p*Math.sin(f),l.push(h.x,h.y,h.z),u.push(0,0,1),x.x=(h.x/a+1)/2,x.y=(h.y/a+1)/2,c.push(x.x,x.y)}p+=d}for(let S=0;S<i;S++){let g=S*(n+1);for(let f=0;f<n;f++){let m=f+g,v=m,_=m+n+1,T=m+n+2,A=m+1;o.push(v,_,A),o.push(_,T,A)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var nu=class t extends Ea{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,c=[],p=new z,d=new z,h=[],x=[],S=[],g=[];for(let f=0;f<=n;f++){let m=[],v=f/n,_=r+v*o,T=e*Math.cos(_),A=Math.sqrt(e*e-T*T),y=0;f===0&&r===0?y=.5/a:f===n&&l===Math.PI&&(y=-.5/a);for(let L=0;L<=a;L++){let N=L/a,I=i+N*s;p.x=-A*Math.cos(I),p.y=T,p.z=A*Math.sin(I),x.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),g.push(N+y,1-v),m.push(u++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<a;m++){let v=c[f][m+1],_=c[f][m],T=c[f+1][m],A=c[f+1][m+1];(f!==0||r>0)&&h.push(v,_,A),(f!==n-1||l<Math.PI)&&h.push(_,T,A)}this.setIndex(h),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Co=class t extends Ea{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],u=[],c=[],p=[],d=new z,h=new z,x=new z;for(let S=0;S<=n;S++){let g=r+S/n*o;for(let f=0;f<=i;f++){let m=f/i*s;h.x=(e+a*Math.cos(g))*Math.cos(m),h.y=(e+a*Math.cos(g))*Math.sin(m),h.z=a*Math.sin(g),u.push(h.x,h.y,h.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),x.subVectors(h,d).normalize(),c.push(x.x,x.y,x.z),p.push(f/i),p.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=i;g++){let f=(i+1)*S+g-1,m=(i+1)*(S-1)+g-1,v=(i+1)*(S-1)+g,_=(i+1)*S+g;l.push(f,m,_),l.push(m,v,_)}this.setIndex(l),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Eo(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(E1(i))i.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(E1(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function ln(t){let e={};for(let a=0;a<t.length;a++){let n=Eo(t[a]);for(let i in n)e[i]=n[i]}return e}function E1(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function eE(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function Dy(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Gs={clone:Eo,merge:ln},tE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ra=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tE,this.fragmentShader=aE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=eE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new da().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},iu=class extends Ra{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wr=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $c=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=kp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lp=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function np(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ir=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tp=class extends Ir{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ay,endingEnd:ay}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case ny:s=e,o=2*a-n;break;case iy:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ny:r=e,l=2*n-a;break;case iy:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,c=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(n-a)/(i-a),S=x*x,g=S*x,f=-d*g+2*d*S-d*x,m=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*x+1,v=(-1-h)*g+(1.5+h)*S+.5*x,_=h*g-h*S;for(let T=0;T!==o;++T)s[T]=f*r[c+T]+m*r[u+T]+v*r[l+T]+_*r[p+T];return s}},Ap=class extends Ir{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-a)/(i-a),p=1-c;for(let d=0;d!==o;++d)s[d]=r[u+d]*p+r[l+d]*c;return s}},wp=class extends Ir{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ip=class extends Ir{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let x=(n-a)/(i-a),S=1-x;for(let g=0;g!==o;++g)s[g]=r[u+g]*S+r[l+g]*x;return s}let d=o*2,h=e-1;for(let x=0;x!==o;++x){let S=r[u+x],g=r[l+x],f=h*d+x*2,m=p[f],v=p[f+1],_=e*d+x*2,T=c[_],A=c[_+1],y=iE(n,a,m,T,i);s[x]=MC(y,S,v,A,g)}return s}};function MC(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function nE(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function iE(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=MC(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=nE(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Zn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(a,this.TimeBufferType),this.values=Vl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),np(e.settings)&&(n.settings={inTangents:Vl(e.settings.inTangents,Array),outTangents:Vl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new Ip(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case Nc:a=this.InterpolantFactoryMethodDiscrete;break;case gp:a=this.InterpolantFactoryMethodLinear;break;case rp:a=this.InterpolantFactoryMethodSmooth;break;case ty:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nc;case this.InterpolantFactoryMethodLinear:return gp;case this.InterpolantFactoryMethodSmooth:return rp;case this.InterpolantFactoryMethodBezier:return ty}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;np(this.settings)&&(R1(this.settings.inTangents,e),R1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;np(this.settings)&&(D1(this.settings.inTangents,e),D1(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){at("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&SI(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){at("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rp,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let x=0;x!==n;++x){let S=a[p+x];if(S!==a[d+x]||S!==a[h+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,d=r*n;for(let h=0;h!==n;++h)a[d+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,np(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function R1(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function D1(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=gp;var Er=class extends Zn{constructor(e,a,n){super(e,a,n)}};Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Nc;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends Zn{constructor(e,a,n,i){super(e,a,n,i)}};Ep.prototype.ValueTypeName="color";var Rp=class extends Zn{constructor(e,a,n,i){super(e,a,n,i)}};Rp.prototype.ValueTypeName="number";var Dp=class extends Ir{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let c=u+o;u!==c;u+=4)Ki.slerpFlat(s,0,r,u-o,r,u,l);return s}},ed=class extends Zn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Dp(this.times,this.values,this.getValueSize(),e)}};ed.prototype.ValueTypeName="quaternion";ed.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Zn{constructor(e,a,n){super(e,a,n)}};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Nc;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pp=class extends Zn{constructor(e,a,n,i){super(e,a,n,i)}};Pp.prototype.ValueTypeName="vector";var Np=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,d=u.length;p<d;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bC=new Np,Up=class{constructor(e){this.manager=e!==void 0?e:bC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Up.DEFAULT_MATERIAL_NAME="__DEFAULT";var su=class extends _a{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},td=class extends su{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}toJSON(e){let a=super.toJSON(e);return a.object.groundColor=this.groundColor.getHex(),a}},ey=new kt,P1=new z,N1=new z,ad=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new da(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;P1.setFromMatrixPosition(e.matrixWorld),a.position.copy(P1),N1.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(N1),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){ey.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ey,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===Zl||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(ey)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new z,sp=new Ki,Xi=new z,nd=class extends _a{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ip,sp,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,sp,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){super.updateWorldMatrix(e,a,n),this.matrixWorld.decompose(ip,sp,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,sp,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Lr=new z,U1=new ze,B1=new ze,on=class extends nd{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,a){return this.getViewBounds(e,U1,B1),a.subVectors(B1,U1)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}};var ry=class extends ad{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Dr=class extends su{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ry}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}},Lo=class extends nd{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},oy=class extends ad{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ru=class extends su{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_a.DEFAULT_UP),this.updateMatrix(),this.target=new _a,this.shadow=new oy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}};var ql=-90,Wl=1,ou=class extends _a{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(ql,Wl,e,a);i.layers=this.layers,this.add(i);let s=new on(ql,Wl,e,a);s.layers=this.layers,this.add(s);let r=new on(ql,Wl,e,a);r.layers=this.layers,this.add(r);let o=new on(ql,Wl,e,a);o.layers=this.layers,this.add(o);let l=new on(ql,Wl,e,a);l.layers=this.layers,this.add(l);let u=new on(ql,Wl,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(a,c),e.setRenderTarget(p,d,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Bp=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},id=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sE(){this._document.hidden===!1&&this.reset()}var Py="\\[\\]\\.:\\/",rE=new RegExp("["+Py+"]","g"),Ny="[^"+Py+"]",oE="[^"+Py.replace("\\.","")+"]",lE=/((?:WC+[\/:])*)/.source.replace("WC",Ny),uE=/(WCOD+)?/.source.replace("WCOD",oE),cE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ny),dE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ny),fE=new RegExp("^"+lE+uE+cE+dE+"$"),hE=["material","materials","bones","map"],ly=class{constructor(e,a,n){let i=n||ra.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},ra=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rE,"")}static parseTrackName(e){let a=fE.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);hE.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;at("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ra.Composite=ly;ra.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ra.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ra.prototype.GetterByBindingType=[ra.prototype._getValue_direct,ra.prototype._getValue_array,ra.prototype._getValue_arrayElement,ra.prototype._getValue_toArray];ra.prototype.SetterByBindingTypeAndVersioning=[[ra.prototype._setValue_direct,ra.prototype._setValue_direct_setNeedsUpdate,ra.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ra.prototype._setValue_array,ra.prototype._setValue_array_setNeedsUpdate,ra.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ra.prototype._setValue_arrayElement,ra.prototype._setValue_arrayElement_setNeedsUpdate,ra.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ra.prototype._setValue_fromArray,ra.prototype._setValue_fromArray_setNeedsUpdate,ra.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _P=new Float32Array(1);var O1=new kt,sd=class{constructor(e,a,n=0,i=1/0){this.ray=new Mo(e,a),this.near=n,this.far=i,this.camera=null,this.layers=new jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,a){this.ray.set(e,a)}setFromCamera(e,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,a.projectionMatrix.elements[14]).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):at("Raycaster: Unsupported camera type: "+a.type)}setFromXRController(e){return O1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(O1),this}intersectObject(e,a=!0,n=[]){return uy(e,this,n,a),n.sort(F1),n}intersectObjects(e,a=!0,n=[]){for(let i=0,s=e.length;i<s;i++)uy(e[i],this,n,a);return n.sort(F1),n}};function F1(t,e){return t.distance-e.distance}function uy(t,e,a,n){let i=!0;if(t.layers.test(e.layers)&&t.raycast(e,a)===!1&&(i=!1),i===!0&&n===!0){let s=t.children;for(let r=0,o=s.length;r<o;r++)uy(s[r],e,a,!0)}}var rd=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let a=performance.now();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}};var zy=class zy{constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}};zy.prototype.isMatrix2=!0;var cy=zy;function Uy(t,e,a,n){let i=pE(n);switch(a){case _y:return t*e;case Xp:return t*e/i.components*i.byteLength;case Yp:return t*e/i.components*i.byteLength;case Nr:return t*e*2/i.components*i.byteLength;case Zp:return t*e*2/i.components*i.byteLength;case My:return t*e*3/i.components*i.byteLength;case Ii:return t*e*4/i.components*i.byteLength;case Kp:return t*e*4/i.components*i.byteLength;case gd:case xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yd:case Sd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qp:case $p:return Math.max(t,16)*Math.max(e,8)/4;case Jp:case jp:return Math.max(t,8)*Math.max(e,8)/2;case em:case tm:case nm:case im:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case am:case vd:case sm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case om:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case lm:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case um:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case cm:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case dm:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case fm:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hm:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case pm:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case mm:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case gm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case xm:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ym:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Sm:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case vm:case _m:case Mm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case bm:case Cm:return Math.ceil(t/4)*Math.ceil(e/4)*8;case _d:case Lm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function pE(t){switch(t){case In:case xy:return{byteLength:1,components:1};case du:case yy:case en:return{byteLength:2,components:1};case qp:case Wp:return{byteLength:2,components:4};case wi:case Vp:case pi:return{byteLength:4,components:1};case Sy:case vy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function WC(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function gE(t){let e=new WeakMap;function a(o,l){let u=o.array,c=o.usage,p=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let c=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,c);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],S=p[h];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++d,p[d]=S)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let S=p[h];t.bufferSubData(u,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var xE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yE=`#ifdef USE_ALPHAHASH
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
#endif`,SE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_E=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ME=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bE=`#ifdef USE_AOMAP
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
#endif`,CE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LE=`#ifdef USE_BATCHING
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
#endif`,TE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EE=`#ifdef USE_IRIDESCENCE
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
#endif`,RE=`#ifdef USE_BUMPMAP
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
#endif`,DE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,BE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,OE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zE=`#define PI 3.141592653589793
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
} // validated`,HE=`vec3 transformedNormal = objectNormal;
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
#endif`,GE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XE="gl_FragColor = linearToOutputTexel( gl_FragColor );",YE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZE=`#ifdef USE_ENVMAP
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
#endif`,KE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JE=`#ifdef USE_ENVMAP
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
#endif`,QE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jE=`#ifdef USE_ENVMAP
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
#endif`,$E=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n2=`#ifdef USE_GRADIENTMAP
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
}`,i2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l2=`#ifdef USE_ENVMAP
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
#endif`,u2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h2=`PhysicalMaterial material;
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
#endif`,p2=`uniform sampler2D dfgLUT;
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
}`,m2=`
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
#endif`,g2=`#if defined( RE_IndirectDiffuse )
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
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T2=`#if defined( USE_POINTS_UV )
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
#endif`,A2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E2=`#if defined( USE_MORPHCOLORS )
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
#endif`,R2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D2=`#ifdef USE_MORPHTARGETS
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
#endif`,P2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k2=`#ifdef USE_NORMALMAP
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
#endif`,z2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tR=`float getShadowMask() {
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
}`,aR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nR=`#ifdef USE_SKINNING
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
#endif`,iR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sR=`#ifdef USE_SKINNING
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
#endif`,rR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cR=`#ifdef USE_TRANSMISSION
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
#endif`,dR=`#ifdef USE_TRANSMISSION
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
#endif`,fR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xR=`uniform sampler2D t2D;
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
}`,yR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SR=`uniform float backgroundBlurriness;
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
}`,vR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_R=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MR=`#include <common>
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
}`,bR=`#if DEPTH_PACKING == 3200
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
}`,CR=`#define DISTANCE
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
}`,LR=`#define DISTANCE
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
}`,TR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wR=`uniform float scale;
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
}`,IR=`uniform vec3 diffuse;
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
}`,ER=`#include <common>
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
}`,RR=`uniform vec3 diffuse;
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
}`,DR=`#define LAMBERT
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
}`,PR=`#define LAMBERT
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
}`,NR=`#define MATCAP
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
}`,UR=`#define MATCAP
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
}`,BR=`#define NORMAL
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
}`,OR=`#define NORMAL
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
}`,FR=`#define PHONG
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
}`,kR=`#define PHONG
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
}`,zR=`#define STANDARD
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
}`,HR=`#define STANDARD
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
}`,GR=`#define TOON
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
}`,VR=`#define TOON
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
}`,qR=`uniform float size;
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
}`,WR=`uniform vec3 diffuse;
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
}`,XR=`#include <common>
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
}`,YR=`uniform vec3 color;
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
}`,ZR=`uniform float rotation;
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
}`,KR=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:xE,alphahash_pars_fragment:yE,alphamap_fragment:SE,alphamap_pars_fragment:vE,alphatest_fragment:_E,alphatest_pars_fragment:ME,aomap_fragment:bE,aomap_pars_fragment:CE,batching_pars_vertex:LE,batching_vertex:TE,begin_vertex:AE,beginnormal_vertex:wE,bsdfs:IE,iridescence_fragment:EE,bumpmap_pars_fragment:RE,clipping_planes_fragment:DE,clipping_planes_pars_fragment:PE,clipping_planes_pars_vertex:NE,clipping_planes_vertex:UE,color_fragment:BE,color_pars_fragment:OE,color_pars_vertex:FE,color_vertex:kE,common:zE,defaultnormal_vertex:HE,displacementmap_pars_vertex:GE,displacementmap_vertex:VE,emissivemap_fragment:qE,emissivemap_pars_fragment:WE,colorspace_fragment:XE,colorspace_pars_fragment:YE,envmap_fragment:ZE,envmap_common_pars_fragment:KE,envmap_pars_fragment:JE,envmap_pars_vertex:QE,envmap_physical_pars_fragment:l2,envmap_vertex:jE,fog_vertex:$E,fog_pars_vertex:e2,fog_fragment:t2,fog_pars_fragment:a2,gradientmap_pars_fragment:n2,lightmap_pars_fragment:i2,lights_lambert_fragment:s2,lights_lambert_pars_fragment:r2,lights_pars_begin:o2,lights_toon_fragment:u2,lights_toon_pars_fragment:c2,lights_phong_fragment:d2,lights_phong_pars_fragment:f2,lights_physical_fragment:h2,lights_physical_pars_fragment:p2,lights_fragment_begin:m2,lights_fragment_maps:g2,lights_fragment_end:x2,lightprobes_pars_fragment:y2,logdepthbuf_fragment:S2,logdepthbuf_pars_fragment:v2,logdepthbuf_pars_vertex:_2,logdepthbuf_vertex:M2,map_fragment:b2,map_pars_fragment:C2,map_particle_fragment:L2,map_particle_pars_fragment:T2,metalnessmap_fragment:A2,metalnessmap_pars_fragment:w2,morphinstance_vertex:I2,morphcolor_vertex:E2,morphnormal_vertex:R2,morphtarget_pars_vertex:D2,morphtarget_vertex:P2,normal_fragment_begin:N2,normal_fragment_maps:U2,normal_pars_fragment:B2,normal_pars_vertex:O2,normal_vertex:F2,normalmap_pars_fragment:k2,clearcoat_normal_fragment_begin:z2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:G2,iridescence_pars_fragment:V2,opaque_fragment:q2,packing:W2,premultiplied_alpha_fragment:X2,project_vertex:Y2,dithering_fragment:Z2,dithering_pars_fragment:K2,roughnessmap_fragment:J2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:j2,shadowmap_pars_vertex:$2,shadowmap_vertex:eR,shadowmask_pars_fragment:tR,skinbase_vertex:aR,skinning_pars_vertex:nR,skinning_vertex:iR,skinnormal_vertex:sR,specularmap_fragment:rR,specularmap_pars_fragment:oR,tonemapping_fragment:lR,tonemapping_pars_fragment:uR,transmission_fragment:cR,transmission_pars_fragment:dR,uv_pars_fragment:fR,uv_pars_vertex:hR,uv_vertex:pR,worldpos_vertex:mR,background_vert:gR,background_frag:xR,backgroundCube_vert:yR,backgroundCube_frag:SR,cube_vert:vR,cube_frag:_R,depth_vert:MR,depth_frag:bR,distance_vert:CR,distance_frag:LR,equirect_vert:TR,equirect_frag:AR,linedashed_vert:wR,linedashed_frag:IR,meshbasic_vert:ER,meshbasic_frag:RR,meshlambert_vert:DR,meshlambert_frag:PR,meshmatcap_vert:NR,meshmatcap_frag:UR,meshnormal_vert:BR,meshnormal_frag:OR,meshphong_vert:FR,meshphong_frag:kR,meshphysical_vert:zR,meshphysical_frag:HR,meshtoon_vert:GR,meshtoon_frag:VR,points_vert:qR,points_frag:WR,shadow_vert:XR,shadow_frag:YR,sprite_vert:ZR,sprite_frag:KR},Re={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},as={basic:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ln([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ln([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Xe(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ln([Re.points,Re.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ln([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ln([Re.common,Re.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ln([Re.sprite,Re.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ln([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ln([Re.lights,Re.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};as.physical={uniforms:ln([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Am={r:0,b:0,g:0},JR=new kt,XC=new ct;XC.set(-1,0,0,0,1,0,0,0,1);function QR(t,e,a,n,i,s){let r=new Xe(0),o=i===!0?0:1,l,u,c=null,p=0,d=null;function h(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){let _=m.backgroundBlurriness>0;v=e.get(v,_)}return v}function x(m){let v=!1,_=h(m);_===null?g(r,o):_&&_.isColor&&(g(_,1),v=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?a.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||v)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(m,v){let _=h(v);_&&_.isCubeTexture?(u===void 0&&(u=new zt(new An(1,1,1),new Ra({name:"BackgroundCubeMaterial",uniforms:Eo(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Fa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(JR.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(XC),u.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ut,(c!==_||p!==_.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=_,p=_.version,d=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new jc(2,2),new Ra({name:"BackgroundMaterial",uniforms:Eo(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||p!==_.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=_,p=_.version,d=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,v){m.getRGB(Am,Dy(t)),a.buffers.color.setClear(Am.r,Am.g,Am.b,v,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,v=1){r.set(m),o=v,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:x,addToRenderList:S,dispose:f}}function jR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(k,V,Y,P,j){let ee=!1,G=p(k,P,Y,V);s!==G&&(s=G,u(s.object)),ee=h(k,P,Y,j),ee&&x(k,P,Y,j),j!==null&&e.update(j,t.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,_(k,V,Y,P),j!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return t.createVertexArray()}function u(k){return t.bindVertexArray(k)}function c(k){return t.deleteVertexArray(k)}function p(k,V,Y,P){let j=P.wireframe===!0,ee=n[V.id];ee===void 0&&(ee={},n[V.id]=ee);let G=k.isInstancedMesh===!0?k.id:0,he=ee[G];he===void 0&&(he={},ee[G]=he);let K=he[Y.id];K===void 0&&(K={},he[Y.id]=K);let ne=K[j];return ne===void 0&&(ne=d(l()),K[j]=ne),ne}function d(k){let V=[],Y=[],P=[];for(let j=0;j<a;j++)V[j]=0,Y[j]=0,P[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:P,object:k,attributes:{},index:null}}function h(k,V,Y,P){let j=s.attributes,ee=V.attributes,G=0,he=Y.getAttributes();for(let K in he)if(he[K].location>=0){let fe=j[K],Ie=ee[K];if(Ie===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(Ie=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(Ie=k.instanceColor)),fe===void 0||fe.attribute!==Ie||Ie&&fe.data!==Ie.data)return!0;G++}return s.attributesNum!==G||s.index!==P}function x(k,V,Y,P){let j={},ee=V.attributes,G=0,he=Y.getAttributes();for(let K in he)if(he[K].location>=0){let fe=ee[K];fe===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor));let Ie={};Ie.attribute=fe,fe&&fe.data&&(Ie.data=fe.data),j[K]=Ie,G++}s.attributes=j,s.attributesNum=G,s.index=P}function S(){let k=s.newAttributes;for(let V=0,Y=k.length;V<Y;V++)k[V]=0}function g(k){f(k,0)}function f(k,V){let Y=s.newAttributes,P=s.enabledAttributes,j=s.attributeDivisors;Y[k]=1,P[k]===0&&(t.enableVertexAttribArray(k),P[k]=1),j[k]!==V&&(t.vertexAttribDivisor(k,V),j[k]=V)}function m(){let k=s.newAttributes,V=s.enabledAttributes;for(let Y=0,P=V.length;Y<P;Y++)V[Y]!==k[Y]&&(t.disableVertexAttribArray(Y),V[Y]=0)}function v(k,V,Y,P,j,ee,G){G===!0?t.vertexAttribIPointer(k,V,Y,j,ee):t.vertexAttribPointer(k,V,Y,P,j,ee)}function _(k,V,Y,P){S();let j=P.attributes,ee=Y.getAttributes(),G=V.defaultAttributeValues;for(let he in ee){let K=ee[he];if(K.location>=0){let ne=j[he];if(ne===void 0&&(he==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),he==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),ne!==void 0){let fe=ne.normalized,Ie=ne.itemSize,Ye=e.get(ne);if(Ye===void 0)continue;let ae=Ye.buffer,Ae=Ye.type,Oe=Ye.bytesPerElement,We=Ae===t.INT||Ae===t.UNSIGNED_INT||ne.gpuType===Vp;if(ne.isInterleavedBufferAttribute){let Le=ne.data,nt=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Zt=ne.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Pe=0;Pe<K.locationSize;Pe++)f(K.location+Pe,Le.meshPerAttribute);k.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Pe=0;Pe<K.locationSize;Pe++)g(K.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let Pe=0;Pe<K.locationSize;Pe++)v(K.location+Pe,Ie/K.locationSize,Ae,fe,nt*Oe,(Zt+Ie/K.locationSize*Pe)*Oe,We)}else{if(ne.isInstancedBufferAttribute){for(let Le=0;Le<K.locationSize;Le++)f(K.location+Le,ne.meshPerAttribute);k.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Le=0;Le<K.locationSize;Le++)g(K.location+Le);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let Le=0;Le<K.locationSize;Le++)v(K.location+Le,Ie/K.locationSize,Ae,fe,Ie*Oe,Ie/K.locationSize*Le*Oe,We)}}else if(G!==void 0){let fe=G[he];if(fe!==void 0)switch(fe.length){case 2:t.vertexAttrib2fv(K.location,fe);break;case 3:t.vertexAttrib3fv(K.location,fe);break;case 4:t.vertexAttrib4fv(K.location,fe);break;default:t.vertexAttrib1fv(K.location,fe)}}}}m()}function T(){N();for(let k in n){let V=n[k];for(let Y in V){let P=V[Y];for(let j in P){let ee=P[j];for(let G in ee)c(ee[G].object),delete ee[G];delete P[j]}}delete n[k]}}function A(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let Y in V){let P=V[Y];for(let j in P){let ee=P[j];for(let G in ee)c(ee[G].object),delete ee[G];delete P[j]}}delete n[k.id]}function y(k){for(let V in n){let Y=n[V];for(let P in Y){let j=Y[P];if(j[k.id]===void 0)continue;let ee=j[k.id];for(let G in ee)c(ee[G].object),delete ee[G];delete j[k.id]}}}function L(k){for(let V in n){let Y=n[V],P=k.isInstancedMesh===!0?k.id:0,j=Y[P];if(j!==void 0){for(let ee in j){let G=j[ee];for(let he in G)c(G[he].object),delete G[he];delete j[ee]}delete Y[P],Object.keys(Y).length===0&&delete n[V]}}}function N(){I(),r=!0,s!==i&&(s=i,u(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:L,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function $R(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,c){c!==0&&(t.drawArraysInstanced(n,l,u,c),a.update(u,n,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];a.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function e3(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==Ii&&n.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let L=y===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==In&&y!==pi&&!L&&n.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",c=l(u);c!==u&&(Qe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:_,maxSamples:T,samples:A}}function t3(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Ti,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||i;return i=d,n=p.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){a=c(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,f=t.get(p);if(!i||x===null||x.length===0||s&&!g)s?c(null):u();else{let m=s?0:n,v=m*4,_=f.clippingState||null;l.value=_,_=c(x,d,v,h);for(let T=0;T!==v;++T)_[T]=a[T];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(p,d,h,x){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=l.value,x!==!0||g===null){let f=h+S*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=h;v!==S;++v,_+=4)r.copy(p[v]).applyMatrix4(m,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Ld=class extends Oa{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Kc(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),s=new Ra({name:"CubemapFromEquirect",uniforms:Eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fa,blending:Fs});s.uniforms.tEquirect.value=a;let r=new zt(i,s),o=a.minFilter;return a.minFilter===ks&&(a.minFilter=mn),new ou(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},CC=256,a3=3,n3=20,YC=256,ZC=16,i3=3,s3=new z,r3=new Xe,hu=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ou(1,10,null),this._boxMesh=new zt(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=s3}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),c=this._getSourceTarget(!0);a>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(r3));let g=new ou(n,i,c);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=x,e.background=S,a>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=AC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=TC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(CC,Iy(e))}_fromTexture(e,a){e.mapping===wo||e.mapping===cu?this._setSize(e.image.length===0?CC:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=LC(e,!1,!1),n=Math.log2(e)-a3;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=LC(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===wo||e.mapping===cu?(this._cubemapMaterial===null&&(this._cubemapMaterial=AC()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=TC()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o3(),this._integrationMaterial=l3());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/ZC);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-i3)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(YC*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=u3());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function LC(t,e,a){return new Ld(t,{minFilter:ks,generateMipmaps:e,type:en,colorSpace:Uc,depthBuffer:a})}function Td(t,e,a){return new Ra({name:t,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:a,side:Fa,blending:Fs,depthTest:!1,depthWrite:!1})}function o3(){return Td("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${YC}u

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
	`)}function l3(){return Td("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ZC}},`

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
	`)}function u3(){return Td("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n3}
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
	`)}function TC(){return Td("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function AC(){return Td("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c3(t){let e=new WeakMap,a=new WeakMap,n=null;function i(d,h=!1){return d==null?null:h?r(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===zp||h===Hp)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new Ld(x.height);return S.fromEquirectangularTexture(t,d),e.set(d,S),d.addEventListener("dispose",u),o(S.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,x=h===zp||h===Hp,S=h===wo||h===cu;if(x||S){let g=a.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new hu(t)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,a.set(d,g),g.texture;if(g!==void 0)return g.texture;{let m=d.image;return x&&m&&m.height>0||S&&m&&l(m)?(n===null&&(n=new hu(t)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,a.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,h){return h===zp?d.mapping=wo:h===Hp&&(d.mapping=cu),d}function l(d){let h=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&h++;return h===x}function u(d){let h=d.target;h.removeEventListener("dispose",u);let x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function c(d){let h=d.target;h.removeEventListener("dispose",c);let x=a.get(h);x!==void 0&&(a.delete(h),x.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function d3(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Rc("WebGLRenderer: "+n+" extension not supported."),i}}}function f3(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete i[x.id],r.unregister(x);let S=s.get(x);S&&(e.remove(S),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function u(x,S){return i[S.id]!==void 0||(S.addEventListener("dispose",o),i[S.id]=new WeakRef(S),r.register(S,S.id,S),a.memory.geometries++),S}function c(x){let S=x.attributes;for(let g in S)e.update(S[g],t.ARRAY_BUFFER)}function p(x){let S=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,v=g.count>=65535?Gc:Hc,_=new v(Math.ceil(m/3)*6,1),T=_.array;if(S!==null){let y=S.array;f=S.version;for(let L=0,N=0;L<m;L+=3){let I=y[L+0],k=y[L+1],V=y[L+2];T[N++]=I,T[N++]=k,T[N++]=k,T[N++]=V,T[N++]=V,T[N++]=I}}else{f=g.version;for(let y=0,L=0;y<m;y+=3){let N=y+0,I=y+1,k=y+2;T[L++]=N,T[L++]=I,T[L++]=I,T[L++]=k,T[L++]=k,T[L++]=N}}_.version=f;let A=s.get(x);A&&e.remove(A),s.set(x,_)}function d(x){let S=s.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&p(x)}else p(x);return s.get(x)}function h(){for(let x in i){let S=i[x].deref();S!==void 0&&l(S)}}return{get:u,update:c,getWireframeAttribute:d,dispose:h}}function h3(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,d){t.drawElements(n,d,s,p*r),a.update(d,n,1)}function u(p,d,h){h!==0&&(t.drawElementsInstanced(n,d,s,p*r,h),a.update(d,n,h))}function c(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,h);let S=0;for(let g=0;g<h;g++)S+=d[g];a.update(S,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function p3(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:at("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function m3(t,e,a){let n=new WeakMap,i=new da;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==p){let N=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],v=0;h===!0&&(v=1),x===!0&&(v=2),S===!0&&(v=3);let _=o.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*T*4*p),y=new kc(A,_,T,p);y.type=pi,y.needsUpdate=!0;let L=v*4;for(let I=0;I<p;I++){let k=g[I],V=f[I],Y=m[I],P=_*T*4*I;for(let j=0;j<k.count;j++){let ee=j*L;h===!0&&(i.fromBufferAttribute(k,j),A[P+ee+0]=i.x,A[P+ee+1]=i.y,A[P+ee+2]=i.z,A[P+ee+3]=0),x===!0&&(i.fromBufferAttribute(V,j),A[P+ee+4]=i.x,A[P+ee+5]=i.y,A[P+ee+6]=i.z,A[P+ee+7]=0),S===!0&&(i.fromBufferAttribute(Y,j),A[P+ee+8]=i.x,A[P+ee+9]=i.y,A[P+ee+10]=i.z,A[P+ee+11]=Y.itemSize===4?i.w:1)}}d={count:p,texture:y,size:new ze(_,T)},n.set(o,d),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let S=0;S<u.length;S++)h+=u[S];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function g3(t,e,a,n,i){let s=new WeakMap;function r(u){let c=i.render.frame,p=u.geometry,d=e.get(u,p);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),a.remove(c.instanceMatrix),c.instanceColor!==null&&a.remove(c.instanceColor)}return{update:r,dispose:o}}var x3={[ud]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[dd]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[hd]:"AGX_TONE_MAPPING",[pd]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function y3(t,e,a,n,i,s){let r=new Oa(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Ea;c.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let p=new iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(c,p),h=new Lo(-1,1,1,-1,0,1),x=null,S=null,g=!1,f,m=null,v=[],_=!1;this.setSize=function(T,A){r.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let y=0;y<v.length;y++){let L=v[y];L.setSize&&L.setSize(T,A)}},this.setEffects=function(T){v=T,_=v.length>0&&v[0].isRenderPass===!0;let A=r.width,y=r.height;v.length>0&&o===null&&(o=new Oa(A,y,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new Oa(A,y,{type:en,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&v.some(N=>N.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&u===null&&(u=new Os(A,y),s===!0&&(u.format=zs,u.type=Io)),r.dispose(),r.depthTexture=L?u:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let N=0;N<v.length;N++){let I=v[N];I.setSize&&I.setSize(A,y),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(T,A){if(g||T.toneMapping===es&&v.length===0)return!1;if(m=A,A!==null){let y=A.width,L=A.height;(r.width!==y||r.height!==L)&&this.setSize(y,L)}return _===!1&&T.setRenderTarget(r),f=T.toneMapping,T.toneMapping=es,!0},this.hasRenderPass=function(){return _},this.end=function(T,A){T.toneMapping=f,g=!0;let y=r,L=o;for(let N=0;N<v.length;N++){let I=v[N];I.enabled!==!1&&(I.render(T,L,y,A),I.needsSwap!==!1&&(y=L,L=L===o?l:o))}if(x!==T.outputColorSpace||S!==T.toneMapping){x=T.outputColorSpace,S=T.toneMapping,p.defines={},Ct.getTransfer(x)===Ut&&(p.defines.SRGB_TRANSFER="");let N=x3[S];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(m),T.render(d,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}var KC=new gn,JC=new Os(1,1),QC=new Jc(1),jC=new kc,$C=new Sp,eL=new Kc,wC=[],IC=[],EC=new Float32Array(16),RC=new Float32Array(9),DC=new Float32Array(4);function pu(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=wC[i];if(s===void 0&&(s=new Float32Array(i),wC[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function ka(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function za(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Em(t,e){let a=IC[e];a===void 0&&(a=new Int32Array(e),IC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function S3(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function v3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ka(a,e))return;t.uniform2fv(this.addr,e),za(a,e)}}function _3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(ka(a,e))return;t.uniform3fv(this.addr,e),za(a,e)}}function M3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ka(a,e))return;t.uniform4fv(this.addr,e),za(a,e)}}function b3(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ka(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),za(a,e)}else{if(ka(a,n))return;DC.set(n),t.uniformMatrix2fv(this.addr,!1,DC),za(a,n)}}function C3(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ka(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),za(a,e)}else{if(ka(a,n))return;RC.set(n),t.uniformMatrix3fv(this.addr,!1,RC),za(a,n)}}function L3(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(ka(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),za(a,e)}else{if(ka(a,n))return;EC.set(n),t.uniformMatrix4fv(this.addr,!1,EC),za(a,n)}}function T3(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function A3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ka(a,e))return;t.uniform2iv(this.addr,e),za(a,e)}}function w3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(ka(a,e))return;t.uniform3iv(this.addr,e),za(a,e)}}function I3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ka(a,e))return;t.uniform4iv(this.addr,e),za(a,e)}}function E3(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function R3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(ka(a,e))return;t.uniform2uiv(this.addr,e),za(a,e)}}function D3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(ka(a,e))return;t.uniform3uiv(this.addr,e),za(a,e)}}function P3(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(ka(a,e))return;t.uniform4uiv(this.addr,e),za(a,e)}}function Rm(t){return t.version===0&&(t.compareFunction=Ly,t.needsUpdate=!0),t}function N3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=Rm(JC):s=KC,a.setTexture2D(e||s,i)}function U3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||$C,i)}function B3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Rm(QC):s=eL,a.setTextureCube(e||s,i)}function O3(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||jC,i)}function F3(t){switch(t){case 5126:return S3;case 35664:return v3;case 35665:return _3;case 35666:return M3;case 35674:return b3;case 35675:return C3;case 35676:return L3;case 5124:case 35670:return T3;case 35667:case 35671:return A3;case 35668:case 35672:return w3;case 35669:case 35673:return I3;case 5125:return E3;case 36294:return R3;case 36295:return D3;case 36296:return P3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return U3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return O3}}function k3(t,e){t.uniform1fv(this.addr,e)}function z3(t,e){let a=pu(e,this.size,2);t.uniform2fv(this.addr,a)}function H3(t,e){let a=pu(e,this.size,3);t.uniform3fv(this.addr,a)}function G3(t,e){let a=pu(e,this.size,4);t.uniform4fv(this.addr,a)}function V3(t,e){let a=pu(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function q3(t,e){let a=pu(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function W3(t,e){let a=pu(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function X3(t,e){t.uniform1iv(this.addr,e)}function Y3(t,e){t.uniform2iv(this.addr,e)}function Z3(t,e){t.uniform3iv(this.addr,e)}function K3(t,e){t.uniform4iv(this.addr,e)}function J3(t,e){t.uniform1uiv(this.addr,e)}function Q3(t,e){t.uniform2uiv(this.addr,e)}function j3(t,e){t.uniform3uiv(this.addr,e)}function $3(t,e){t.uniform4uiv(this.addr,e)}function eD(t,e,a){let n=this.cache,i=e.length,s=Em(a,i);ka(n,s)||(t.uniform1iv(this.addr,s),za(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Rm(JC):r=KC;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function tD(t,e,a){let n=this.cache,i=e.length,s=Em(a,i);ka(n,s)||(t.uniform1iv(this.addr,s),za(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||$C,s[r])}function aD(t,e,a){let n=this.cache,i=e.length,s=Em(a,i);ka(n,s)||(t.uniform1iv(this.addr,s),za(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Rm(QC):r=eL;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function nD(t,e,a){let n=this.cache,i=e.length,s=Em(a,i);ka(n,s)||(t.uniform1iv(this.addr,s),za(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||jC,s[r])}function iD(t){switch(t){case 5126:return k3;case 35664:return z3;case 35665:return H3;case 35666:return G3;case 35674:return V3;case 35675:return q3;case 35676:return W3;case 5124:case 35670:return X3;case 35667:case 35671:return Y3;case 35668:case 35672:return Z3;case 35669:case 35673:return K3;case 5125:return J3;case 36294:return Q3;case 36295:return j3;case 36296:return $3;case 35678:case 36198:case 36298:case 36306:case 35682:return eD;case 35679:case 36299:case 36307:return tD;case 35680:case 36300:case 36308:case 36293:return aD;case 36289:case 36303:case 36311:case 36292:return nD}}var Vy=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=F3(a.type)}},qy=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=iD(a.type)}},Wy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Hy=/(\w+)(\])?(\[|\.)?/g;function PC(t,e){t.seq.push(e),t.map[e.id]=e}function sD(t,e,a){let n=t.name,i=n.length;for(Hy.lastIndex=0;;){let s=Hy.exec(n),r=Hy.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){PC(a,u===void 0?new Vy(o,t,e):new qy(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new Wy(o),PC(a,p)),a=p}}}var fu=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);sD(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function NC(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var rD=37297,oD=0;function lD(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var UC=new ct;function uD(t){Ct._getMatrix(UC,Ct.workingColorSpace,t);let e=`mat3( ${UC.elements.map(a=>a.toFixed(4))} )`;switch(Ct.getTransfer(t)){case Bc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function BC(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+lD(t.getShaderSource(e),o)}else return s}function cD(t,e){let a=uD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dD={[ud]:"Linear",[cd]:"Reinhard",[dd]:"Cineon",[Ao]:"ACESFilmic",[hd]:"AgX",[pd]:"Neutral",[fd]:"Custom"};function fD(t,e){let a=dD[e];return a===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var wm=new z;function hD(){Ct.getLuminanceCoefficients(wm);let t=wm.x.toFixed(4),e=wm.y.toFixed(4),a=wm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cd).join(`
`)}function mD(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function gD(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Cd(t){return t!==""}function OC(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function FC(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xy(t){return t.replace(xD,yD)}function yD(t,e){let a=yt[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xy(a)}var SD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kC(t){return t.replace(SD,vD)}function vD(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zC(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var _D={[od]:"SHADOWMAP_TYPE_PCF",[lu]:"SHADOWMAP_TYPE_VSM"};function MD(t){return _D[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bD={[cu]:"ENVMAP_MODE_REFRACTION"};function CD(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":bD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LD={[kp]:"ENVMAP_BLENDING_MULTIPLY",[sC]:"ENVMAP_BLENDING_MIX",[rC]:"ENVMAP_BLENDING_ADD"};function TD(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":LD[t.combine]||"ENVMAP_BLENDING_NONE"}function AD(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=MD(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=CD(a),p=TD(a),d=pD(a),h=mD(s),x=i.createProgram(),S,g,f=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Cd).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Cd).join(`
`),g.length>0&&(g+=`
`)):(S=[zC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cd).join(`
`),g=[zC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+c:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==es?"#define TONE_MAPPING":"",a.toneMapping!==es?yt.tonemapping_pars_fragment:"",a.toneMapping!==es?fD("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,cD("linearToOutputTexel",a.outputColorSpace),hD(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Cd).join(`
`)),r=Xy(r),r=OC(r,a),r=FC(r,a),o=Xy(o),o=OC(o,a),o=FC(o,a),r=kC(r),o=kC(o),a.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",a.glslVersion===Ay?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Ay?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=f+S+r,v=f+g+o,_=NC(i,i.VERTEX_SHADER,m),T=NC(i,i.FRAGMENT_SHADER,v);i.attachShader(x,_),i.attachShader(x,T),a.index0AttributeName!==void 0?i.bindAttribLocation(x,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(t.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(_)||"",Y=i.getShaderInfoLog(T)||"",P=k.trim(),j=V.trim(),ee=Y.trim(),G=!0,he=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,x,_,T);else{let K=BC(i,_,"vertex"),ne=BC(i,T,"fragment");at("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+K+`
`+ne)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(j===""||ee==="")&&(he=!1);he&&(I.diagnostics={runnable:G,programLog:P,vertexShader:{log:j,prefix:S},fragmentShader:{log:ee,prefix:g}})}i.deleteShader(_),i.deleteShader(T),y=new fu(i,x),L=gD(i,x)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let L;this.getAttributes=function(){return L===void 0&&A(this),L};let N=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(x,rD)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=oD++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}var wD=0,Yy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new Zy(e),a.set(e,n)),n}},Zy=class{constructor(e){this.id=wD++,this.code=e,this.usedTimes=0}};function ID(t){return t===Nr||t===vd||t===_d}function ED(t,e,a,n,i,s){let r=new jl,o=new Yy,l=new Set,u=[],c=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,L,N,I,k,V){let Y=I.fog,P=k.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||j,ee),he=d[y.type],K=n.precision;y.precision!==null&&(K=n.getMaxPrecision(y.precision),K!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",K,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,fe=ne!==void 0?ne.length:0,Ie=0;P.morphAttributes.position!==void 0&&(Ie=1),P.morphAttributes.normal!==void 0&&(Ie=2),P.morphAttributes.color!==void 0&&(Ie=3);let Ye,ae,Ae,Oe;if(he){let _e=as[he];Ye=_e.vertexShader,ae=_e.fragmentShader}else{Ye=y.vertexShader,ae=y.fragmentShader;let _e=o.getVertexShaderStage(y),ht=o.getFragmentShaderStage(y);o.update(y,_e,ht),Ae=_e.id,Oe=ht.id}let We=t.getRenderTarget(),Le=t.state.buffers.depth.getReversed(),nt=k.isInstancedMesh===!0,Zt=k.isBatchedMesh===!0,Pe=!!y.map,_t=!!y.matcap,Mt=!!G,lt=Mt&&G.isPMREMTexture===!0,bt=!!y.aoMap,Bt=!!y.lightMap,oa=!!y.bumpMap&&y.wireframe===!1,it=!!y.normalMap,ot=!!y.displacementMap,mt=!!y.emissiveMap,la=!!y.metalnessMap,je=!!y.roughnessMap,ma=y.anisotropy>0,O=y.clearcoat>0,Ha=y.diffuseRoughness>0,Nt=y.dispersion>0,St=y.retroreflectivity>0,Me=y.iridescence>0,jt=y.sheen>0,qe=y.transmission>0,ce=ma&&!!y.anisotropyMap,C=O&&!!y.clearcoatMap,M=O&&!!y.clearcoatNormalMap,F=O&&!!y.clearcoatRoughnessMap,le=Ha&&!!y.diffuseRoughnessMap,J=Me&&!!y.iridescenceMap,ue=Me&&!!y.iridescenceThicknessMap,me=jt&&!!y.sheenColorMap,Z=jt&&!!y.sheenRoughnessMap,R=!!y.specularMap,ge=!!y.specularColorMap,w=!!y.specularIntensityMap,ie=qe&&!!y.transmissionMap,$=qe&&!!y.thicknessMap,ye=!!y.gradientMap,oe=!!y.alphaMap,se=y.alphaTest>0,we=!!y.alphaHash,st=!!y.extensions,xe=es;y.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(xe=t.toneMapping);let Ge=lt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ze={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:Ye,fragmentShader:ae,defines:y.defines,customVertexShaderID:Ae,customFragmentShaderID:Oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:K,batching:Zt,batchingColor:Zt&&k._colorsTexture!==null,instancing:nt,instancingColor:nt&&k.instanceColor!==null,instancingMorph:nt&&k.morphTexture!==null,outputColorSpace:We===null?t.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Pe,matcap:_t,envMap:Mt,envMapMode:Mt&&G.mapping,envMapPMREM:lt,envMapMaxLod:lt?Ge.length-1:null,envMapSize:lt?Ge[0].width:null,aoMap:bt,lightMap:Bt,bumpMap:oa,normalMap:it,displacementMap:ot,emissiveMap:mt,normalMapObjectSpace:it&&y.normalMapType===uC,normalMapTangentSpace:it&&y.normalMapType===Md,packedNormalMap:it&&y.normalMapType===Md&&ID(y.normalMap.format),metalnessMap:la,roughnessMap:je,anisotropy:ma,anisotropyMap:ce,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Ha,diffuseRoughnessMap:le,dispersion:Nt,retroreflection:St,iridescence:Me,iridescenceMap:J,iridescenceThicknessMap:ue,sheen:jt,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:R,specularColorMap:ge,specularIntensityMap:w,transmission:qe,transmissionMap:ie,thicknessMap:$,gradientMap:ye,opaque:y.transparent===!1&&y.blending===uu&&y.alphaToCoverage===!1,alphaMap:oe,alphaTest:se,alphaHash:we,combine:y.combine,mapUv:Pe&&h(y.map.channel),aoMapUv:bt&&h(y.aoMap.channel),lightMapUv:Bt&&h(y.lightMap.channel),bumpMapUv:oa&&h(y.bumpMap.channel),normalMapUv:it&&h(y.normalMap.channel),displacementMapUv:ot&&h(y.displacementMap.channel),emissiveMapUv:mt&&h(y.emissiveMap.channel),metalnessMapUv:la&&h(y.metalnessMap.channel),roughnessMapUv:je&&h(y.roughnessMap.channel),anisotropyMapUv:ce&&h(y.anisotropyMap.channel),clearcoatMapUv:C&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:J&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(y.sheenRoughnessMap.channel),specularMapUv:R&&h(y.specularMap.channel),specularColorMapUv:ge&&h(y.specularColorMap.channel),specularIntensityMapUv:w&&h(y.specularIntensityMap.channel),transmissionMapUv:ie&&h(y.transmissionMap.channel),thicknessMapUv:$&&h(y.thicknessMap.channel),alphaMapUv:oe&&h(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(it||ma),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!P.attributes.uv&&(Pe||oe),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&it===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Le,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ie,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:V.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:xe,decodeVideoTexture:Pe&&y.map.isVideoTexture===!0&&Ct.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wn,flipSided:y.side===Fa,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:st&&y.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&y.extensions.multiDraw===!0||Zt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function S(y){let L=[];if(y.shaderID?L.push(y.shaderID):(L.push(y.customVertexShaderID),L.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)L.push(N),L.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(g(L,y),f(L,y),L.push(t.outputColorSpace)),L.push(y.customProgramCacheKey),L.join()}function g(y,L){y.push(L.precision),y.push(L.outputColorSpace),y.push(L.envMapMode),y.push(L.envMapPMREM),y.push(L.envMapMaxLod),y.push(L.envMapSize),y.push(L.mapUv),y.push(L.alphaMapUv),y.push(L.lightMapUv),y.push(L.aoMapUv),y.push(L.bumpMapUv),y.push(L.normalMapUv),y.push(L.displacementMapUv),y.push(L.emissiveMapUv),y.push(L.metalnessMapUv),y.push(L.roughnessMapUv),y.push(L.anisotropyMapUv),y.push(L.clearcoatMapUv),y.push(L.clearcoatNormalMapUv),y.push(L.clearcoatRoughnessMapUv),y.push(L.diffuseRoughnessMapUv),y.push(L.iridescenceMapUv),y.push(L.iridescenceThicknessMapUv),y.push(L.sheenColorMapUv),y.push(L.sheenRoughnessMapUv),y.push(L.specularMapUv),y.push(L.specularColorMapUv),y.push(L.specularIntensityMapUv),y.push(L.transmissionMapUv),y.push(L.thicknessMapUv),y.push(L.combine),y.push(L.fogExp2),y.push(L.sizeAttenuation),y.push(L.morphTargetsCount),y.push(L.numSunLights),y.push(L.numDirLights),y.push(L.numPointLights),y.push(L.numSpotLights),y.push(L.numSpotLightMaps),y.push(L.numHemiLights),y.push(L.numRectAreaLights),y.push(L.numSunLightShadows),y.push(L.numDirLightShadows),y.push(L.numPointLightShadows),y.push(L.numSpotLightShadows),y.push(L.numSpotLightShadowsWithMaps),y.push(L.numLightProbes),y.push(L.numLightProbeGrids),y.push(L.shadowMapType),y.push(L.toneMapping),y.push(L.numClippingPlanes),y.push(L.numClipIntersection),y.push(L.depthPacking)}function f(y,L){r.disableAll(),L.instancing&&r.enable(0),L.instancingColor&&r.enable(1),L.instancingMorph&&r.enable(2),L.matcap&&r.enable(3),L.envMap&&r.enable(4),L.normalMapObjectSpace&&r.enable(5),L.normalMapTangentSpace&&r.enable(6),L.clearcoat&&r.enable(7),L.iridescence&&r.enable(8),L.alphaTest&&r.enable(9),L.vertexColors&&r.enable(10),L.vertexAlphas&&r.enable(11),L.vertexUv1s&&r.enable(12),L.vertexUv2s&&r.enable(13),L.vertexUv3s&&r.enable(14),L.vertexTangents&&r.enable(15),L.anisotropy&&r.enable(16),L.alphaHash&&r.enable(17),L.batching&&r.enable(18),L.dispersion&&r.enable(19),L.retroreflection&&r.enable(24),L.diffuseRoughness&&r.enable(25),L.batchingColor&&r.enable(20),L.gradientMap&&r.enable(21),L.packedNormalMap&&r.enable(22),L.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),L.fog&&r.enable(0),L.useFog&&r.enable(1),L.flatShading&&r.enable(2),L.logarithmicDepthBuffer&&r.enable(3),L.reversedDepthBuffer&&r.enable(4),L.skinning&&r.enable(5),L.morphTargets&&r.enable(6),L.morphNormals&&r.enable(7),L.morphColors&&r.enable(8),L.premultipliedAlpha&&r.enable(9),L.shadowMapEnabled&&r.enable(10),L.doubleSided&&r.enable(11),L.flipSided&&r.enable(12),L.useDepthPacking&&r.enable(13),L.dithering&&r.enable(14),L.transmission&&r.enable(15),L.sheen&&r.enable(16),L.opaque&&r.enable(17),L.pointsUvs&&r.enable(18),L.decodeVideoTexture&&r.enable(19),L.decodeVideoTextureEmissive&&r.enable(20),L.alphaToCoverage&&r.enable(21),L.numLightProbeGrids>0&&r.enable(22),L.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function m(y){let L=d[y.type],N;if(L){let I=as[L];N=Gs.clone(I.uniforms)}else N=y.uniforms;return N}function v(y,L){let N=c.get(L);return N!==void 0?++N.usedTimes:(N=new AD(t,L,y,i),u.push(N),c.set(L,N)),N}function _(y){if(--y.usedTimes===0){let L=u.indexOf(y);u[L]=u[u.length-1],u.pop(),c.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:A}}function RD(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function DD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function HC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function GC(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,S,g,f){let m=t[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:x,materialVariant:r(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:f},t[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=x,m.materialVariant=r(d),m.groupOrder=S,m.renderOrder=d.renderOrder,m.z=g,m.group=f),e++,m}function l(d,h,x,S,g,f,m){m.reversedDepth===!0&&(g=-g);let v=o(d,h,x,S,g,f);x.transmission>0?n.push(v):x.transparent===!0?i.push(v):a.push(v)}function u(d,h,x,S,g,f){let m=o(d,h,x,S,g,f);x.transmission>0?n.unshift(m):x.transparent===!0?i.unshift(m):a.unshift(m)}function c(d,h){a.length>1&&a.sort(d||DD),n.length>1&&n.sort(h||HC),i.length>1&&i.sort(h||HC)}function p(){for(let d=e,h=t.length;d<h;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:c}}function PD(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new GC,t.set(n,[r])):i>=s.length?(r=new GC,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function ND(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new z,color:new Xe};break;case"SpotLight":a={position:new z,direction:new z,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new z,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new z,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":a={color:new Xe,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=a,a}}}function UD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var BD=0;function OD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function FD(t){let e=new ND,a=UD(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new z);let i=new z,s=new kt,r=new kt;function o(u){let c=0,p=0,d=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let h=0,x=0,S=0,g=0,f=0,m=0,v=0,_=0,T=0,A=0,y=0,L=0,N=0,I=0;u.sort(OD);for(let V=0,Y=u.length;V<Y;V++){let P=u[V],j=P.color,ee=P.intensity,G=P.distance,he=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Nr?he=P.shadow.map.texture:he=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=j.r*ee,p+=j.g*ee,d+=j.b*ee;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],ee);I++}else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,fe=a.get(P);fe.shadowIntensity=ne.intensity,fe.shadowBias=ne.bias,fe.shadowNormalBias=ne.normalBias,fe.shadowRadius=ne.radius,fe.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[x]=fe,n.sunShadowMap[x]=he;let Ie=ne.getViewportCount();for(let Ye=0;Ye<Ie;Ye++)n.sunShadowMatrix[S+Ye]=ne.getMatrix(Ye),n.sunShadowCascade[S+Ye]=ne._cascadeData[Ye];S+=Ie,x++}n.sun[h]=K,h++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,fe=a.get(P);fe.shadowIntensity=ne.intensity,fe.shadowBias=ne.bias,fe.shadowNormalBias=ne.normalBias,fe.shadowRadius=ne.radius,fe.shadowMapSize=ne.mapSize,n.directionalShadow[g]=fe,n.directionalShadowMap[g]=he,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=K,g++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(j).multiplyScalar(ee),K.distance=G,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[m]=K;let ne=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,ne.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[m]=ne.matrix,P.castShadow){let fe=a.get(P);fe.shadowIntensity=ne.intensity,fe.shadowBias=ne.bias,fe.shadowNormalBias=ne.normalBias,fe.shadowRadius=ne.radius,fe.shadowMapSize=ne.mapSize,n.spotShadow[m]=fe,n.spotShadowMap[m]=he,y++}m++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(j).multiplyScalar(ee),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=K,v++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let ne=P.shadow,fe=a.get(P);fe.shadowIntensity=ne.intensity,fe.shadowBias=ne.bias,fe.shadowNormalBias=ne.normalBias,fe.shadowRadius=ne.radius,fe.shadowMapSize=ne.mapSize,fe.shadowCameraNear=ne.camera.near,fe.shadowCameraFar=ne.camera.far,n.pointShadow[f]=fe,n.pointShadowMap[f]=he,n.pointShadowMatrix[f]=P.shadow.matrix,A++}n.point[f]=K,f++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(ee),K.groundColor.copy(P.groundColor).multiplyScalar(ee),n.hemi[_]=K,_++}}v>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=d;let k=n.hash;(k.sunLength!==h||k.directionalLength!==g||k.pointLength!==f||k.spotLength!==m||k.rectAreaLength!==v||k.hemiLength!==_||k.numSunShadows!==x||k.numDirectionalShadows!==T||k.numPointShadows!==A||k.numSpotShadows!==y||k.numSpotMaps!==L||k.numLightProbes!==I)&&(n.sun.length=h,n.directional.length=g,n.spot.length=m,n.rectArea.length=v,n.point.length=f,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+L-N,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=I,k.sunLength=h,k.directionalLength=g,k.pointLength=f,k.spotLength=m,k.rectAreaLength=v,k.hemiLength=_,k.numSunShadows=x,k.numDirectionalShadows=T,k.numPointShadows=A,k.numSpotShadows=y,k.numSpotMaps=L,k.numLightProbes=I,n.version=BD++)}function l(u,c){let p=0,d=0,h=0,x=0,S=0,g=0,f=c.matrixWorldInverse;for(let m=0,v=u.length;m<v;m++){let _=u[m];if(_.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),p++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(f),d++}else if(_.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),r.identity(),s.copy(_.matrixWorld),s.premultiply(f),r.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(_.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),h++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function VC(t){let e=new FD(t),a=[],n=[],i=[];function s(p){c.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(a,p)}let c={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function kD(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new VC(t),e.set(i,[o])):s>=r.length?(o=new VC(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var zD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HD=`uniform sampler2D shadow_pass;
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
}`,GD=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],VD=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],qC=new kt,bd=new z,Gy=new z;function qD(t,e,a){let n=new Tr,i=new ze,s=new ze,r=new da,o=new Cp,l=new Lp,u={},c=a.maxTextureSize,p={[Pr]:Fa,[Fa]:Pr,[wn]:wn},d=new Ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:zD,fragmentShader:HD}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new Ea;x.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new zt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let f=this.type;this.render=function(A,y,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Fp&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=od);let N=t.getRenderTarget(),I=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),V=t.state;V.setBlending(Fs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Y=f!==this.type;Y&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(j=>j.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,j=A.length;P<j;P++){let ee=A[P],G=ee.shadow;if(G===void 0){Qe("WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let he=G.getFrameExtents();i.multiply(he),s.copy(G.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/he.x),i.x=s.x*he.x,G.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/he.y),i.y=s.y*he.y,G.mapSize.y=s.y));let K=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||Y===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===lu){if(ee.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Oa(i.x,i.y,{format:Nr,type:en,minFilter:mn,magFilter:mn,generateMipmaps:!1}),G.map.texture.name=ee.name+".shadowMap",G.map.depthTexture=new Os(i.x,i.y,pi),G.map.depthTexture.name=ee.name+".shadowMapDepth",G.map.depthTexture.format=Bs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xa,G.map.depthTexture.magFilter=Xa}else ee.isPointLight?(G.map=new Ld(i.x),G.map.depthTexture=new Jc(i.x,wi)):(G.map=new Oa(i.x,i.y),G.map.depthTexture=new Os(i.x,i.y,wi)),G.map.depthTexture.name=ee.name+".shadowMap",G.map.depthTexture.format=Bs,this.type===od?(G.map.depthTexture.compareFunction=K?Cy:by,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xa,G.map.depthTexture.magFilter=Xa);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let ne=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ee.isPointLight!==!0&&G.updateMatrices(ee,L);let fe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:L.layers;for(let Ie=0;Ie<ne;Ie++){let Ye=G.getCamera(Ie);if(ee.isPointLight){let ae=G.camera,Ae=G.matrix,Oe=ee.distance||ae.far;Oe!==ae.far&&(ae.far=Oe,ae.updateProjectionMatrix()),bd.setFromMatrixPosition(ee.matrixWorld),ae.position.copy(bd),Gy.copy(ae.position),Gy.add(GD[Ie]),ae.up.copy(VD[Ie]),ae.lookAt(Gy),ae.updateMatrixWorld(),Ae.makeTranslation(-bd.x,-bd.y,-bd.z),qC.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qC,ae.coordinateSystem,ae.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,Ie),t.clear();else{Ie===0&&(t.setRenderTarget(G.map),t.clear());let ae=G.getViewport(Ie);r.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),V.viewport(r)}n=G.getFrustum(Ie),_(y,L,Ye,ee,fe,this.type)}G.isPointLightShadow!==!0&&this.type===lu&&m(G,L),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(N,I,k)};function m(A,y){let L=e.update(S);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new Oa(i.x,i.y,{format:Nr,type:en}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(y,null,L,d,S,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(y,null,L,h,S,null)}function v(A,y,L,N){let I=null,k=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)I=k;else if(I=L.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=I.uuid,Y=y.uuid,P=u[V];P===void 0&&(P={},u[V]=P);let j=P[Y];j===void 0&&(j=I.clone(),P[Y]=j,y.addEventListener("dispose",T)),I=j}if(I.visible=y.visible,I.wireframe=y.wireframe,N===lu?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:p[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,L.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=t.properties.get(I);V.light=L}return I}function _(A,y,L,N,I,k){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===lu)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let P=e.update(A),j=A.material;if(Array.isArray(j)){let ee=P.groups;for(let G=0,he=ee.length;G<he;G++){let K=ee[G],ne=j[K.materialIndex];if(ne&&ne.visible){let fe=v(A,ne,N,k);A.onBeforeShadow(t,A,y,L,P,fe,K),t.renderBufferDirect(L,null,P,fe,A,K),A.onAfterShadow(t,A,y,L,P,fe,K)}}}else if(j.visible){let ee=v(A,j,N,k);A.onBeforeShadow(t,A,y,L,P,ee,null),t.renderBufferDirect(L,null,P,ee,A,null),A.onAfterShadow(t,A,y,L,P,ee,null)}}let Y=A.children;for(let P=0,j=Y.length;P<j;P++)_(Y[P],y,L,N,I,k)}function T(A){A.target.removeEventListener("dispose",T);for(let L in u){let N=u[L],I=A.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function WD(t,e){function a(){let w=!1,ie=new da,$=null,ye=new da(0,0,0,0);return{setMask:function(oe){$!==oe&&!w&&(t.colorMask(oe,oe,oe,oe),$=oe)},setLocked:function(oe){w=oe},setClear:function(oe,se,we,st,xe){xe===!0&&(oe*=st,se*=st,we*=st),ie.set(oe,se,we,st),ye.equals(ie)===!1&&(t.clearColor(oe,se,we,st),ye.copy(ie))},reset:function(){w=!1,$=null,ye.set(-1,0,0,0)}}}function n(){let w=!1,ie=!1,$=null,ye=null,oe=null;return{setReversed:function(se){if(ie!==se){let we=e.get("EXT_clip_control");se?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ie=se;let st=oe;oe=null,this.setClear(st)}},getReversed:function(){return ie},setTest:function(se){se?Le(t.DEPTH_TEST):nt(t.DEPTH_TEST)},setMask:function(se){$!==se&&!w&&(t.depthMask(se),$=se)},setFunc:function(se){if(ie&&(se=SC[se]),ye!==se){switch(se){case lp:t.depthFunc(t.NEVER);break;case up:t.depthFunc(t.ALWAYS);break;case cp:t.depthFunc(t.LESS);break;case Yl:t.depthFunc(t.LEQUAL);break;case dp:t.depthFunc(t.EQUAL);break;case fp:t.depthFunc(t.GEQUAL);break;case hp:t.depthFunc(t.GREATER);break;case pp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=se}},setLocked:function(se){w=se},setClear:function(se){oe!==se&&(oe=se,ie&&(se=1-se),t.clearDepth(se))},reset:function(){w=!1,$=null,ye=null,oe=null,ie=!1}}}function i(){let w=!1,ie=null,$=null,ye=null,oe=null,se=null,we=null,st=null,xe=null;return{setTest:function(Ge){w||(Ge?Le(t.STENCIL_TEST):nt(t.STENCIL_TEST))},setMask:function(Ge){ie!==Ge&&!w&&(t.stencilMask(Ge),ie=Ge)},setFunc:function(Ge,Ze,_e){($!==Ge||ye!==Ze||oe!==_e)&&(t.stencilFunc(Ge,Ze,_e),$=Ge,ye=Ze,oe=_e)},setOp:function(Ge,Ze,_e){(se!==Ge||we!==Ze||st!==_e)&&(t.stencilOp(Ge,Ze,_e),se=Ge,we=Ze,st=_e)},setLocked:function(Ge){w=Ge},setClear:function(Ge){xe!==Ge&&(t.clearStencil(Ge),xe=Ge)},reset:function(){w=!1,ie=null,$=null,ye=null,oe=null,se=null,we=null,st=null,xe=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,c={},p={},d={},h=new WeakMap,x=[],S=null,g=!1,f=null,m=null,v=null,_=null,T=null,A=null,y=null,L=new Xe(0,0,0),N=0,I=!1,k=null,V=null,Y=null,P=null,j=null,ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,he=0,K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=he>=2);let ne=null,fe={},Ie=t.getParameter(t.SCISSOR_BOX),Ye=t.getParameter(t.VIEWPORT),ae=new da().fromArray(Ie),Ae=new da().fromArray(Ye);function Oe(w,ie,$,ye){let oe=new Uint8Array(4),se=t.createTexture();t.bindTexture(w,se),t.texParameteri(w,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(w,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let we=0;we<$;we++)w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY?t.texImage3D(ie,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(ie+we,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return se}let We={};We[t.TEXTURE_2D]=Oe(t.TEXTURE_2D,t.TEXTURE_2D,1),We[t.TEXTURE_CUBE_MAP]=Oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[t.TEXTURE_2D_ARRAY]=Oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),We[t.TEXTURE_3D]=Oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Le(t.DEPTH_TEST),r.setFunc(Yl),oa(!1),it(dy),Le(t.CULL_FACE),bt(Fs);function Le(w){c[w]!==!0&&(t.enable(w),c[w]=!0)}function nt(w){c[w]!==!1&&(t.disable(w),c[w]=!1)}function Zt(w,ie){return d[w]!==ie?(t.bindFramebuffer(w,ie),d[w]=ie,w===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ie),w===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ie),!0):!1}function Pe(w,ie){let $=x,ye=!1;if(w){$=h.get(ie),$===void 0&&($=[],h.set(ie,$));let oe=w.textures;if($.length!==oe.length||$[0]!==t.COLOR_ATTACHMENT0){for(let se=0,we=oe.length;se<we;se++)$[se]=t.COLOR_ATTACHMENT0+se;$.length=oe.length,ye=!0}}else $[0]!==t.BACK&&($[0]=t.BACK,ye=!0);ye&&t.drawBuffers($)}function _t(w){return S!==w?(t.useProgram(w),S=w,!0):!1}let Mt={[To]:t.FUNC_ADD,[G1]:t.FUNC_SUBTRACT,[V1]:t.FUNC_REVERSE_SUBTRACT};Mt[q1]=t.MIN,Mt[W1]=t.MAX;let lt={[X1]:t.ZERO,[Y1]:t.ONE,[Z1]:t.SRC_COLOR,[py]:t.SRC_ALPHA,[eC]:t.SRC_ALPHA_SATURATE,[j1]:t.DST_COLOR,[J1]:t.DST_ALPHA,[K1]:t.ONE_MINUS_SRC_COLOR,[my]:t.ONE_MINUS_SRC_ALPHA,[$1]:t.ONE_MINUS_DST_COLOR,[Q1]:t.ONE_MINUS_DST_ALPHA,[tC]:t.CONSTANT_COLOR,[aC]:t.ONE_MINUS_CONSTANT_COLOR,[nC]:t.CONSTANT_ALPHA,[iC]:t.ONE_MINUS_CONSTANT_ALPHA};function bt(w,ie,$,ye,oe,se,we,st,xe,Ge){if(w===Fs){g===!0&&(nt(t.BLEND),g=!1);return}if(g===!1&&(Le(t.BLEND),g=!0),w!==H1){if(w!==f||Ge!==I){if((m!==To||T!==To)&&(t.blendEquation(t.FUNC_ADD),m=To,T=To),Ge)switch(w){case uu:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ld:t.blendFunc(t.ONE,t.ONE);break;case fy:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case hy:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:at("WebGLState: Invalid blending: ",w);break}else switch(w){case uu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ld:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case fy:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hy:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",w);break}v=null,_=null,A=null,y=null,L.set(0,0,0),N=0,f=w,I=Ge}return}oe=oe||ie,se=se||$,we=we||ye,(ie!==m||oe!==T)&&(t.blendEquationSeparate(Mt[ie],Mt[oe]),m=ie,T=oe),($!==v||ye!==_||se!==A||we!==y)&&(t.blendFuncSeparate(lt[$],lt[ye],lt[se],lt[we]),v=$,_=ye,A=se,y=we),(st.equals(L)===!1||xe!==N)&&(t.blendColor(st.r,st.g,st.b,xe),L.copy(st),N=xe),f=w,I=!1}function Bt(w,ie){w.side===wn?nt(t.CULL_FACE):Le(t.CULL_FACE);let $=w.side===Fa;ie&&($=!$),oa($),w.blending===uu&&w.transparent===!1?bt(Fs):bt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),s.setMask(w.colorWrite);let ye=w.stencilWrite;o.setTest(ye),ye&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),mt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Le(t.SAMPLE_ALPHA_TO_COVERAGE):nt(t.SAMPLE_ALPHA_TO_COVERAGE)}function oa(w){k!==w&&(w?t.frontFace(t.CW):t.frontFace(t.CCW),k=w)}function it(w){w!==k1?(Le(t.CULL_FACE),w!==V&&(w===dy?t.cullFace(t.BACK):w===z1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):nt(t.CULL_FACE),V=w}function ot(w){w!==Y&&(G&&t.lineWidth(w),Y=w)}function mt(w,ie,$){w?(Le(t.POLYGON_OFFSET_FILL),(P!==ie||j!==$)&&(P=ie,j=$,r.getReversed()&&(ie=-ie,$=-$),t.polygonOffset(ie,$))):nt(t.POLYGON_OFFSET_FILL)}function la(w){w?Le(t.SCISSOR_TEST):nt(t.SCISSOR_TEST)}function je(w){w===void 0&&(w=t.TEXTURE0+ee-1),ne!==w&&(t.activeTexture(w),ne=w)}function ma(w,ie,$){$===void 0&&(ne===null?$=t.TEXTURE0+ee-1:$=ne);let ye=fe[$];ye===void 0&&(ye={type:void 0,texture:void 0},fe[$]=ye),(ye.type!==w||ye.texture!==ie)&&(ne!==$&&(t.activeTexture($),ne=$),t.bindTexture(w,ie||We[w]),ye.type=w,ye.texture=ie)}function O(){let w=fe[ne];w!==void 0&&w.type!==void 0&&(t.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Ha(){try{t.compressedTexImage2D(...arguments)}catch(w){at("WebGLState:",w)}}function Nt(){try{t.compressedTexImage3D(...arguments)}catch(w){at("WebGLState:",w)}}function St(){try{t.texSubImage2D(...arguments)}catch(w){at("WebGLState:",w)}}function Me(){try{t.texSubImage3D(...arguments)}catch(w){at("WebGLState:",w)}}function jt(){try{t.compressedTexSubImage2D(...arguments)}catch(w){at("WebGLState:",w)}}function qe(){try{t.compressedTexSubImage3D(...arguments)}catch(w){at("WebGLState:",w)}}function ce(){try{t.texStorage2D(...arguments)}catch(w){at("WebGLState:",w)}}function C(){try{t.texStorage3D(...arguments)}catch(w){at("WebGLState:",w)}}function M(){try{t.texImage2D(...arguments)}catch(w){at("WebGLState:",w)}}function F(){try{t.texImage3D(...arguments)}catch(w){at("WebGLState:",w)}}function le(w){return p[w]!==void 0?p[w]:t.getParameter(w)}function J(w,ie){p[w]!==ie&&(t.pixelStorei(w,ie),p[w]=ie)}function ue(w){ae.equals(w)===!1&&(t.scissor(w.x,w.y,w.z,w.w),ae.copy(w))}function me(w){Ae.equals(w)===!1&&(t.viewport(w.x,w.y,w.z,w.w),Ae.copy(w))}function Z(w,ie){let $=u.get(ie);$===void 0&&($=new WeakMap,u.set(ie,$));let ye=$.get(w);ye===void 0&&(ye=t.getUniformBlockIndex(ie,w.name),t.uniformBlockBinding(ie,ye,ye),$.set(w,ye))}function R(w,ie,$){let oe=u.get(ie).get(w);l[oe]!==$&&(t.bindBufferBase(t.UNIFORM_BUFFER,oe,$),l[oe]=$)}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},p={},ne=null,fe={},d={},l={},h=new WeakMap,x=[],S=null,g=!1,f=null,m=null,v=null,_=null,T=null,A=null,y=null,L=new Xe(0,0,0),N=0,I=!1,k=null,V=null,Y=null,P=null,j=null,ae.set(0,0,t.canvas.width,t.canvas.height),Ae.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Le,disable:nt,bindFramebuffer:Zt,drawBuffers:Pe,useProgram:_t,setBlending:bt,setMaterial:Bt,setFlipSided:oa,setCullFace:it,setLineWidth:ot,setPolygonOffset:mt,setScissorTest:la,activeTexture:je,bindTexture:ma,unbindTexture:O,compressedTexImage2D:Ha,compressedTexImage3D:Nt,texImage2D:M,texImage3D:F,pixelStorei:J,getParameter:le,updateUBOMapping:Z,uniformBlockBinding:R,texStorage2D:ce,texStorage3D:C,texSubImage2D:St,texSubImage3D:Me,compressedTexSubImage2D:jt,compressedTexSubImage3D:qe,scissor:ue,viewport:me,reset:ge}}function XD(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ze,c=new WeakMap,p=new Set,d,h=new WeakMap,x=new Set,S=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,M){return g?new OffscreenCanvas(C,M):Oc("canvas")}function m(C,M,F){let le=1,J=ce(C);if((J.width>F||J.height>F)&&(le=F/Math.max(J.width,J.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ue=Math.floor(le*J.width),me=Math.floor(le*J.height);d===void 0&&(d=f(ue,me));let Z=M?f(ue,me):d;return Z.width=ue,Z.height=me,Z.getContext("2d").drawImage(C,0,0,ue,me),Qe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ue+"x"+me+")."),Z}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function v(C){return C.generateMipmaps}function _(C){t.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,M,F,le,J,ue=!1){if(C!==null){if(t[C]!==void 0)return t[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;le&&(me=e.get("EXT_texture_norm16"),me||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===t.RED&&(F===t.FLOAT&&(Z=t.R32F),F===t.HALF_FLOAT&&(Z=t.R16F),F===t.UNSIGNED_BYTE&&(Z=t.R8),F===t.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),F===t.SHORT&&me&&(Z=me.R16_SNORM_EXT)),M===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(Z=t.R8UI),F===t.UNSIGNED_SHORT&&(Z=t.R16UI),F===t.UNSIGNED_INT&&(Z=t.R32UI),F===t.BYTE&&(Z=t.R8I),F===t.SHORT&&(Z=t.R16I),F===t.INT&&(Z=t.R32I)),M===t.RG&&(F===t.FLOAT&&(Z=t.RG32F),F===t.HALF_FLOAT&&(Z=t.RG16F),F===t.UNSIGNED_BYTE&&(Z=t.RG8),F===t.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),F===t.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(Z=t.RG8UI),F===t.UNSIGNED_SHORT&&(Z=t.RG16UI),F===t.UNSIGNED_INT&&(Z=t.RG32UI),F===t.BYTE&&(Z=t.RG8I),F===t.SHORT&&(Z=t.RG16I),F===t.INT&&(Z=t.RG32I)),M===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),F===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),F===t.UNSIGNED_INT&&(Z=t.RGB32UI),F===t.BYTE&&(Z=t.RGB8I),F===t.SHORT&&(Z=t.RGB16I),F===t.INT&&(Z=t.RGB32I)),M===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),F===t.UNSIGNED_INT&&(Z=t.RGBA32UI),F===t.BYTE&&(Z=t.RGBA8I),F===t.SHORT&&(Z=t.RGBA16I),F===t.INT&&(Z=t.RGBA32I)),M===t.RGB&&(F===t.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),F===t.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),M===t.RGBA){let R=ue?Bc:Ct.getTransfer(J);F===t.FLOAT&&(Z=t.RGBA32F),F===t.HALF_FLOAT&&(Z=t.RGBA16F),F===t.UNSIGNED_BYTE&&(Z=R===Ut?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),F===t.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,M){let F;return C?M===null||M===wi||M===Io?F=t.DEPTH24_STENCIL8:M===pi?F=t.DEPTH32F_STENCIL8:M===du&&(F=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===Io?F=t.DEPTH_COMPONENT24:M===pi?F=t.DEPTH_COMPONENT32F:M===du&&(F=t.DEPTH_COMPONENT16),F}function L(C,M){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xa&&C.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function N(C){let M=new WeakRef(C);n.get(C).__ref=M,x.add(M),S.register(C,M,M)}function I(C){let M=n.get(C).__ref;M!==void 0&&(x.delete(M),S.unregister(M))}function k(C){Y(C.target)}function V(C){P(C.target)}function Y(C){C.removeEventListener("dispose",k),I(C),ee(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",V),I(C),he(C)}function j(){for(let C of x){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):Y(M))}x.clear(),p.clear()}function ee(C){let M=n.get(C);if(M.__webglInit===void 0)return;let F=C.source,le=h.get(F);if(le){let J=le[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(C),Object.keys(le).length===0&&h.delete(F)}n.remove(C)}function G(C){let M=n.get(C);t.deleteTexture(M.__webglTexture);let F=C.source,le=h.get(F);delete le[M.__cacheKey],r.memory.textures--}function he(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&Y(F),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ue=0;ue<M.__webglFramebuffer[J].length;ue++)t.deleteFramebuffer(M.__webglFramebuffer[J][ue]);else t.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)t.deleteFramebuffer(M.__webglFramebuffer[J]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let le=C.textures;for(let J=0,ue=le.length;J<ue;J++){let me=n.get(le[J]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),r.memory.textures--),n.remove(le[J])}n.remove(C)}let K=0;function ne(){K=0}function fe(){return K}function Ie(C){K=C}function Ye(){let C=K;return C>=i.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,C}function ae(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ae(C,M){let F=n.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let le=C.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(F,C,M);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+M)}function Oe(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Bt(F,C,M);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+M)}function We(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Bt(F,C,M);return}a.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+M)}function Le(C,M){let F=n.get(C);if(C.version>0&&F.__version!==C.version){oa(F,C,M);return}a.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+M)}let nt={[Ai]:t.REPEAT,[Yi]:t.CLAMP_TO_EDGE,[mp]:t.MIRRORED_REPEAT},Zt={[Xa]:t.NEAREST,[oC]:t.NEAREST_MIPMAP_NEAREST,[md]:t.NEAREST_MIPMAP_LINEAR,[mn]:t.LINEAR,[Gp]:t.LINEAR_MIPMAP_NEAREST,[ks]:t.LINEAR_MIPMAP_LINEAR},Pe={[dC]:t.NEVER,[Ly]:t.ALWAYS,[fC]:t.LESS,[by]:t.LEQUAL,[hC]:t.EQUAL,[Cy]:t.GEQUAL,[pC]:t.GREATER,[mC]:t.NOTEQUAL};function _t(C,M){if(M.type===pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Gp||M.magFilter===md||M.magFilter===ks||M.minFilter===mn||M.minFilter===Gp||M.minFilter===md||M.minFilter===ks)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,nt[M.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,nt[M.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,nt[M.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Zt[M.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Zt[M.minFilter]),M.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xa||M.minFilter!==md&&M.minFilter!==ks||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(C,M){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",k),N(M));let le=M.source,J=h.get(le);J===void 0&&(J={},h.set(le,J));let ue=ae(M);if(ue!==C.__cacheKey){J[ue]===void 0&&(J[ue]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[ue].usedTimes++;let me=J[C.__cacheKey];me!==void 0&&(J[C.__cacheKey].usedTimes--,me.usedTimes===0&&G(M)),C.__cacheKey=ue,C.__webglTexture=J[ue].texture}return F}function lt(C,M,F){return Math.floor(Math.floor(C/F)/M)}function bt(C,M,F,le){let ue=C.updateRanges;if(ue.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,F,le,M.data);else{ue.sort((w,ie)=>w.start-ie.start);let me=0;for(let w=1;w<ue.length;w++){let ie=ue[me],$=ue[w],ye=ie.start+ie.count,oe=lt($.start,M.width,4),se=lt(ie.start,M.width,4);$.start<=ye+1&&oe===se&&lt($.start+$.count-1,M.width,4)===oe?ie.count=Math.max(ie.count,$.start+$.count-ie.start):(++me,ue[me]=$)}ue.length=me+1;let Z=a.getParameter(t.UNPACK_ROW_LENGTH),R=a.getParameter(t.UNPACK_SKIP_PIXELS),ge=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let w=0,ie=ue.length;w<ie;w++){let $=ue[w],ye=Math.floor($.start/4),oe=Math.ceil($.count/4),se=ye%M.width,we=Math.floor(ye/M.width),st=oe,xe=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,se),a.pixelStorei(t.UNPACK_SKIP_ROWS,we),a.texSubImage2D(t.TEXTURE_2D,0,se,we,st,xe,F,le,M.data)}C.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,Z),a.pixelStorei(t.UNPACK_SKIP_PIXELS,R),a.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function Bt(C,M,F){let le=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=t.TEXTURE_3D);let J=Mt(C,M),ue=M.source;a.bindTexture(le,C.__webglTexture,t.TEXTURE0+F);let me=n.get(ue);if(ue.version!==me.__version||J===!0){if(a.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let xe=Ct.getPrimaries(Ct.workingColorSpace),Ge=M.colorSpace===Hs?null:Ct.getPrimaries(M.colorSpace),Ze=M.colorSpace===Hs||xe===Ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let R=m(M.image,!1,i.maxTextureSize);R=qe(M,R);let ge=s.convert(M.format,M.colorSpace),w=s.convert(M.type),ie=A(M.internalFormat,ge,w,M.normalized,M.colorSpace,M.isVideoTexture);_t(le,M);let $,ye=M.mipmaps,oe=M.isVideoTexture!==!0,se=me.__version===void 0||J===!0,we=ue.dataReady,st=L(M,R);if(M.isDepthTexture)ie=y(M.format===zs,M.type),se&&(oe?a.texStorage2D(t.TEXTURE_2D,1,ie,R.width,R.height):a.texImage2D(t.TEXTURE_2D,0,ie,R.width,R.height,0,ge,w,null));else if(M.isDataTexture)if(ye.length>0){oe&&se&&a.texStorage2D(t.TEXTURE_2D,st,ie,ye[0].width,ye[0].height);for(let xe=0,Ge=ye.length;xe<Ge;xe++)$=ye[xe],oe?we&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,$.width,$.height,ge,w,$.data):a.texImage2D(t.TEXTURE_2D,xe,ie,$.width,$.height,0,ge,w,$.data);M.generateMipmaps=!1}else oe?(se&&a.texStorage2D(t.TEXTURE_2D,st,ie,R.width,R.height),we&&bt(M,R,ge,w)):a.texImage2D(t.TEXTURE_2D,0,ie,R.width,R.height,0,ge,w,R.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,st,ie,ye[0].width,ye[0].height,R.depth);for(let xe=0,Ge=ye.length;xe<Ge;xe++)if($=ye[xe],M.format!==Ii)if(ge!==null)if(oe){if(we)if(M.layerUpdates.size>0){let Ze=Uy($.width,$.height,M.format,M.type);for(let _e of M.layerUpdates){let ht=$.data.subarray(_e*Ze/$.data.BYTES_PER_ELEMENT,(_e+1)*Ze/$.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,_e,$.width,$.height,1,ge,ht)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,R.depth,ge,$.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,ie,$.width,$.height,R.depth,0,$.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?we&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,$.width,$.height,R.depth,ge,w,$.data):a.texImage3D(t.TEXTURE_2D_ARRAY,xe,ie,$.width,$.height,R.depth,0,ge,w,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&se&&a.texStorage2D(t.TEXTURE_2D,st,ie,ye[0].width,ye[0].height);for(let xe=0,Ge=ye.length;xe<Ge;xe++)$=ye[xe],M.format!==Ii?ge!==null?oe?we&&a.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,$.width,$.height,ge,$.data):a.compressedTexImage2D(t.TEXTURE_2D,xe,ie,$.width,$.height,0,$.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?we&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,$.width,$.height,ge,w,$.data):a.texImage2D(t.TEXTURE_2D,xe,ie,$.width,$.height,0,ge,w,$.data)}else if(M.isDataArrayTexture)if(oe){if(se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,st,ie,R.width,R.height,R.depth),we)if(M.layerUpdates.size>0){let xe=Uy(R.width,R.height,M.format,M.type);for(let Ge of M.layerUpdates){let Ze=R.data.subarray(Ge*xe/R.data.BYTES_PER_ELEMENT,(Ge+1)*xe/R.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ge,R.width,R.height,1,ge,w,Ze)}M.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,ge,w,R.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,ie,R.width,R.height,R.depth,0,ge,w,R.data);else if(M.isData3DTexture)oe?(se&&a.texStorage3D(t.TEXTURE_3D,st,ie,R.width,R.height,R.depth),we&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,ge,w,R.data)):a.texImage3D(t.TEXTURE_3D,0,ie,R.width,R.height,R.depth,0,ge,w,R.data);else if(M.isFramebufferTexture){if(se)if(oe)a.texStorage2D(t.TEXTURE_2D,st,ie,R.width,R.height);else{let xe=R.width,Ge=R.height;for(let Ze=0;Ze<st;Ze++)a.texImage2D(t.TEXTURE_2D,Ze,ie,xe,Ge,0,ge,w,null),xe>>=1,Ge>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){let xe=t.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),R.parentNode!==xe){xe.appendChild(R),p.add(M),xe.onpaint=Ge=>{let Ze=Ge.changedElements;for(let _e of p)Ze.includes(_e.image)&&(_e.needsUpdate=!0)},xe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,R);else{let Ze=t.RGBA,_e=t.RGBA,ht=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ze,_e,ht,R)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ye.length>0){if(oe&&se){let xe=ce(ye[0]);a.texStorage2D(t.TEXTURE_2D,st,ie,xe.width,xe.height)}for(let xe=0,Ge=ye.length;xe<Ge;xe++)$=ye[xe],oe?we&&a.texSubImage2D(t.TEXTURE_2D,xe,0,0,ge,w,$):a.texImage2D(t.TEXTURE_2D,xe,ie,ge,w,$);M.generateMipmaps=!1}else if(oe){if(se){let xe=ce(R);a.texStorage2D(t.TEXTURE_2D,st,ie,xe.width,xe.height)}we&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,w,R)}else a.texImage2D(t.TEXTURE_2D,0,ie,ge,w,R);v(M)&&M.mipmapsAutoUpdate===!0&&_(le),me.__version=ue.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oa(C,M,F){if(M.image.length!==6)return;let le=Mt(C,M),J=M.source;a.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+F);let ue=n.get(J);if(J.version!==ue.__version||le===!0){a.activeTexture(t.TEXTURE0+F);let me=Ct.getPrimaries(Ct.workingColorSpace),Z=M.colorSpace===Hs?null:Ct.getPrimaries(M.colorSpace),R=M.colorSpace===Hs||me===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,w=M.image[0]&&M.image[0].isDataTexture,ie=[];for(let _e=0;_e<6;_e++)!ge&&!w?ie[_e]=m(M.image[_e],!0,i.maxCubemapSize):ie[_e]=w?M.image[_e].image:M.image[_e],ie[_e]=qe(M,ie[_e]);let $=ie[0],ye=s.convert(M.format,M.colorSpace),oe=s.convert(M.type),se=A(M.internalFormat,ye,oe,M.normalized,M.colorSpace),we=M.isVideoTexture!==!0,st=ue.__version===void 0||le===!0,xe=J.dataReady,Ge=L(M,$);_t(t.TEXTURE_CUBE_MAP,M);let Ze;if(M.isDepthTexture){if(se=y(M.format===zs,M.type),st)if(we)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,se,$.width,$.height);else for(let _e=0;_e<6;_e++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,$.width,$.height,0,ye,oe,null)}else if(ge){we&&st&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,se,$.width,$.height);for(let _e=0;_e<6;_e++){Ze=ie[_e].mipmaps;for(let ht=0;ht<Ze.length;ht++){let Je=Ze[ht];M.format!==Ii?ye!==null?we?xe&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,0,0,Je.width,Je.height,ye,Je.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,se,Je.width,Je.height,0,Je.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?xe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,0,0,Je.width,Je.height,ye,oe,Je.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,se,Je.width,Je.height,0,ye,oe,Je.data)}}}else{if(Ze=M.mipmaps,we&&st){Ze.length>0&&Ge++;let _e=ce(ie[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,se,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(w){we?xe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie[_e].width,ie[_e].height,ye,oe,ie[_e].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,ie[_e].width,ie[_e].height,0,ye,oe,ie[_e].data);for(let ht=0;ht<Ze.length;ht++){let Rn=Ze[ht].image[_e].image;we?xe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,0,0,Rn.width,Rn.height,ye,oe,Rn.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,se,Rn.width,Rn.height,0,ye,oe,Rn.data)}}else{we?xe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ye,oe,ie[_e]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,se,ye,oe,ie[_e]);for(let ht=0;ht<Ze.length;ht++){let Je=Ze[ht];we?xe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,0,0,ye,oe,Je.image[_e]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,se,ye,oe,Je.image[_e])}}}v(M)&&M.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),ue.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function it(C,M,F,le,J,ue){let me=s.convert(F.format,F.colorSpace),Z=s.convert(F.type),R=A(F.internalFormat,me,Z,F.normalized,F.colorSpace),ge=n.get(M),w=n.get(F);if(w.__renderTarget=M,!ge.__hasExternalTextures){let ie=Math.max(1,M.width>>ue),$=Math.max(1,M.height>>ue);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?a.texImage3D(J,ue,R,ie,$,M.depth,0,me,Z,null):a.texImage2D(J,ue,R,ie,$,0,me,Z,null)}a.bindFramebuffer(t.FRAMEBUFFER,C),Me(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,J,w.__webglTexture,0,St(M)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,J,w.__webglTexture,ue),a.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(C,M,F){if(t.bindRenderbuffer(t.RENDERBUFFER,C),M.depthBuffer){let le=M.depthTexture,J=le&&le.isDepthTexture?le.type:null,ue=y(M.stencilBuffer,J),me=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(M),ue,M.width,M.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(M),ue,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ue,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,C)}else{let le=M.textures;for(let J=0;J<le.length;J++){let ue=le[J],me=s.convert(ue.format,ue.colorSpace),Z=s.convert(ue.type),R=A(ue.internalFormat,me,Z,ue.normalized,ue.colorSpace);Me(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(M),R,M.width,M.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(M),R,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,R,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function mt(C,M,F){let le=M.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(M.depthTexture);J.__renderTarget=M;let ue=le?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),le?Le(M.depthTexture,0):Ae(M.depthTexture,0);let me=J.__webglTexture,Z=St(M),R=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,ge=M.depthTexture.format===zs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===Bs)Me(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,R,me,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ge,R,me,0);else if(M.depthTexture.format===zs)Me(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,R,me,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ge,R,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function la(C){let M=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",J)};le.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=le}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let le=0;le<6;le++)mt(M.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?mt(M.__webglFramebuffer[0],C,0):mt(M.__webglFramebuffer,C,0);else if(F){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=t.createRenderbuffer(),ot(M.__webglDepthbuffer[le],C,!1);else{let J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),ot(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ue)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function je(C,M,F){let le=n.get(C);M!==void 0&&it(le.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&la(C)}function ma(C){let M=C.texture,F=n.get(C),le=n.get(M);C.addEventListener("dispose",V),N(C);let J=C.textures,ue=C.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=M.version,r.memory.textures++),ue){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let R=0;R<M.mipmaps.length;R++)F.__webglFramebuffer[Z][R]=t.createFramebuffer()}else F.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[Z]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(me)for(let Z=0,R=J.length;Z<R;Z++){let ge=n.get(J[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),r.memory.textures++)}if(C.samples>0&&Me(C)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let R=J[Z];F.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let ge=s.convert(R.format,R.colorSpace),w=s.convert(R.type),ie=A(R.internalFormat,ge,w,R.normalized,R.colorSpace,C.isXRRenderTarget===!0),$=St(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,$,ie,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),ot(F.__webglDepthRenderbuffer,C,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){a.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),_t(t.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let R=0;R<M.mipmaps.length;R++)it(F.__webglFramebuffer[Z][R],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,R);else it(F.__webglFramebuffer[Z],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(M)?_(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}else if(me){for(let Z=0,R=J.length;Z<R;Z++){let ge=J[Z],w=n.get(ge),ie=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ie,w.__webglTexture),_t(ie,ge),it(F.__webglFramebuffer,C,ge,t.COLOR_ATTACHMENT0+Z,ie,0),v(ge)&&_(ie)}a.unbindTexture()}else{let Z=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(Z,le.__webglTexture),_t(Z,M),M.mipmaps.length>0)for(let R=0;R<M.mipmaps.length;R++)it(F.__webglFramebuffer[R],C,M,t.COLOR_ATTACHMENT0,Z,R);else it(F.__webglFramebuffer,C,M,t.COLOR_ATTACHMENT0,Z,0);v(M)?_(Z):M.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}C.depthBuffer&&la(C)}function O(C){let M=C.textures;for(let F=0,le=M.length;F<le;F++){let J=M[F];if(v(J)&&J.mipmapsAutoUpdate===!0){let ue=T(C),me=n.get(J).__webglTexture;a.bindTexture(ue,me),_(ue),a.unbindTexture()}}}let Ha=[];function Nt(C){if(C.samples>0){if(Me(C)===!1){let M=C.textures,F=C.width,le=C.height,J=t.COLOR_BUFFER_BIT,ue=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=n.get(C),Z=M.length>1;if(Z)for(let ge=0;ge<M.length;ge++)a.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);let w=n.get(M[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,w,0)}t.blitFramebuffer(0,0,F,le,0,0,F,le,J,t.NEAREST),l===!0&&(Ha.length=0,Ha.push(t.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ha.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ha))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<M.length;ge++){a.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);let w=n.get(M[ge]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,w,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function St(C){return Math.min(i.maxSamples,C.samples)}function Me(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function jt(C){let M=r.render.frame;c.get(C)!==M&&(c.set(C,M),C.update())}function qe(C,M){let F=C.colorSpace,le=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Uc&&F!==Hs&&(Ct.getTransfer(F)===Ut?(le!==Ii||J!==In)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",F)),M}function ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Ye,this.resetTextureUnits=ne,this.getTextureUnits=fe,this.setTextureUnits=Ie,this.setTexture2D=Ae,this.setTexture2DArray=Oe,this.setTexture3D=We,this.setTextureCube=Le,this.rebindTextures=je,this.setupRenderTarget=ma,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=la,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Me,this.dispose=j}function YD(t,e){function a(n,i=Hs){let s,r=Ct.getTransfer(i);if(n===In)return t.UNSIGNED_BYTE;if(n===qp)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Wp)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Sy)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===vy)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===xy)return t.BYTE;if(n===yy)return t.SHORT;if(n===du)return t.UNSIGNED_SHORT;if(n===Vp)return t.INT;if(n===wi)return t.UNSIGNED_INT;if(n===pi)return t.FLOAT;if(n===en)return t.HALF_FLOAT;if(n===_y)return t.ALPHA;if(n===My)return t.RGB;if(n===Ii)return t.RGBA;if(n===Bs)return t.DEPTH_COMPONENT;if(n===zs)return t.DEPTH_STENCIL;if(n===Xp)return t.RED;if(n===Yp)return t.RED_INTEGER;if(n===Nr)return t.RG;if(n===Zp)return t.RG_INTEGER;if(n===Kp)return t.RGBA_INTEGER;if(n===gd||n===xd||n===yd||n===Sd)if(r===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gd)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sd)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jp||n===Qp||n===jp||n===$p)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Jp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$p)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===em||n===tm||n===am||n===nm||n===im||n===vd||n===sm)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===em||n===tm)return r===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===am)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===nm)return s.COMPRESSED_R11_EAC;if(n===im)return s.COMPRESSED_SIGNED_R11_EAC;if(n===vd)return s.COMPRESSED_RG11_EAC;if(n===sm)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rm||n===om||n===lm||n===um||n===cm||n===dm||n===fm||n===hm||n===pm||n===mm||n===gm||n===xm||n===ym||n===Sm)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===om)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===um)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ym)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sm)return r===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vm||n===_m||n===Mm)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vm)return r===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_m)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mm)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bm||n===Cm||n===_d||n===Lm)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bm)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cm)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_d)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lm)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var ZD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KD=`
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

}`,Ky=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Qc(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Ra({vertexShader:ZD,fragmentShader:KD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new zt(new jc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jy=class extends Zi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,p=null,d=null,h=null,x=null,S=typeof XRWebGLBinding<"u",g=new Ky,f={},m=a.getContextAttributes(),v=null,_=null,T=[],A=[],y=new ze,L=null,N=null,I=new on;I.viewport=new da;let k=new on;k.viewport=new da;let V=[I,k],Y=new Bp,P=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ae=T[ae];return Ae===void 0&&(Ae=new $l,T[ae]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ae=T[ae];return Ae===void 0&&(Ae=new $l,T[ae]=Ae),Ae.getGripSpace()},this.getHand=function(ae){let Ae=T[ae];return Ae===void 0&&(Ae=new $l,T[ae]=Ae),Ae.getHandSpace()};function ee(ae){let Ae=A.indexOf(ae.inputSource);if(Ae===-1)return;let Oe=T[Ae];Oe!==void 0&&(Oe.update(ae.inputSource,ae.frame,u||r),Oe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function G(){i.removeEventListener("select",ee),i.removeEventListener("selectstart",ee),i.removeEventListener("selectend",ee),i.removeEventListener("squeeze",ee),i.removeEventListener("squeezestart",ee),i.removeEventListener("squeezeend",ee),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",he);for(let ae=0;ae<T.length;ae++){let Ae=A[ae];Ae!==null&&(A[ae]=null,T[ae].disconnect(Ae))}P=null,j=null,g.reset();for(let ae in f)delete f[ae];if(e.setRenderTarget(v),h=null,d=null,p=null,i=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(y.width,y.height,!1),N!==null){let ae=N.camera;ae.fov=N.fov,ae.zoom=N.zoom,ae.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",ee),i.addEventListener("selectstart",ee),i.addEventListener("selectend",ee),i.addEventListener("squeeze",ee),i.addEventListener("squeezestart",ee),i.addEventListener("squeezeend",ee),i.addEventListener("end",G),i.addEventListener("inputsourceschange",he),m.xrCompatible!==!0&&await a.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,We=null,Le=null;m.depth&&(Le=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Oe=m.stencil?zs:Bs,We=m.stencil?Io:wi);let nt={colorFormat:a.RGBA8,depthFormat:Le,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(nt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Oa(d.textureWidth,d.textureHeight,{format:Ii,type:In,depthTexture:new Os(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Oe),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Oa(h.framebufferWidth,h.framebufferHeight,{format:Ii,type:In,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function he(ae){for(let Ae=0;Ae<ae.removed.length;Ae++){let Oe=ae.removed[Ae],We=A.indexOf(Oe);We>=0&&(A[We]=null,T[We].disconnect(Oe))}for(let Ae=0;Ae<ae.added.length;Ae++){let Oe=ae.added[Ae],We=A.indexOf(Oe);if(We===-1){for(let nt=0;nt<T.length;nt++)if(nt>=A.length){A.push(Oe),We=nt;break}else if(A[nt]===null){A[nt]=Oe,We=nt;break}if(We===-1)break}let Le=T[We];Le&&Le.connect(Oe)}}function K(ae,Ae){Ae===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ae.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let Ae=ae.near,Oe=ae.far;g.texture!==null&&(g.depthNear>0&&(Ae=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),Y.near=k.near=I.near=Ae,Y.far=k.far=I.far=Oe,(P!==Y.near||j!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),P=Y.near,j=Y.far),Y.layers.mask=ae.layers.mask|6,I.layers.mask=Y.layers.mask&-5,k.layers.mask=Y.layers.mask&-3;let We=ae.parent,Le=Y.cameras;K(Y,We);for(let nt=0;nt<Le.length;nt++)K(Le[nt],We);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&ae.isPerspectiveCamera&&(N={camera:ae,fov:ae.fov,zoom:ae.zoom}),ne(ae,Y,We)};function ne(ae,Ae,Oe){Oe===null?ae.matrix.copy(Ae.matrixWorld):(ae.matrix.copy(Oe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ae.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ae.projectionMatrix),ae.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Jl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(ae){return f[ae]};let fe=null;function Ie(ae,Ae){if(c=Ae.getViewerPose(u||r),x=Ae,c!==null){let Oe=c.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let We=!1;Oe.length!==Y.cameras.length&&(Y.cameras.length=0,We=!0);for(let Pe=0;Pe<Oe.length;Pe++){let _t=Oe[Pe],Mt=null;if(h!==null)Mt=h.getViewport(_t);else{let bt=p.getViewSubImage(d,_t);Mt=bt.viewport,Pe===0&&(e.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(_))}let lt=V[Pe];lt===void 0&&(lt=new on,lt.layers.enable(Pe),lt.viewport=new da,V[Pe]=lt),lt.matrix.fromArray(_t.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(_t.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Pe===0&&(Y.matrix.copy(lt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),We===!0&&Y.cameras.push(lt)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Pe=p.getDepthInformation(Oe[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,i.renderState)}if(Le&&Le.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let Pe=0;Pe<Oe.length;Pe++){let _t=Oe[Pe].camera;if(_t){let Mt=f[_t];Mt||(Mt=new Qc,f[_t]=Mt);let lt=p.getCameraImage(_t);Mt.sourceTexture=lt}}}}for(let Oe=0;Oe<T.length;Oe++){let We=A[Oe],Le=T[Oe];We!==null&&Le!==void 0&&Le.update(We,Ae,u||r)}fe&&fe(ae,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),x=null}let Ye=new WC;Ye.setAnimationLoop(Ie),this.setAnimationLoop=function(ae){fe=ae},this.dispose=function(){}}},JD=new kt,tL=new ct;tL.set(-1,0,0,0,1,0,0,0,1);function QD(t,e){function a(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Dy(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,m,v,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),p(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&h(g,f,_)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),S(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,v):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,a(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Fa&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,a(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Fa&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,a(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,a(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let m=e.get(f),v=m.envMap,_=m.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(JD.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tL),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=v*.5,f.map&&(g.map.value=f.map,a(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function h(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,a(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fa&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){let m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jD(t,e,a,n){let i={},s={};function r(m,v){let _=v.program;n.uniformBlockBinding(m,_,i[m.id])}function o(m,v){let _=i[m.id];_===void 0&&(x(m),_=l(m),i[m.id]=_,m.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(m,T);let A=e.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function l(m){let v=t.createBuffer(),_=m.__size,T=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,_,T),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function u(m){let v=i[m.id],_=m.uniforms,T=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let A=0,y=_.length;A<y;A++){let L=_[A];if(Array.isArray(L))for(let N=0,I=L.length;N<I;N++)c(L[N],A,N,T);else c(L,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(m,v,_,T){if(d(m,v,_,T)===!0){let A=m.__offset,y=m.value;if(Array.isArray(y)){let L=0;for(let N=0;N<y.length;N++){let I=y[N],k=S(I,!0);p(I,m.__data,L),L+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,v,_){typeof m=="number"||typeof m=="boolean"?v[_]=m:m.isMatrix3?(v[_]=m.elements[0],v[_+1]=m.elements[1],v[_+2]=m.elements[2],v[_+3]=0,v[_+4]=m.elements[3],v[_+5]=m.elements[4],v[_+6]=m.elements[5],v[_+7]=0,v[_+8]=m.elements[6],v[_+9]=m.elements[7],v[_+10]=m.elements[8],v[_+11]=0):ArrayBuffer.isView(m)?v.set(m.subarray(0,v.length-_),_):m.toArray(v,_)}function d(m,v,_,T){let A=m.value,y=v+"_"+_;if(Array.isArray(A)){T[y]===void 0&&(T[y]=[]);let L=T[y],N=!1;for(let I=0;I<A.length;I++)h(A[I],L,I)===!0&&(N=!0);return N}return h(A,T,y)}function h(m,v,_){if(v[_]===void 0)return typeof m=="number"||typeof m=="boolean"?v[_]=m:ArrayBuffer.isView(m)?v[_]=m.slice():v[_]=m.clone(),!0;{let T=v[_];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return v[_]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function x(m){let v=m.uniforms,_=0,T=16;for(let y=0,L=v.length;y<L;y++){let N=Array.isArray(v[y])?v[y]:[v[y]];for(let I=0,k=N.length;I<k;I++){let V=N[I],Y=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(v[y])||Array.isArray(V.value),j=_;for(let G=0,he=Y.length;G<he;G++){let K=Y[G],ne=S(K,P),fe=_%T,Ie=fe%ne.boundary,Ye=fe+Ie;_+=Ie,Ye!==0&&T-Ye<ne.storage&&(_+=T-Ye),G===0&&(j=_),_+=ne.storage}let ee=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ee((_-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let A=_%T;return A>0&&(_+=T-A),m.__size=_,m.__cache={},this}function S(m,v){let _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=16,_.storage=48):m.isMatrix4?(_.boundary=16,_.storage=64):m.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(_.boundary=16,_.storage=m.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",m),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(m){let v=m.target;v.removeEventListener("dispose",g),t.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function f(){for(let m in i)t.deleteBuffer(i[m]);i={},s={}}return{bind:r,update:o,dispose:f}}var $D=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function eP(){return ts===null&&(ts=new qc($D,16,16,Nr,en),ts.name="DFG_LUT",ts.minFilter=mn,ts.magFilter=mn,ts.wrapS=Yi,ts.wrapT=Yi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Im=class{constructor(e={}){let{canvas:a=gC(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=In}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=r;let S=h,g=new Set([Kp,Zp,Yp]),f=new Set([In,wi,du,Io,qp,Wp]),m=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,A=null,y=[],L=[],N=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,V=null,Y=null,P=null,j=null;this._outputColorSpace=wa;let ee=0,G=0,he=null,K=-1,ne=null,fe=new da,Ie=new da,Ye=null,ae=new Xe(0),Ae=0,Oe=a.width,We=a.height,Le=1,nt=null,Zt=null,Pe=new da(0,0,Oe,We),_t=new da(0,0,Oe,We),Mt=!1,lt=new Tr,bt=new _p,Bt=!1,oa=!1,it=new kt,ot=new z,mt=new da,la={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ma(){return he===null?Le:1}let O=n;function Ha(b,U){return a.getContext(b,U)}let Nt,St,Me,jt,qe,ce,C,M,F,le,J,ue,me,Z,R,ge,w,ie,$,ye,oe,se,we;try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"187"}`),a.addEventListener("webglcontextlost",Ge,!1),a.addEventListener("webglcontextrestored",Ze,!1),a.addEventListener("webglcontextcreationerror",_e,!1),O===null){let U="webgl2";if(O=Ha(U,b),O===null)throw Ha(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(b){throw a.removeEventListener("webglcontextlost",Ge,!1),a.removeEventListener("webglcontextrestored",Ze,!1),a.removeEventListener("webglcontextcreationerror",_e,!1),at("WebGLRenderer: "+b.message),b}function st(){Nt=new d3(O),Nt.init(),oe=new YD(O,Nt),St=new e3(O,Nt,e,oe),Me=new WD(O,Nt),St.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Y=O.createFramebuffer(),P=O.createFramebuffer(),j=O.createFramebuffer(),jt=new p3(O),qe=new RD,ce=new XD(O,Nt,Me,qe,St,oe,jt),C=new c3(I),M=new gE(O),se=new jR(O,M),F=new f3(O,M,jt,se),le=new g3(O,F,M,se,jt),ie=new m3(O,St,ce),R=new t3(qe),J=new ED(I,C,Nt,St,se,R),ue=new QD(I,qe),me=new PD,Z=new kD(Nt),w=new QR(I,C,Me,le,x,l),ge=new qD(I,le,St),we=new jD(O,jt,St,Me),$=new $R(O,Nt,jt),ye=new h3(O,Nt,jt),jt.programs=J.programs,I.capabilities=St,I.extensions=Nt,I.properties=qe,I.renderLists=me,I.shadowMap=ge,I.state=Me,I.info=jt}S!==In&&(N=new y3(S,a.width,a.height,o,i,s));let xe=new Jy(I,O);this.xr=xe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=Nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(b){b!==void 0&&(Le=b,this.setSize(Oe,We,!1))},this.getSize=function(b){return b.set(Oe,We)},this.setSize=function(b,U,Q=!0){if(xe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=b,We=U,a.width=Math.floor(b*Le),a.height=Math.floor(U*Le),Q===!0&&(a.style.width=b+"px",a.style.height=U+"px"),N!==null&&N.setSize(a.width,a.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Oe*Le,We*Le).floor()},this.setDrawingBufferSize=function(b,U,Q){Oe=b,We=U,Le=Q,a.width=Math.floor(b*Q),a.height=Math.floor(U*Q),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(S===In){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(fe)},this.getViewport=function(b){return b.copy(Pe)},this.setViewport=function(b,U,Q,q){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,U,Q,q),Me.viewport(fe.copy(Pe).multiplyScalar(ma()).round())},this.getScissor=function(b){return b.copy(_t)},this.setScissor=function(b,U,Q,q){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,U,Q,q),Me.scissor(Ie.copy(_t).multiplyScalar(ma()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){Me.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){Zt=b},this.getClearColor=function(b){return b.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Q=!0){let q=0;if(b){let W=!1;if(he!==null){let be=he.texture.format;W=g.has(be)}if(W){let be=he.texture.type,Ne=f.has(be),Ce=w.getClearColor(),Te=w.getClearAlpha(),Fe=Ce.r,tt=Ce.g,dt=Ce.b;Ne?(m[0]=Fe,m[1]=tt,m[2]=dt,m[3]=Te,O.clearBufferuiv(O.COLOR,0,m)):(v[0]=Fe,v[1]=tt,v[2]=dt,v[3]=Te,O.clearBufferiv(O.COLOR,0,v))}else q|=O.COLOR_BUFFER_BIT}U&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){a.removeEventListener("webglcontextlost",Ge,!1),a.removeEventListener("webglcontextrestored",Ze,!1),a.removeEventListener("webglcontextcreationerror",_e,!1),w.dispose(),me.dispose(),Z.dispose(),ce.dispose(),qe.dispose(),C.dispose(),le.dispose(),F.dispose(),se.dispose(),we.dispose(),J.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",is),xe.removeEventListener("sessionend",Wr),tn.stop()};function Ge(b){b.preventDefault(),Fc("WebGLRenderer: Context Lost."),k=!0}function Ze(){Fc("WebGLRenderer: Context Restored."),k=!1;let b=jt.autoReset,U=ge.enabled,Q=ge.autoUpdate,q=ge.needsUpdate,W=ge.type;st(),jt.autoReset=b,ge.enabled=U,ge.autoUpdate=Q,ge.needsUpdate=q,ge.type=W}function _e(b){at("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){let U=b.target;U.removeEventListener("dispose",ht),Je(U)}function Je(b){Rn(b),qe.remove(b)}function Rn(b){let U=qe.get(b).programs;U!==void 0&&(U.forEach(function(Q){J.releaseProgram(Q)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Q,q,W,be){U===null&&(U=la);let Ne=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ce=xi(b,U,Q,q,W);Me.setMaterial(q,Ne);let Te=Q.index,Fe=1;if(q.wireframe===!0){if(Te=F.getWireframeAttribute(Q),Te===void 0)return;Fe=2}let tt=Q.drawRange,dt=Q.attributes.position,Ue=tt.start*Fe,gt=(tt.start+tt.count)*Fe;be!==null&&(Ue=Math.max(Ue,be.start*Fe),gt=Math.min(gt,(be.start+be.count)*Fe)),Te!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Te.count)):dt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,dt.count));let ea=gt-Ue;if(ea<0||ea===1/0)return;se.setup(W,q,Ce,Q,Te);let E,X=$;if(Te!==null&&(E=M.get(Te),X=ye,X.setIndex(E)),W.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*ma()),X.setMode(O.LINES)):X.setMode(O.TRIANGLES);else if(W.isLine){let te=q.linewidth;te===void 0&&(te=1),Me.setLineWidth(te*ma()),W.isLineSegments?X.setMode(O.LINES):W.isLineLoop?X.setMode(O.LINE_LOOP):X.setMode(O.LINE_STRIP)}else W.isPoints?X.setMode(O.POINTS):W.isSprite&&X.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))X.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let te=W._multiDrawStarts,D=W._multiDrawCounts,Se=W._multiDrawCount,ve=Te?M.get(Te).bytesPerElement:1,Ke=qe.get(q).currentProgram.getUniforms();for(let H=0;H<Se;H++)Ke.setValue(O,"_gl_DrawID",H),X.render(te[H]/ve,D[H])}else if(W.isInstancedMesh)X.renderInstances(Ue,ea,W.count);else if(Q.isInstancedBufferGeometry){let te=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,D=Math.min(Q.instanceCount,te);X.renderInstances(Ue,ea,D)}else X.render(Ue,ea)};function Dn(b,U,Q,q){V!==null&&b.isNodeMaterial&&V.setObject(q,b),Bt===!0&&R.setState(b,Q,!1),b.transparent===!0&&b.side===wn&&b.forceSinglePass===!1?(b.side=Fa,b.needsUpdate=!0,Ya(b,U,q),b.side=Pr,b.needsUpdate=!0,Ya(b,U,q),b.side=wn):Ya(b,U,q)}this.compile=function(b,U,Q=null){Q===null&&(Q=b),V!==null&&V.renderStart(b,U,Q),A=Z.get(Q),A.init(U),L.push(A),Q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),b!==Q&&b.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),oa=this.localClippingEnabled,Bt=R.init(this.clippingPlanes,oa),Bt===!0&&R.setGlobalState(this.clippingPlanes,U),V!==null&&ge.render(A.state.shadowsArray,Q,U);let q=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let be=W.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let Ce=be[Ne];Dn(Ce,Q,U,W),q.add(Ce)}else Dn(be,Q,U,W),q.add(be)}),A=L.pop(),V!==null&&V.renderEnd(),q},this.compileAsync=function(b,U,Q=null){let q=this.compile(b,U,Q);return new Promise(W=>{function be(){if(q.forEach(function(Ne){let Te=qe.get(Ne).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Ne)}),q.size===0){W(b);return}setTimeout(be,10)}Nt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Jn=null;function qr(b){Jn&&Jn(b)}function is(){tn.stop()}function Wr(){tn.start()}let tn=new WC;tn.setAnimationLoop(qr),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(b){Jn=b,xe.setAnimationLoop(b),b===null?tn.stop():tn.start()},xe.addEventListener("sessionstart",is),xe.addEventListener("sessionend",Wr),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(b,U);let Q=xe.enabled===!0&&xe.isPresenting===!0,q=N!==null&&(he===null||Q)&&N.begin(I,he);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(U),U=xe.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,U,he),A=Z.get(b,L.length),A.init(U),A.state.textureUnits=ce.getTextureUnits(),L.push(A),it.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?bt.setFromArrayCamera(U):lt.setFromProjectionMatrix(it,di,U.reversedDepth),oa=this.localClippingEnabled,Bt=R.init(this.clippingPlanes,oa),T=me.get(b,y.length),T.init(),y.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ne=I.xr.getDepthSensingMesh();Ne!==null&&Di(Ne,U,-1/0,I.sortObjects)}Di(b,U,0,I.sortObjects),T.finish(),V!==null&&V.updateLights(A.state.lightsArray),I.sortObjects===!0&&T.sort(nt,Zt),je=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,je&&w.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&R.beginShadows();let W=A.state.shadowsArray;if(ge.render(W,b,U),Bt===!0&&R.endShadows(),(q&&N.hasRenderPass())===!1){let Ne=T.opaque,Ce=T.transmissive;if(A.setupLights(),U.isArrayCamera){let Te=U.cameras;if(Ce.length>0)for(let Fe=0,tt=Te.length;Fe<tt;Fe++){let dt=Te[Fe];$t(Ne,Ce,b,dt)}je&&w.render(b);for(let Fe=0,tt=Te.length;Fe<tt;Fe++){let dt=Te[Fe];Ws(T,b,dt,dt.viewport)}}else Ce.length>0&&$t(Ne,Ce,b,U),je&&w.render(b),Ws(T,b,U)}he!==null&&G===0&&(ce.updateMultisampleRenderTarget(he),ce.updateRenderTargetMipmap(he)),q&&N.end(I),b.isScene===!0&&b.onAfterRender(I,b,U),se.resetDefaultState(),K=-1,ne=null,L.pop(),L.length>0?(A=L[L.length-1],ce.setTextureUnits(A.state.textureUnits),Bt===!0&&R.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,V!==null&&V.renderEnd()};function Di(b,U,Q,q){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ne=U.isArrayCamera?bt:lt;if(!b.frustumCulled||b.intersectsFrustum(Ne)){q&&mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(it);let Ce=le.update(b),Te=b.material;Te.visible&&T.push(b,Ce,Te,Q,mt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Ne=U.isArrayCamera?bt:lt;if(!b.frustumCulled||b.intersectsFrustum(Ne)){let Ce=le.update(b),Te=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),mt.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),mt.copy(Ce.boundingSphere.center)),mt.applyMatrix4(b.matrixWorld).applyMatrix4(it)),Array.isArray(Te)){let Fe=Ce.groups;for(let tt=0,dt=Fe.length;tt<dt;tt++){let Ue=Fe[tt],gt=Te[Ue.materialIndex];gt&&gt.visible&&T.push(b,Ce,gt,Q,mt.z,Ue,U)}}else Te.visible&&T.push(b,Ce,Te,Q,mt.z,null,U)}}}let be=b.children;for(let Ne=0,Ce=be.length;Ne<Ce;Ne++)Di(be[Ne],U,Q,q)}function Ws(b,U,Q,q){let{opaque:W,transmissive:be,transparent:Ne}=b;A.setupLightsView(Q),Bt===!0&&R.setGlobalState(I.clippingPlanes,Q),q&&Me.viewport(fe.copy(q)),W.length>0&&Qn(W,U,Q),be.length>0&&Qn(be,U,Q),Ne.length>0&&Qn(Ne,U,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function $t(b,U,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Ue=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Oa(1,1,{generateMipmaps:!0,type:Ue?en:In,minFilter:ks,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let be=A.state.transmissionRenderTarget[q.id],Ne=q.viewport||fe;be.setSize(Ne.z*I.transmissionResolutionScale,Ne.w*I.transmissionResolutionScale);let Ce=I.getRenderTarget(),Te=I.getActiveCubeFace(),Fe=I.getActiveMipmapLevel();I.setRenderTarget(be),I.getClearColor(ae),Ae=I.getClearAlpha(),Ae<1&&I.setClearColor(16777215,.5),I.clear(),je&&w.render(Q);let tt=I.toneMapping;I.toneMapping=es;let dt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Bt===!0&&R.setGlobalState(I.clippingPlanes,q),Qn(b,Q,q),ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,ea=U.length;gt<ea;gt++){let E=U[gt],{object:X,geometry:te,material:D,group:Se}=E;if(D.side===wn&&X.layers.test(q.layers)){let ve=D.side;D.side=Fa,D.needsUpdate=!0,ss(X,Q,q,te,D,Se),D.side=ve,D.needsUpdate=!0,Ue=!0}}Ue===!0&&(ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be))}I.setRenderTarget(Ce,Te,Fe),I.setClearColor(ae,Ae),dt!==void 0&&(q.viewport=dt),I.toneMapping=tt}function Qn(b,U,Q){let q=U.isScene===!0?U.overrideMaterial:null;for(let W=0,be=b.length;W<be;W++){let Ne=b[W],{object:Ce,geometry:Te,group:Fe}=Ne,tt=Ne.material;tt.allowOverride===!0&&q!==null&&(tt=q),Ce.layers.test(Q.layers)&&ss(Ce,U,Q,Te,tt,Fe)}}function ss(b,U,Q,q,W,be){V!==null&&W.isNodeMaterial&&V.setObject(b,W),b.onBeforeRender(I,U,Q,q,W,be),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(I,U,Q,q,b,be),W.transparent===!0&&W.side===wn&&W.forceSinglePass===!1?(W.side=Fa,W.needsUpdate=!0,I.renderBufferDirect(Q,U,q,W,b,be),W.side=Pr,W.needsUpdate=!0,I.renderBufferDirect(Q,U,q,W,b,be),W.side=wn):I.renderBufferDirect(Q,U,q,W,b,be),b.onAfterRender(I,U,Q,q,W,be)}function Xr(b){let U=0;for(let Q of b)Q.texture!==null&&U++;return U}function Ya(b,U,Q){U.isScene!==!0&&(U=la);let q=qe.get(b),W=A.state.lights,be=A.state.shadowsArray,Ne=W.state.version,Ce=J.getParameters(b,W.state,be,U,Q,A.state.lightProbeGridArray),Te=J.getProgramCacheKey(Ce),Fe=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=C.get(b.envMap||q.environment,tt),q.envMapRotation=q.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",ht),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let dt=Fe.get(Te);if(dt!==void 0){if(q.currentProgram===dt&&q.lightsStateVersion===Ne)return fa(b,Ce),dt}else Ce.uniforms=J.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,Q,Ce),b.onBeforeCompile(Ce,I),dt=J.acquireProgram(Ce,Te),Fe.set(Te,dt),q.uniforms=Ce.uniforms;let Ue=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=R.uniform),fa(b,Ce),q.needsLights=Ht(b),q.lightsStateVersion=Ne,q.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),q.numLightProbeGrids=Xr(A.state.lightProbeGridArray),q.currentProgram=dt,q.uniformsList=null,dt}function Ma(b,U,Q,q,W){let be=qe.get(b),Ne=be.currentProgram.id+","+q+","+W,Ce=be.programVariants.get(Ne);return Ce===void 0?(Ce=Ya(b,U,Q),be.programVariants.set(Ne,Ce)):(be.currentProgram=Ce,be.uniformsList=null,be.outputColorSpace=q,be.toneMapping=W),Ce}function jn(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=fu.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function fa(b,U){let Q=qe.get(b);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function xi(b,U,Q,q,W){U.isScene!==!0&&(U=la),ce.resetTextureUnits();let be=U.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,Ce=he===null?I.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ct.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=C.get(q.envMap||Ne,Te),tt=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,dt=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!Q.morphAttributes.position,gt=!!Q.morphAttributes.normal,ea=!!Q.morphAttributes.color,E=es;q.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(E=I.toneMapping);let X=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,te=X!==void 0?X.length:0,D=qe.get(q),Se=A.state.lights;if(Bt===!0&&(oa===!0||b!==ne)){let $e=b===ne&&q.id===K;R.setState(q,b,$e)}let ve=!1,Ke=!1;q.version===D.__version?D.needsLights&&D.lightsStateVersion!==Se.state.version||W.isBatchedMesh&&D.batching===!1||!W.isBatchedMesh&&D.batching===!0||W.isBatchedMesh&&D.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&D.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&D.instancing===!1||!W.isInstancedMesh&&D.instancing===!0||W.isSkinnedMesh&&D.skinning===!1||!W.isSkinnedMesh&&D.skinning===!0||W.isInstancedMesh&&D.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&D.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&D.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&D.instancingMorph===!1&&W.morphTexture!==null||D.envMap!==Fe||q.fog===!0&&D.fog!==be||D.numClippingPlanes!==void 0&&(D.numClippingPlanes!==R.numPlanes||D.numIntersection!==R.numIntersection)||D.vertexAlphas!==tt||D.vertexTangents!==dt||D.morphTargets!==Ue||D.morphNormals!==gt||D.morphColors!==ea||D.morphTargetsCount!==te||D.numLightProbeGrids!==Xr(A.state.lightProbeGridArray)?ve=!0:(D.outputColorSpace!==Ce||D.toneMapping!==E)&&(Ke=!0):(ve=!0,D.__version=q.version);let H=D.currentProgram;(ve===!0||Ke===!0)&&(H=Ke===!0?Ma(q,U,W,Ce,E):Ya(q,U,W),V&&q.isNodeMaterial&&V.onUpdateProgram(q,H,D));let Ee=!1,ut=!1,Gt=!1,xt=H.getUniforms(),pe=D.uniforms;if(Me.useProgram(H.program)&&(Ee=!0,ut=!0,Gt=!0),q.id!==K&&(K=q.id,ut=!0),Ee||ne!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(O,"projectionMatrix",b.projectionMatrix),xt.setValue(O,"viewMatrix",b.matrixWorldInverse);let Dt=xt.map.cameraPosition;Dt!==void 0&&Dt.setValue(O,ot.setFromMatrixPosition(b.matrixWorld)),St.logarithmicDepthBuffer&&xt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,ut=!0,Gt=!0)}if(D.needsLights&&(Se.state.sunShadowMap.length>0&&xt.setValue(O,"sunShadowMap",Se.state.sunShadowMap,ce),Se.state.directionalShadowMap.length>0&&xt.setValue(O,"directionalShadowMap",Se.state.directionalShadowMap,ce),Se.state.spotShadowMap.length>0&&xt.setValue(O,"spotShadowMap",Se.state.spotShadowMap,ce),Se.state.pointShadowMap.length>0&&xt.setValue(O,"pointShadowMap",Se.state.pointShadowMap,ce)),W.isSkinnedMesh){xt.setOptional(O,W,"bindMatrix"),xt.setOptional(O,W,"bindMatrixInverse");let $e=W.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),xt.setValue(O,"boneTexture",$e.boneTexture,ce))}W.isBatchedMesh&&(xt.setOptional(O,W,"batchingTexture"),xt.setValue(O,"batchingTexture",W._matricesTexture,ce),xt.setOptional(O,W,"batchingIdTexture"),xt.setValue(O,"batchingIdTexture",W._indirectTexture,ce),xt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&xt.setValue(O,"batchingColorTexture",W._colorsTexture,ce));let ke=Q.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&ie.update(W,Q,H),(ut||D.receiveShadow!==W.receiveShadow)&&(D.receiveShadow=W.receiveShadow,xt.setValue(O,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(pe.envMapIntensity.value=U.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=eP()),ut){if(xt.setValue(O,"toneMappingExposure",I.toneMappingExposure),D.needsLights&&Pn(pe,Gt),be&&q.fog===!0&&ue.refreshFogUniforms(pe,be),ue.refreshMaterialUniforms(pe,q,Le,We,A.state.transmissionRenderTarget[b.id]),D.needsLights&&D.numLightProbeGrids>0){let $e=_,Dt=0;for(let Pt of A.state.lightProbeGridArray)Pt.texture!==null&&($e.textures[Dt]=Pt.texture,$e.min[Dt]=Pt.boundingBox.min,$e.max[Dt]=Pt.boundingBox.max,$e.resolution[Dt]=Pt.resolution,Dt++);for(let Pt in $e)$e[Pt].length=Dt;pe.probesSH.value=$e.textures,pe.probesMin.value=$e.min,pe.probesMax.value=$e.max,pe.probesResolution.value=$e.resolution}fu.upload(O,jn(D),pe,ce)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fu.upload(O,jn(D),pe,ce),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(O,"center",W.center),xt.setValue(O,"modelViewMatrix",W.modelViewMatrix),xt.setValue(O,"normalMatrix",W.normalMatrix),xt.setValue(O,"modelMatrix",W.matrixWorld),q.uniformsGroups!==void 0){let $e=q.uniformsGroups;for(let Dt=0,Pt=$e.length;Dt<Pt;Dt++){let an=$e[Dt];we.update(an,H),we.bind(an,H)}}return H}function Pn(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Ht(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(b,U,Q){let q=qe.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(b.texture).__webglTexture=U,qe.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Q=qe.get(b);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Q=0){he=b,ee=U,G=Q;let q=null,W=!1,be=!1;if(b){let Ce=qe.get(b);if(Ce.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,Ce.__webglFramebuffer),fe.copy(b.viewport),Ie.copy(b.scissor),Ye=b.scissorTest,Me.viewport(fe),Me.scissor(Ie),Me.setScissorTest(Ye),K=-1;return}else if(Ce.__webglFramebuffer===void 0)ce.setupRenderTarget(b);else if(Ce.__hasExternalTextures)ce.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let tt=b.depthTexture;if(Ce.__boundDepthTexture!==tt){if(tt!==null&&qe.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(b)}}let Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(be=!0);let Fe=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?q=Fe[U][Q]:q=Fe[U],W=!0):b.samples>0&&ce.useMultisampledRTT(b)===!1?q=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[Q]:q=Fe,fe.copy(b.viewport),Ie.copy(b.scissor),Ye=b.scissorTest}else fe.copy(Pe).multiplyScalar(Le).floor(),Ie.copy(_t).multiplyScalar(Le).floor(),Ye=Mt;if(Q!==0&&(q=Y),Me.bindFramebuffer(O.FRAMEBUFFER,q)&&Me.drawBuffers(b,q),Me.viewport(fe),Me.scissor(Ie),Me.setScissorTest(Ye),W){let Ce=qe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,Q)}else if(be){let Ce=U;for(let Te=0;Te<b.textures.length;Te++){let Fe=qe.get(b.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,Q,Ce)}}else if(b!==null&&Q!==0){let Ce=qe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,Q)}K=-1};function yi(b){let U=qe.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=St.textureFormatReadable(b.format),U.__typeReadable=St.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Q,q,W,be,Ne,Ce=0){if(!(b&&b.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne],Array.isArray(Te)&&(Te=Te[0])),Te){Me.bindFramebuffer(O.FRAMEBUFFER,Te);try{let Fe=b.textures[Ce],tt=Fe.format,dt=Fe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);let Ue=yi(Fe);if(Ue.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-q&&Q>=0&&Q<=b.height-W&&O.readPixels(U,Q,q,W,oe.convert(tt),oe.convert(dt),be)}finally{let Fe=he!==null?qe.get(he).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,U,Q,q,W,be,Ne,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=b.width-q&&Q>=0&&Q<=b.height-W){Me.bindFramebuffer(O.FRAMEBUFFER,Te);let Fe=b.textures[Ce],tt=Fe.format,dt=Fe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);let Ue=yi(Fe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(U,Q,q,W,oe.convert(tt),oe.convert(dt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ea=he!==null?qe.get(he).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,ea);let E=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await yC(O,E,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(gt),O.deleteSync(E),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Q=0){let q=Math.pow(2,-Q),W=Math.floor(b.image.width*q),be=Math.floor(b.image.height*q),Ne=U!==null?U.x:0,Ce=U!==null?U.y:0;ce.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Ne,Ce,W,be),Me.unbindTexture()},this.copyTextureToTexture=function(b,U,Q=null,q=null,W=0,be=0){let Ne,Ce,Te,Fe,tt,dt,Ue,gt,ea,E=b.isCompressedTexture?b.mipmaps[be]:b.image;if(Q!==null)Ne=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,tt=Q.min.y,dt=Q.isBox3?Q.min.z:0;else{let xt=Math.pow(2,-W);Ne=Math.floor(E.width*xt),Ce=Math.floor(E.height*xt),b.isDataArrayTexture?Te=E.depth:b.isData3DTexture?Te=Math.floor(E.depth*xt):Te=1,Fe=0,tt=0,dt=0}q!==null?(Ue=q.x,gt=q.y,ea=q.z):(Ue=0,gt=0,ea=0);let X=oe.convert(U.format),te=oe.convert(U.type),D;U.isData3DTexture?(ce.setTexture3D(U,0),D=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ce.setTexture2DArray(U,0),D=O.TEXTURE_2D_ARRAY):(ce.setTexture2D(U,0),D=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Se=Me.getParameter(O.UNPACK_ROW_LENGTH),ve=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),Ke=Me.getParameter(O.UNPACK_SKIP_PIXELS),H=Me.getParameter(O.UNPACK_SKIP_ROWS),Ee=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,E.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,E.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(O.UNPACK_SKIP_ROWS,tt),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,dt);let ut=b.isDataArrayTexture||b.isData3DTexture,Gt=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let xt=qe.get(b),pe=qe.get(U),ke=qe.get(xt.__renderTarget),$e=qe.get(pe.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,ke.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Dt=0;Dt<Te;Dt++)ut&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,W,dt+Dt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,be,ea+Dt)),O.blitFramebuffer(Fe,tt,Fe+Ne,tt+Ce,Ue,gt,Ue+Ne,gt+Ce,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||qe.has(b)){let xt=qe.get(b),pe=qe.get(U);Me.bindFramebuffer(O.READ_FRAMEBUFFER,P),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,j);for(let ke=0;ke<Te;ke++)ut?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,W,dt+ke):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,W),Gt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.__webglTexture,be,ea+ke):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,be),W!==0?O.blitFramebuffer(Fe,tt,Fe+Ne,tt+Ce,Ue,gt,Ue+Ne,gt+Ce,O.COLOR_BUFFER_BIT,O.NEAREST):Gt?O.copyTexSubImage3D(D,be,Ue,gt,ea+ke,Fe,tt,Ne,Ce):O.copyTexSubImage2D(D,be,Ue,gt,Fe,tt,Ne,Ce);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gt?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(D,be,Ue,gt,ea,Ne,Ce,Te,X,te,E.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(D,be,Ue,gt,ea,Ne,Ce,Te,X,E.data):O.texSubImage3D(D,be,Ue,gt,ea,Ne,Ce,Te,X,te,E):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Ue,gt,Ne,Ce,X,te,E.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Ue,gt,E.width,E.height,X,E.data):O.texSubImage2D(O.TEXTURE_2D,be,Ue,gt,Ne,Ce,X,te,E);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Se),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),Me.pixelStorei(O.UNPACK_SKIP_ROWS,H),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,Ee),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(D),Me.unbindTexture()},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&ce.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ce.setTextureCube(b,0):b.isData3DTexture?ce.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ce.setTexture2DArray(b,0):ce.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){ee=0,G=0,he=null,Me.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),a.unpackColorSpace=Ct._getUnpackColorSpace()}};var Dm=ya(us(),1);var aL=t=>t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function nL(t,e,a=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:aL(t),size:24,node:e,...a.length>0?{aliases:a}:{}}}var iL=t=>{let e="",a=!1;for(let n of t){if(n==="-"||n==="_"||n<=" "){a=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=a?n.toUpperCase():n,a=!1}return e};var sL=t=>{let e=iL(t);return e.charAt(0).toUpperCase()+e.slice(1)};var wd=ya(us(),1);var Ad=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();var Br={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function jy(t){return t!=null}function rL(t,e={}){let a=e.attributeNames??{},n=d=>a[d]??d,i=t.size??t.width??Br.width,s=t.size??t.height??Br.height,r=t.aliases?.filter(d=>typeof d=="string"&&d.trim()!=="").map(d=>`lucide-${d}`)??[],o=[...t.name?[`lucide-${t.name}`]:[],...r],l=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?Ad(...l):Ad("lucide",...o,...l),c=e.absoluteStrokeWidth?Number(e.strokeWidth??Br["stroke-width"])*Number(t.size??t.width??Br.width)/Number(e.size??e.width??Br.width):e.strokeWidth??Br["stroke-width"];return["svg",{...Object.entries(Br).reduce((d,[h,x])=>(d[n(h)]=x,d),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&jy(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&jy(e.width)&&{[n("width")]:e.width},..."height"in e&&jy(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:c,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(d=>{let[h,x,S]=d,g=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...x}:x;return S?[h,g,S]:[h,g]})]}function oL(t,e={}){return rL(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var lL=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var mu=ya(us(),1);var tP=(0,mu.createContext)({});var uL=()=>(0,mu.useContext)(tP);var cL=(0,wd.forwardRef)(({color:t,size:e,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:s,nonScalingStroke:r,className:o="",children:l,iconNode:u=[],icon:c={node:u,aliases:[],size:24},...p},d)=>{let{size:h=24,strokeWidth:x=2,absoluteStrokeWidth:S=!1,nonScalingStroke:g=!1,color:f="currentColor",className:m=""}=uL()??{},v=!!l||lL(p),[_,T,A=[]]=oL(c,{color:t??f,width:a??e??h,height:n??e??h,strokeWidth:i??x,absoluteStrokeWidth:s??S,nonScalingStroke:r??g,className:Ad(m,o),hasA11yProp:v,attributes:p});return(0,wd.createElement)(_,{ref:d,...T},[...A.map(([y,L])=>(0,wd.createElement)(y,L)),...Array.isArray(l)?l:[l]])});function Ve(t,e=[],a=[]){let n=typeof t=="string"?nL(t,e,a):t,i=(0,Dm.forwardRef)(({className:s,...r},o)=>(0,Dm.createElement)(cL,{ref:o,icon:n,className:s,...r}));return n.name&&(i.displayName=sL(n.name)),i}var dL={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};dL.node;var Id=Ve(dL);var fL={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};fL.node;var Ro=Ve(fL);var hL={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};hL.node;var Ed=Ve(hL);var pL={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};pL.node;var Rd=Ve(pL);var mL={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};mL.node;var Dd=Ve(mL);var gL={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};gL.node;var Pd=Ve(gL);var xL={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};xL.node;var Nd=Ve(xL);var yL={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};yL.node;var Do=Ve(yL);var SL={name:"expand",size:24,node:[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]]};SL.node;var Ud=Ve(SL);var vL={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};vL.node;var Po=Ve(vL);var _L={name:"gauge",size:24,node:[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]};_L.node;var Bd=Ve(_L);var ML={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};ML.node;var Od=Ve(ML);var bL={name:"infinity",size:24,node:[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8",key:"18ogeb"}]]};bL.node;var Fd=Ve(bL);var CL={name:"keyboard",size:24,node:[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]};CL.node;var kd=Ve(CL);var LL={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};LL.node;var Or=Ve(LL);var TL={name:"map",size:24,node:[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]};TL.node;var Fr=Ve(TL);var AL={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};AL.node;var zd=Ve(AL);var wL={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};wL.node;var Hd=Ve(wL);var IL={name:"mouse-pointer-2",size:24,node:[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]};IL.node;var Gd=Ve(IL);var EL={name:"shield",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]};EL.node;var Vd=Ve(EL);var RL={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};RL.node;var Ei=Ve(RL);var DL={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};DL.node;var Ri=Ve(DL);var PL={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};PL.node;var qd=Ve(PL);var NL={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};NL.node;var kr=Ve(NL);var UL={name:"trophy",size:24,node:[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",key:"pwuv1l"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",key:"1y54w1"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",key:"e30mpu"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",key:"i0yafy"}]]};UL.node;var No=Ve(UL);var BL={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};BL.node;var Wd=Ve(BL);var OL={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};OL.node;var Xd=Ve(OL);var FL={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};FL.node;var Vs=Ve(FL);var kL={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};kL.node;var Yd=Ve(kL);var zr=["rifle","shotgun","dmr"],ha={rifle:{id:"rifle",slot:1,code:"AEGIS-IX",label:"TR\u01AF\u1EDCNG XUNG K\xCDCH",description:"C\xE2n b\u1EB1ng ho\xE0n h\u1EA3o \u1EDF m\u1ECDi c\u1EF1 ly, b\u1EAFn li\xEAn thanh t\u1ED1c \u0111\u1ED9 cao v\u1EDBi k\xEDnh ng\u1EAFm Holo.",auto:!0,magazine:30,cooldownSec:.135,reloadSec:1.38,damage:34,pellets:1,spreadHip:0,spreadAds:0,adsZoom:.77,recoilKick:.01,maxRange:95,tracerColor:"#8effd8",accentHex:"#69f7c6",bars:{power:58,cadence:88,precision:82}},shotgun:{id:"shotgun",slot:2,code:"HYDRA-12",label:"SHOTGUN CHI\u1EBEN THU\u1EACT",description:"Ph\xF3ng \u0111\u1ED3ng lo\u1EA1t 7 m\u1EA3nh \u0111\u1EA1n nhi\u1EC7t \xE1p, h\u1EE7y di\u1EC7t m\u1EE5c ti\xEAu \xE1p s\xE1t ch\u1EC9 trong 1 nh\u1ECBp.",auto:!1,magazine:8,cooldownSec:.64,reloadSec:1.68,damage:17,pellets:7,spreadHip:.054,spreadAds:.03,adsZoom:.86,recoilKick:.04,maxRange:38,tracerColor:"#ffd280",accentHex:"#ffb357",bars:{power:95,cadence:42,precision:46}},dmr:{id:"dmr",slot:3,code:"VORTEX-SR",label:"B\u1EAEN T\u1EC8A QUANG H\u1ECCC",description:"Xuy\xEAn gi\xE1p v\u1EADn t\u1ED1c si\xEAu thanh, trang b\u1ECB \u1ED1ng ng\u1EAFm thu ph\xF3ng s\xE2u \u2014 1 vi\xEAn Headshot h\u1EA1 g\u1EE5c.",auto:!1,magazine:10,cooldownSec:.4,reloadSec:1.52,damage:64,pellets:1,spreadHip:.007,spreadAds:0,adsZoom:.5,recoilKick:.026,maxRange:115,tracerColor:"#7be3ff",accentHex:"#56dcff",bars:{power:92,cadence:55,precision:98}}},aP={head:2,body:1,limb:.75};function zL(t,e){return Math.max(1,Math.round(t*aP[e]))}function HL(t,e,a,n,i=0){let s=n?a.spreadAds:a.spreadHip,r=[];for(let o=0;o<a.pellets;o++){let l=0,u=0;if(a.pellets>1&&o>0){let h=(o-1)/(a.pellets-1)*Math.PI*2+i*.67,x=s*(o%2===0?1:.78);l=Math.cos(h)*x,u=Math.sin(h)*x}else if(a.pellets===1&&s>0){let h=i*2.39996;l=Math.cos(h)*s*.5,u=Math.sin(h)*s*.5}let c=t+l,p=Math.max(-1.35,Math.min(1.35,e+u)),d=Math.cos(p);r.push([-Math.sin(c)*d,Math.sin(p),-Math.cos(c)*d])}return r}var de=ya(xn(),1);function $y(t){let e=Math.max(0,Math.floor(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function eS({stats:t,settings:e,mapCode:a,hitState:n,hurtAngleDeg:i,banner:s,killFeed:r,radarCanvasRef:o,onSelectWeapon:l}){let u=t.shots?Math.round(t.hits/t.shots*100):0,c=ha[t.weapon],p=t.mode==="timeattack"?t.timeLeft:t.time,d=t.mode==="timeattack"&&t.timeLeft<=15,h=Math.min(15,c.magazine),x=Math.round(t.ammo/c.magazine*h);return(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("div",{className:"visor-frame","aria-hidden":"true",children:[(0,de.jsx)("i",{className:"vc tl"}),(0,de.jsx)("i",{className:"vc tr"}),(0,de.jsx)("i",{className:"vc bl"}),(0,de.jsx)("i",{className:"vc br"})]}),(0,de.jsxs)("div",{className:"hud-top-console",children:[(0,de.jsxs)("div",{className:"console-seg mode",children:[(0,de.jsx)("span",{className:"live-dot"}),(0,de.jsxs)("div",{children:[(0,de.jsx)("small",{children:t.mode==="waves"?"CHI\u1EBEN D\u1ECACH \u0110\u1EE2T S\xD3NG":t.mode==="timeattack"?"\u0110UA \u0110I\u1EC2M T\u1ED0C \u0110\u1ED8":"HU\u1EA4N LUY\u1EC6N T\u1EF0 DO"}),(0,de.jsx)("b",{children:t.mode==="waves"?`\u0110\u1EE2T ${String(t.wave).padStart(2,"0")} \xB7 C\xD2N ${t.remaining}`:t.mode==="timeattack"?`${t.kills} H\u1EA0 G\u1EE4C`:"\u0110\u1EE2T LI\xCAN T\u1EE4C"})]})]}),(0,de.jsx)("div",{className:`console-timer ${d?"urgent":""}`,children:$y(p)}),(0,de.jsxs)("div",{className:"console-seg score",children:[(0,de.jsxs)("div",{children:[(0,de.jsx)("small",{children:"\u0110I\u1EC2M CHI\u1EBEN \u0110\u1EA4U"}),(0,de.jsx)("b",{children:t.points.toLocaleString("vi-VN")})]}),t.streak>=2&&(0,de.jsxs)("span",{className:"streak-badge",children:[(0,de.jsx)(Po,{size:13})," \xD7",t.streak]})]})]}),e.showMinimap&&(0,de.jsxs)("div",{className:"radar-hud","aria-hidden":"true",children:[(0,de.jsx)("canvas",{ref:o,width:144,height:144,className:"radar-canvas"}),(0,de.jsxs)("div",{className:"radar-meta",children:[(0,de.jsx)("span",{children:a}),e.showFps&&(0,de.jsxs)("b",{children:[t.fps," FPS"]})]})]}),!e.showMinimap&&e.showFps&&(0,de.jsxs)("div",{className:"fps-standalone",children:[t.fps," FPS"]}),r.length>0&&(0,de.jsx)("div",{className:"kill-feed","aria-hidden":"true",children:r.map(S=>(0,de.jsxs)("div",{className:`kill-card ${S.headshot?"hs":""}`,children:[(0,de.jsx)("span",{className:"kf-gun",children:S.weaponCode}),(0,de.jsx)("span",{className:"kf-icon",children:S.headshot?"\u26A1 HEADSHOT":"\u2316"}),(0,de.jsx)("b",{className:"kf-target",children:S.botLabel}),(0,de.jsxs)("em",{className:"kf-pts",children:["+",S.points]})]},S.id))}),t.ads&&t.weapon==="dmr"&&(0,de.jsx)("div",{className:"scope-overlay","aria-hidden":"true",children:(0,de.jsxs)("div",{className:"scope-ring",children:[(0,de.jsx)("span",{className:"scope-line left"}),(0,de.jsx)("span",{className:"scope-line right"}),(0,de.jsx)("span",{className:"scope-line top"}),(0,de.jsx)("span",{className:"scope-line bottom"}),(0,de.jsx)("div",{className:"scope-telemetry left",children:"OPTIC 2.2\xD7 \xB7 VORTEX-SR"}),(0,de.jsx)("div",{className:"scope-telemetry right",children:t.targetEnemy?`M\u1EE4C TI\xCAU ${t.targetEnemy.distanceMeters}M`:"QUANG H\u1ECCC R\xD5 N\xC9T"})]})}),t.ads&&t.weapon!=="dmr"&&(0,de.jsxs)("div",{className:"reflex-ads-brackets","aria-hidden":"true",children:[(0,de.jsx)("i",{className:"rb-left"}),(0,de.jsx)("i",{className:"rb-right"})]}),t.targetEnemy&&(0,de.jsxs)("div",{className:"target-lock-pill",style:{"--target-color":t.targetEnemy.color},"aria-hidden":"true",children:[(0,de.jsxs)("span",{children:["\u2316 ",t.targetEnemy.label," \xB7 ",t.targetEnemy.distanceMeters,"m"]}),(0,de.jsxs)("b",{children:[t.targetEnemy.hpPercent,"%"]}),(0,de.jsx)("div",{className:"target-mini-hp",children:(0,de.jsx)("i",{style:{width:`${t.targetEnemy.hpPercent}%`}})})]}),i!==null&&(0,de.jsx)("div",{className:"damage-direction",style:{transform:`translate(-50%, -50%) rotate(${i}deg)`},"aria-hidden":"true",children:(0,de.jsx)("i",{})}),(0,de.jsxs)("div",{className:`crosshair style-${e.crosshairStyle} ${t.ads?"ads":""} ${t.targetEnemy?"locked":""} ${n==="head"?"headshot":n==="body"?"hit":""}`,style:{"--ch-color":e.crosshairColor},children:[(0,de.jsx)("span",{}),(0,de.jsx)("span",{}),(0,de.jsx)("span",{}),(0,de.jsx)("span",{}),(0,de.jsx)("i",{}),t.reloading&&(0,de.jsxs)("svg",{className:"reload-ring",viewBox:"0 0 44 44",children:[(0,de.jsx)("circle",{cx:"22",cy:"22",r:"19",className:"ring-bg"}),(0,de.jsx)("circle",{cx:"22",cy:"22",r:"19",className:"ring-fg",style:{strokeDashoffset:`${119.4*(1-t.reloadProgress)}`}})]})]}),n==="head"&&(0,de.jsx)("div",{className:"headshot-tag",children:"\u26A1 HEADSHOT \xD72"}),s&&(0,de.jsx)("div",{className:"hud-banner",children:s}),(0,de.jsxs)("div",{className:"playing-hud",children:[(0,de.jsxs)("div",{className:"hud-panel bio-panel",children:[(0,de.jsxs)("div",{className:"hud-label-row",children:[(0,de.jsxs)("span",{children:[(0,de.jsx)(Vd,{size:14})," GI\xC1P SINH H\u1ECCC"]}),(0,de.jsx)("em",{className:"stance-tag",children:t.airborne?"TR\xCAN KH\xD4NG":t.crouching?"NG\u1ED2I N\u1EA4P":"C\u01A0 \u0110\u1ED8NG"})]}),(0,de.jsxs)("div",{className:"bio-main",children:[(0,de.jsxs)("div",{className:`hud-big-num ${t.health<=30?"critical":""}`,children:[t.health,(0,de.jsx)("small",{children:"/100"})]}),(0,de.jsxs)("div",{className:"medkit-slots",title:"Nh\u1EA5n [Q] d\xF9ng B\u1ED9 c\u1EE9u th\u01B0\u01A1ng (+35 HP)",children:[(0,de.jsx)("small",{children:"[Q] C\u1EE8U TH\u01AF\u01A0NG"}),(0,de.jsx)("div",{children:[0,1,2,3,4].map(S=>(0,de.jsx)("i",{className:S<t.medkits?"filled":""},S))})]})]}),(0,de.jsx)("div",{className:"segmented-hp",children:Array.from({length:20},(S,g)=>{let f=(g+1)*5,m=t.health>=f-2;return(0,de.jsx)("i",{className:`${m?"on":""} ${t.health<=30&&m?"crit":""}`},g)})})]}),(0,de.jsxs)("div",{className:"hud-center-dock",children:[(0,de.jsx)("div",{className:"weapon-dock",children:zr.map(S=>{let g=ha[S],f=t.weapon===S;return(0,de.jsxs)("button",{type:"button",className:`dock-slot ${f?"active":""}`,style:{"--slot-accent":g.accentHex},onPointerDown:m=>{m.stopPropagation(),l(S)},children:[(0,de.jsxs)("span",{className:"slot-key",children:["[",g.slot,"]"]}),(0,de.jsx)("b",{children:g.code}),(0,de.jsxs)("small",{children:[t.ammos[S],"/",g.magazine]})]},S)})}),(0,de.jsxs)("div",{className:"combat-kpis",children:[(0,de.jsxs)("div",{children:[(0,de.jsx)(qd,{size:13})," H\u1EA0 ",(0,de.jsx)("strong",{children:String(t.kills).padStart(2,"0")})]}),(0,de.jsxs)("div",{children:["\u26A1 HS ",(0,de.jsx)("strong",{children:t.headshots})]}),(0,de.jsxs)("div",{children:[(0,de.jsx)(Bd,{size:13})," CX ",(0,de.jsxs)("strong",{children:[u,"%"]})]})]})]}),(0,de.jsxs)("div",{className:"hud-panel ammo-panel",children:[(0,de.jsxs)("div",{className:"hud-label-row right",children:[(0,de.jsx)("span",{children:c.code}),(0,de.jsx)("small",{children:c.label})]}),(0,de.jsx)("div",{className:"ammo-main",children:(0,de.jsxs)("div",{className:`hud-big-num ${t.ammo===0?"critical":""}`,children:[String(t.ammo).padStart(2,"0"),(0,de.jsxs)("small",{children:["/",String(c.magazine).padStart(2,"0")]})]})}),(0,de.jsx)("div",{className:"ammo-pips",children:Array.from({length:h},(S,g)=>(0,de.jsx)("i",{className:g<x?"on":""},g))}),(0,de.jsx)("div",{className:"ammo-hint",children:t.reloading?"\u0110ANG N\u1EA0P \u0110\u1EA0N...":t.ads?"NG\u1EAEM QUANG H\u1ECCC S\u1EAEC N\xC9T (ADS)":"[R] N\u1EA0P \u0110\u1EA0N \xB7 [CHU\u1ED8T PH\u1EA2I] NG\u1EAEM"})]})]})]})}var ns=["sector07","neon_shibuya","solar_foundry","cryo_glacier","desert_outpost","orbital_station","crimson_citadel","emerald_jungle","cargo_dock","zenith_temple","quantum_grid"];function Nm(t){return typeof t=="string"&&ns.includes(t)}var Da={sector07:{id:"sector07",index:1,isNew:!1,code:"SECTOR-07",name:"L\xD5I H\u1EA0T NH\xC2N SECTOR 07",combatTag:"\u0110A D\u1EE4NG \xB7 C\xC2N B\u1EB0NG",description:"\u0110\u1EA5u tr\u01B0\u1EDDng ti\xEAu chu\u1EA9n v\u1EDBi l\xF5i ph\u1EA3n \u1EE9ng trung t\xE2m, l\xF4 c\u1ED1t hai c\xE1nh v\xE0 t\u1EA5m ch\u1EAFn th\u1EA5p \u0111\u1EC3 ng\u1ED3i n\u1EA5p ph\u1EA3n c\xF4ng.",halfSize:27,floorPattern:"metal",coverStyle:"bunker",landmark:"reactor",skyTop:"#061116",skyHorizon:"#1c3b3e",fogColor:"#13282b",fogDensity:.0085,hemiSky:"#c6f7e8",hemiGround:"#1d2b2f",sunColor:"#e2fff2",sunIntensity:3.1,sunPos:[-18,38,16],starIntensity:.85,auroraIntensity:.35,floorBase:"#2d3b3a",wallBase:"#243232",coverBase:"#1d292a",accentColor:"#69f7c6",secondaryAccent:"#f5ad56",particleColor:"#69f7c6",coverBlocks:[{x:-9,z:-8,w:5,d:3,h:2.5},{x:9,z:-10,w:5,d:3,h:2.5},{x:-15,z:-1,w:3,d:5,h:2.8},{x:15,z:1,w:3,d:5,h:2.8},{x:-7,z:7,w:4,d:2.8,h:1.45},{x:8,z:8,w:4,d:2.8,h:1.45},{x:0,z:-15,w:5,d:3,h:2},{x:0,z:17.5,w:4.8,d:2.4,h:1.4}],playerSpawn:[0,22.5],botSpawns:[[-11,-18],[0,-21],[11,-17],[-19,-12],[19,-5],[-19,8],[20,10],[-21,-21]],respawnSpots:[[-20,-20],[20,-19],[-20,10],[20,10],[0,-22],[-12,-21],[12,-21],[-19,-4]]},neon_shibuya:{id:"neon_shibuya",index:2,isNew:!0,code:"NEO-TOKYO",name:"PH\u1ED0 \u0110\xCAM NEO-TOKYO",combatTag:"\u0110\xD4 TH\u1ECA C\u1EACN CHI\u1EBEN \xB7 CQB",description:"Khu ph\u1ED1 th\u01B0\u01A1ng m\u1EA1i \u0111i\u1EC7n t\u1EED r\u1EF1c s\xE1ng \xE1nh \u0111\xE8n Neon t\xEDm - lam l\xFAc n\u1EEDa \u0111\xEAm. Nh\u1ECBp \u0111\u1ED9 giao tranh c\u1EADn chi\u1EBFn c\u1EF1c nhanh.",halfSize:25,floorPattern:"metal",coverStyle:"crate",landmark:"neon_spire",skyTop:"#0b061a",skyHorizon:"#37164a",fogColor:"#1f1030",fogDensity:.009,hemiSky:"#f5c2ff",hemiGround:"#1b132b",sunColor:"#ffd6ff",sunIntensity:2.85,sunPos:[20,34,-14],starIntensity:.9,auroraIntensity:.65,floorBase:"#242034",wallBase:"#1d192c",coverBase:"#2a223b",accentColor:"#ff5ef7",secondaryAccent:"#3cf2ff",particleColor:"#ff77fa",coverBlocks:[{x:-7.5,z:-6,w:3.6,d:4.6,h:3.1},{x:7.5,z:-6,w:3.6,d:4.6,h:3.1},{x:-15,z:-13,w:4.2,d:2.8,h:2.4},{x:15,z:-13,w:4.2,d:2.8,h:2.4},{x:-14.5,z:5,w:3.2,d:4.8,h:2.7},{x:14.5,z:5,w:3.2,d:4.8,h:2.7},{x:-5.5,z:9.5,w:3.8,d:2.2,h:1.4},{x:5.5,z:9.5,w:3.8,d:2.2,h:1.4},{x:0,z:-15.5,w:5.2,d:2.6,h:1.8}],playerSpawn:[0,21],botSpawns:[[-10,-19],[0,-21],[10,-19],[-19,-6],[19,-6],[-19,13],[19,13],[0,-10.5]],respawnSpots:[[-19,-19],[19,-19],[-20,0],[20,0],[0,-21.5],[-10,-20],[10,-20],[0,-10.5]]},solar_foundry:{id:"solar_foundry",index:3,isNew:!0,code:"SOLAR-FDY",name:"L\xD2 \u0110\xDAC NHI\u1EC6T H\u1EA0CH",combatTag:"C\xD4NG NGHI\u1EC6P H\u1EA0NG N\u1EB6NG",description:"X\u01B0\u1EDFng luy\u1EC7n kim plasma r\u1EF1c l\u1EEDa v\u1EDBi l\xF2 nung trung t\xE2m t\u1ECFa t\xE0n l\u1EEDa n\xF3ng, c\u1ED9t tr\u1EE5 th\xE9p l\u1EDBn v\xE0 h\xE0nh lang \u0111\u1ECD s\xFAng hai b\xEAn.",halfSize:28,floorPattern:"metal",coverStyle:"bunker",landmark:"lava_crucible",skyTop:"#1b0d10",skyHorizon:"#6e3419",fogColor:"#361c12",fogDensity:.0085,hemiSky:"#ffd7ad",hemiGround:"#2e1b14",sunColor:"#ffc278",sunIntensity:3.45,sunPos:[-24,32,-18],starIntensity:.25,auroraIntensity:.2,floorBase:"#382d29",wallBase:"#2f2421",coverBase:"#261e1c",accentColor:"#ff9638",secondaryAccent:"#5ce6ff",particleColor:"#ffaa44",coverBlocks:[{x:-10,z:0,w:3.6,d:3.6,h:4.2},{x:10,z:0,w:3.6,d:3.6,h:4.2},{x:-10,z:-12,w:5.2,d:2.8,h:2.4},{x:10,z:-12,w:5.2,d:2.8,h:2.4},{x:-18,z:-4,w:2.8,d:5.5,h:2.6},{x:18,z:-4,w:2.8,d:5.5,h:2.6},{x:-8,z:11,w:4.5,d:2.4,h:1.45},{x:8,z:11,w:4.5,d:2.4,h:1.45},{x:0,z:16.5,w:5,d:2.2,h:1.4}],playerSpawn:[0,23.5],botSpawns:[[-14,-20],[0,-21],[14,-20],[-22,-12],[22,-12],[-22,8],[22,8],[0,-14]],respawnSpots:[[-22,-21],[22,-21],[0,-23],[-15,-19],[15,-19],[-22,5],[22,5],[0,-14]]},cryo_glacier:{id:"cryo_glacier",index:4,isNew:!0,code:"CRYO-ARC",name:"TR\u1EA0M B\u0102NG B\u1EAEC C\u1EF0C",combatTag:"T\u1EA6M XA \xB7 B\u1EAEN T\u1EC8A R\xD5 N\xC9T",description:"C\u0103n c\u1EE9 nghi\xEAn c\u1EE9u b\u0103ng v\u0129nh c\u1EEDu d\u01B0\u1EDBi b\u1EA7u tr\u1EDDi c\u1EF1c quang xanh bi\u1EBFc. M\u1EB7t s\xE0n s\xE1ng r\xF5 gi\xFAp ph\xE1t hi\u1EC7n m\u1EE5c ti\xEAu c\u1EF1c nhanh \u1EDF t\u1EA7m xa.",halfSize:30,floorPattern:"stone",coverStyle:"crystal",landmark:"ice_obelisk",skyTop:"#07182b",skyHorizon:"#2e6387",fogColor:"#1e425e",fogDensity:.0068,hemiSky:"#e8f8ff",hemiGround:"#2b4359",sunColor:"#f2fbff",sunIntensity:3.35,sunPos:[22,40,18],starIntensity:.75,auroraIntensity:.95,floorBase:"#4c6175",wallBase:"#384c61",coverBase:"#2d4257",accentColor:"#56e2ff",secondaryAccent:"#a78bfa",particleColor:"#d9f7ff",coverBlocks:[{x:-12,z:-9,w:4.2,d:3.4,h:3.2},{x:12,z:-9,w:4.2,d:3.4,h:3.2},{x:-19,z:2,w:3.4,d:5.2,h:2.8},{x:19,z:2,w:3.4,d:5.2,h:2.8},{x:0,z:-17,w:6,d:2.8,h:2.2},{x:-9,z:9,w:4.4,d:2.6,h:1.45},{x:9,z:9,w:4.4,d:2.6,h:1.45},{x:0,z:19,w:5.2,d:2.4,h:1.4}],playerSpawn:[0,25.5],botSpawns:[[-14,-23],[0,-24],[14,-23],[-23,-14],[23,-14],[-24,11],[24,11],[0,-11]],respawnSpots:[[-24,-23],[24,-23],[0,-25],[-15,-22],[15,-22],[-24,8],[24,8],[-18,-5]]},desert_outpost:{id:"desert_outpost",index:5,isNew:!0,code:"HELIOS-04",name:"PH\xC1O \u0110\xC0I SA M\u1EA0C HELIOS",combatTag:"BAN NG\xC0Y \xB7 \u0110\u1EA4U S\xDANG M\u1EDE",description:"Ti\u1EC1n \u0111\u1ED3n qu\xE2n s\u1EF1 gi\u1EEFa n\u1EAFng v\xE0ng sa m\u1EA1c r\u1EF1c r\u1EE1 v\u1EDBi c\xF4ng s\u1EF1 \u0111\xE1 sa th\u1EA1ch, tr\u1EA1m radar xoay v\xE0 t\u1EA7m nh\xECn ban ng\xE0y si\xEAu tho\xE1ng.",halfSize:29,floorPattern:"sand",coverStyle:"bunker",landmark:"radar_dish",skyTop:"#1f4f78",skyHorizon:"#d99b66",fogColor:"#8c694b",fogDensity:.0062,hemiSky:"#fff0d4",hemiGround:"#59422e",sunColor:"#fff1cf",sunIntensity:3.6,sunPos:[-28,44,12],starIntensity:0,auroraIntensity:0,floorBase:"#786149",wallBase:"#5e4a37",coverBase:"#4d3b2b",accentColor:"#ffbe47",secondaryAccent:"#38e4c8",particleColor:"#ffe0a3",coverBlocks:[{x:-11,z:-11,w:5.4,d:3.2,h:2.6},{x:11,z:-11,w:5.4,d:3.2,h:2.6},{x:-17,z:0,w:3.2,d:6,h:3},{x:17,z:0,w:3.2,d:6,h:3},{x:-6,z:-2,w:3.2,d:2.4,h:1.45},{x:6,z:4,w:3.2,d:2.4,h:1.45},{x:-10,z:12,w:4.8,d:2.6,h:2.2},{x:10,z:12,w:4.8,d:2.6,h:2.2},{x:0,z:18.5,w:4.6,d:2.2,h:1.4}],playerSpawn:[0,24.5],botSpawns:[[-14,-22],[0,-23],[14,-22],[-23,-12],[23,-12],[-23,10],[23,10],[0,-16]],respawnSpots:[[-23,-22],[23,-22],[0,-24],[-15,-20],[15,-20],[-23,8],[23,8],[0,-16]]},orbital_station:{id:"orbital_station",index:6,isNew:!0,code:"ASTRA-09",name:"TR\u1EA0M QU\u1EF8 \u0110\u1EA0O ASTRA-9",combatTag:"KH\xD4NG GIAN \xB7 KHOA H\u1ECCC VI\u1EC4N T\u01AF\u1EDENG",description:"Khoang t\xE1c chi\u1EBFn tr\xEAn tr\u1EA1m v\u0169 tr\u1EE5 h\u1EE3p kim tr\u1EAFng-titan nh\xECn ra d\u1EA3i ng\xE2n h\xE0 d\xE0y \u0111\u1EB7c sao, h\xE0nh tinh ph\xE1t s\xE1ng v\xE0 l\xF5i Warp.",halfSize:28,floorPattern:"metal",coverStyle:"holo",landmark:"warp_core",skyTop:"#030611",skyHorizon:"#14274e",fogColor:"#0c1830",fogDensity:.007,hemiSky:"#d9e8ff",hemiGround:"#1e2738",sunColor:"#eaf3ff",sunIntensity:3.25,sunPos:[25,36,-20],starIntensity:1,auroraIntensity:.45,floorBase:"#3b4556",wallBase:"#2f394a",coverBase:"#252f40",accentColor:"#63b3ff",secondaryAccent:"#ff9452",particleColor:"#8cc8ff",coverBlocks:[{x:-8.5,z:-8.5,w:3.8,d:3.8,h:2.9},{x:8.5,z:-8.5,w:3.8,d:3.8,h:2.9},{x:-8.5,z:8.5,w:3.8,d:3.8,h:2.2},{x:8.5,z:8.5,w:3.8,d:3.8,h:2.2},{x:-17.5,z:0,w:2.8,d:6.4,h:2.8},{x:17.5,z:0,w:2.8,d:6.4,h:2.8},{x:0,z:-17,w:5.8,d:2.6,h:1.5},{x:0,z:17,w:5.2,d:2.4,h:1.4}],playerSpawn:[0,23.5],botSpawns:[[-13,-21],[0,-23],[13,-21],[-22,-12],[22,-12],[-22,11],[22,11],[0,-11]],respawnSpots:[[-22,-21],[22,-21],[0,-23.5],[-14,-20],[14,-20],[-22,10],[22,10],[-13,0]]},crimson_citadel:{id:"crimson_citadel",index:7,isNew:!0,code:"OBSIDIAN",name:"TH\xC0NH TR\xCC \u0110\u1ECE OBSIDIAN",combatTag:"\u0110\u1ED0I X\u1EE8NG \xB7 C\u01AF\u1EDCNG \u0110\u1ED8 CAO",description:"Ph\xE1o \u0111\xE0i \u0111\xE1 n\xFAi l\u1EEDa \u0111en tuy\u1EC1n kh\u1EAFc m\u1EA1ch n\u0103ng l\u01B0\u1EE3ng \u0111\u1ECF th\u1EABm, c\xE1c c\u1ED9t tr\u1EE5 \u0111\xE1 cao v\xFAt v\xE0 \u0111\xE0n t\u1EBF n\u0103ng l\u01B0\u1EE3ng \u1EDF trung t\xE2m.",halfSize:27,floorPattern:"stone",coverStyle:"marble",landmark:"obsidian_altar",skyTop:"#120508",skyHorizon:"#4f121d",fogColor:"#290b11",fogDensity:.0085,hemiSky:"#ffc2cb",hemiGround:"#241015",sunColor:"#ffccd2",sunIntensity:3.15,sunPos:[-16,36,20],starIntensity:.55,auroraIntensity:.4,floorBase:"#2e2226",wallBase:"#24191d",coverBase:"#1e1418",accentColor:"#ff4769",secondaryAccent:"#ffc152",particleColor:"#ff5c7a",coverBlocks:[{x:-7,z:-7,w:3,d:3,h:4.5},{x:7,z:-7,w:3,d:3,h:4.5},{x:-7,z:7,w:3,d:3,h:4.5},{x:7,z:7,w:3,d:3,h:4.5},{x:-16,z:-2,w:3.4,d:5,h:2.5},{x:16,z:-2,w:3.4,d:5,h:2.5},{x:0,z:-15.5,w:5.6,d:2.6,h:1.5},{x:0,z:16.5,w:5,d:2.4,h:1.4}],playerSpawn:[0,22.5],botSpawns:[[-12,-20],[0,-21.5],[12,-20],[-21,-12],[21,-12],[-21,10],[21,10],[0,-11]],respawnSpots:[[-21,-20],[21,-20],[0,-22],[-13,-19],[13,-19],[-21,9],[21,9],[0,-11]]},emerald_jungle:{id:"emerald_jungle",index:8,isNew:!0,code:"EDEN-BIO",name:"KHU SINH QUY\u1EC2N EDEN",combatTag:"SINH H\u1ECCC \xB7 \u0110\u1ED8T K\xCDCH \u0110A H\u01AF\u1EDANG",description:"V\xF2m nghi\xEAn c\u1EE9u sinh th\xE1i ph\u1EE7 r\xEAu xanh v\xE0 tinh th\u1EC3 ph\xE1t quang sinh h\u1ECDc, \u0111om \u0111\xF3m l\u01A1 l\u1EEDng c\xF9ng \xE1nh n\u1EAFng xuy\xEAn qua m\xE1i v\xF2m.",halfSize:28,floorPattern:"stone",coverStyle:"crystal",landmark:"bio_tree",skyTop:"#0d2621",skyHorizon:"#3b7359",fogColor:"#1f4032",fogDensity:.0075,hemiSky:"#dcffe8",hemiGround:"#243829",sunColor:"#f2ffcf",sunIntensity:3.35,sunPos:[18,42,14],starIntensity:.2,auroraIntensity:.5,floorBase:"#364a3b",wallBase:"#2a3d30",coverBase:"#233629",accentColor:"#5dff9e",secondaryAccent:"#ffe066",particleColor:"#a8ff78",coverBlocks:[{x:-11,z:-7,w:4.4,d:3.4,h:2.7},{x:11,z:-9,w:4.4,d:3.4,h:2.7},{x:-16,z:4,w:3.6,d:4.4,h:2.9},{x:16,z:3,w:3.6,d:4.4,h:2.9},{x:-5,z:-15,w:4.2,d:2.8,h:2.1},{x:6,z:-16,w:4.2,d:2.8,h:2.1},{x:-7.5,z:11,w:4.2,d:2.4,h:1.45},{x:7.5,z:11,w:4.2,d:2.4,h:1.45},{x:0,z:17.5,w:4.6,d:2.2,h:1.4}],playerSpawn:[0,23.5],botSpawns:[[-13,-21],[0,-22.5],[13,-21],[-22,-11],[22,-11],[-22,11],[22,11],[0,-9]],respawnSpots:[[-22,-21],[22,-21],[0,-23],[-14,-20],[14,-20],[-22,10],[22,10],[0,-9]]},cargo_dock:{id:"cargo_dock",index:9,isNew:!0,code:"TITAN-DOCK",name:"C\u1EA2NG CONTAINER TITAN",combatTag:"M\xCA CUNG 3 L\xC0N \xB7 SHOTGUN & RIFLE",description:"B\u1EBFn c\u1EA3ng h\u1EADu c\u1EA7n l\xFAc ch\u1EADp cho\u1EA1ng t\u1ED1i v\u1EDBi c\xE1c th\xF9ng Container b\u1ECDc th\xE9p x\u1EBFp th\xE0nh 3 l\xE0n chi\u1EBFn thu\u1EADt v\xE0 c\u1EA7n c\u1EA9u gi\xE0n kh\u1ED5ng l\u1ED3.",halfSize:29,floorPattern:"metal",coverStyle:"crate",landmark:"crane_rig",skyTop:"#0f1b2e",skyHorizon:"#3c5675",fogColor:"#233447",fogDensity:.0075,hemiSky:"#d9ecff",hemiGround:"#242c36",sunColor:"#ffe4c4",sunIntensity:3.2,sunPos:[-26,34,-16],starIntensity:.45,auroraIntensity:.15,floorBase:"#353e47",wallBase:"#2a333d",coverBase:"#284057",accentColor:"#38d6ff",secondaryAccent:"#ff9d3b",particleColor:"#7ce2ff",coverBlocks:[{x:-11,z:-10,w:3.2,d:7.2,h:2.9},{x:11,z:-10,w:3.2,d:7.2,h:2.9},{x:-18.5,z:2,w:3.2,d:6.8,h:2.9},{x:18.5,z:2,w:3.2,d:6.8,h:2.9},{x:-4.5,z:1,w:4.6,d:2.6,h:2.5},{x:5.5,z:-2,w:4.6,d:2.6,h:2.5},{x:-9,z:12,w:5,d:2.6,h:1.45},{x:9,z:12,w:5,d:2.6,h:1.45},{x:0,z:18.5,w:4.8,d:2.4,h:1.4}],playerSpawn:[0,24.5],botSpawns:[[-16,-21],[0,-22],[16,-21],[-23,-12],[23,-12],[-23,12],[23,12],[0,-14]],respawnSpots:[[-23,-22],[23,-22],[0,-24],[-16,-20],[16,-20],[-23,11],[23,11],[0,-14]]},zenith_temple:{id:"zenith_temple",index:10,isNew:!0,code:"ZENITH-IX",name:"\u0110\u1EC0N TH\u1EDC \u0110\u1EC8NH V\xC2N \u0110\xC0I",combatTag:"TH\xC1NH \u0110\u1ECAA TR\xCAN M\xC2Y \xB7 S\xC1NG R\xD5",description:"Th\xE1nh \u0111\u01B0\u1EDDng c\u1EA9m th\u1EA1ch tr\u1EAFng vi\u1EC1n v\xE0ng kim l\u01A1 l\u1EEDng gi\u1EEFa bi\u1EC3n m\xE2y ho\xE0ng h\xF4n, h\xE0ng c\u1ED9t \u0111\xE1 c\u1ED5 \u0111\u1EA1i v\xE0 v\u1EA7ng h\xE0o quang trung t\xE2m.",halfSize:28,floorPattern:"stone",coverStyle:"marble",landmark:"zen_pagoda",skyTop:"#1f3b63",skyHorizon:"#f2b880",fogColor:"#7d6e6d",fogDensity:.0058,hemiSky:"#fff7e6",hemiGround:"#4f4640",sunColor:"#fff2d6",sunIntensity:3.55,sunPos:[24,38,-22],starIntensity:.1,auroraIntensity:0,floorBase:"#635e59",wallBase:"#524c46",coverBase:"#47413b",accentColor:"#ffd466",secondaryAccent:"#4ef2c2",particleColor:"#ffe89e",coverBlocks:[{x:-10,z:-11,w:4.2,d:3.2,h:3.4},{x:10,z:-11,w:4.2,d:3.2,h:3.4},{x:-16,z:-1,w:3.2,d:4.6,h:3.4},{x:16,z:-1,w:3.2,d:4.6,h:3.4},{x:-10,z:9,w:4.2,d:2.6,h:1.45},{x:10,z:9,w:4.2,d:2.6,h:1.45},{x:0,z:-17,w:5.4,d:2.6,h:2},{x:0,z:17.5,w:5,d:2.4,h:1.4}],playerSpawn:[0,23.5],botSpawns:[[-14,-21],[0,-23],[14,-21],[-22,-11],[22,-11],[-22,10],[22,10],[0,-10]],respawnSpots:[[-22,-21],[22,-21],[0,-23.5],[-15,-20],[15,-20],[-22,9],[22,9],[0,-10]]},quantum_grid:{id:"quantum_grid",index:11,isNew:!0,code:"QUANTUM-VR",name:"MA TR\u1EACN L\u01AF\u1EE2NG T\u1EEC VR",combatTag:"LUY\u1EC6N T\xC2M ESPORTS \xB7 SI\xCAU N\xC9T",description:"Ph\xF2ng m\xF4 ph\u1ECFng Aim Lab chu\u1EA9n thi \u0111\u1EA5u Esports v\u1EDBi l\u01B0\u1EDBi quang h\u1ECDc t\xEDm-lam t\u1ED1i gi\u1EA3n, kh\xF4ng nhi\u1EC5u th\u1ECB gi\xE1c, n\u1ED5i b\u1EADt m\u1EE5c ti\xEAu 100%.",halfSize:31,floorPattern:"grid",coverStyle:"holo",landmark:"quantum_cube",skyTop:"#07091c",skyHorizon:"#1c2559",fogColor:"#101638",fogDensity:.0055,hemiSky:"#dce6ff",hemiGround:"#192042",sunColor:"#eef2ff",sunIntensity:3.3,sunPos:[0,46,16],starIntensity:.95,auroraIntensity:.7,floorBase:"#22294a",wallBase:"#1b213d",coverBase:"#252e54",accentColor:"#7cf7ff",secondaryAccent:"#b57bff",particleColor:"#7cf7ff",coverBlocks:[{x:-12,z:-10,w:4.5,d:3,h:2.4},{x:12,z:-10,w:4.5,d:3,h:2.4},{x:-20,z:1,w:3,d:5,h:2.6},{x:20,z:1,w:3,d:5,h:2.6},{x:-8,z:10,w:4,d:2.4,h:1.4},{x:8,z:10,w:4,d:2.4,h:1.4},{x:0,z:-18,w:5.2,d:2.6,h:1.8},{x:0,z:19.5,w:4.8,d:2.2,h:1.35}],playerSpawn:[0,26],botSpawns:[[-15,-24],[0,-25],[15,-24],[-24,-13],[24,-13],[-24,12],[24,12],[0,-11]],respawnSpots:[[-24,-24],[24,-24],[0,-26],[-16,-23],[16,-23],[-24,11],[24,11],[0,-11]]}};var Lt=ya(xn(),1);function tS({spec:t,size:e=84}){let a=t.halfSize+2,n=s=>(s+a)/(a*2)*e,i=s=>s/(a*2)*e;return(0,Lt.jsxs)("svg",{width:e,height:e,viewBox:`0 0 ${e} ${e}`,className:"map-blueprint-svg","aria-hidden":"true",children:[(0,Lt.jsx)("rect",{x:2,y:2,width:e-4,height:e-4,fill:t.skyTop,stroke:t.accentColor,strokeOpacity:.45,strokeWidth:1.2}),(0,Lt.jsx)("line",{x1:e/2,y1:4,x2:e/2,y2:e-4,stroke:t.accentColor,strokeOpacity:.14,strokeWidth:1}),(0,Lt.jsx)("line",{x1:4,y1:e/2,x2:e-4,y2:e/2,stroke:t.accentColor,strokeOpacity:.14,strokeWidth:1}),(0,Lt.jsx)("circle",{cx:e/2,cy:e/2,r:i(4.6),fill:"none",stroke:t.accentColor,strokeOpacity:.5,strokeWidth:1}),t.coverBlocks.map((s,r)=>(0,Lt.jsx)("rect",{x:n(s.x-s.w/2),y:n(s.z-s.d/2),width:Math.max(2,i(s.w)),height:Math.max(2,i(s.d)),fill:s.h<=1.6?t.secondaryAccent:t.accentColor,fillOpacity:s.h<=1.6?.55:.78},r)),(0,Lt.jsx)("circle",{cx:n(t.playerSpawn[0]),cy:n(t.playerSpawn[1]),r:2.8,fill:"#ffffff"})]})}function aS({selectedMapId:t,onSelectMap:e,onClose:a}){let n=Da[t];return(0,Lt.jsx)("div",{className:"modal-backdrop",onClick:a,children:(0,Lt.jsxs)("section",{className:"modal-card maps-modal",role:"dialog","aria-modal":"true","aria-label":"Ch\u1ECDn b\u1EA3n \u0111\u1ED3 chi\u1EBFn \u0111\u1EA5u",onClick:i=>i.stopPropagation(),children:[(0,Lt.jsxs)("div",{className:"modal-header",children:[(0,Lt.jsxs)("div",{children:[(0,Lt.jsx)("span",{className:"modal-eyebrow",children:"H\u1EC6 TH\u1ED0NG \u0110\u1ECAA H\xCCNH CHI\u1EBEN THU\u1EACT \xB7 11 \u0110\u1EA4U TR\u01AF\u1EDCNG (10 MAP M\u1EDAI)"}),(0,Lt.jsxs)("h2",{children:[(0,Lt.jsx)(Fr,{size:22})," CH\u1ECCN B\u1EA2N \u0110\u1ED2 XU\u1EA4T K\xCDCH"]})]}),(0,Lt.jsx)("button",{className:"icon-close",onClick:a,"aria-label":"\u0110\xF3ng",children:(0,Lt.jsx)(Vs,{size:19})})]}),(0,Lt.jsx)("div",{className:"maps-grid",children:ns.map(i=>{let s=Da[i],r=i===t;return(0,Lt.jsxs)("button",{type:"button",className:`map-card ${r?"active":""}`,style:{"--map-accent":s.accentColor,"--map-bg":`linear-gradient(135deg, ${s.skyTop} 0%, ${s.skyHorizon} 100%)`},onClick:()=>e(i),children:[(0,Lt.jsx)("div",{className:"map-card-preview",children:(0,Lt.jsx)(tS,{spec:s,size:78})}),(0,Lt.jsxs)("div",{className:"map-card-info",children:[(0,Lt.jsxs)("div",{className:"map-card-top",children:[(0,Lt.jsxs)("span",{className:"map-code",children:["#",String(s.index).padStart(2,"0")," \xB7 ",s.code]}),s.isNew&&(0,Lt.jsxs)("em",{className:"new-map-badge",children:[(0,Lt.jsx)(Ri,{size:10})," M\u1EDAI"]})]}),(0,Lt.jsx)("b",{children:s.name}),(0,Lt.jsx)("small",{className:"map-tag",children:s.combatTag}),(0,Lt.jsx)("p",{children:s.description})]}),r&&(0,Lt.jsx)("span",{className:"map-selected-mark",children:(0,Lt.jsx)(Ed,{size:13})})]},i)})}),(0,Lt.jsxs)("div",{className:"modal-footer map-modal-footer",children:[(0,Lt.jsxs)("div",{className:"selected-map-summary",children:[(0,Lt.jsx)(Nd,{size:16}),(0,Lt.jsxs)("span",{children:["\u0110ANG CH\u1ECCN: ",(0,Lt.jsx)("strong",{children:n.name})," (",n.halfSize*2,"\xD7",n.halfSize*2,"m \xB7 ",n.coverBlocks.length," c\xF4ng s\u1EF1 ch\u1EAFn \u0111\u1EA1n)"]})]}),(0,Lt.jsx)("button",{type:"button",className:"tactical-btn primary",onClick:a,children:"X\xC1C NH\u1EACN B\u1EA2N \u0110\u1ED2"})]})]})})}var Hr=ya(us(),1);var WL={cyber:{id:"cyber",label:"\u0110\xCAM NG\u1ECCC L\u1EE4C \xB7 SECTOR 07",shortLabel:"NG\u1ECCC L\u1EE4C",skyTop:"#071116",skyHorizon:"#1b3538",fogColor:"#15272a",fogDensity:.0085,hemiSky:"#b7f0df",hemiGround:"#1a2428",sunColor:"#d9f4e6",sunIntensity:3,floorBase:"#2a3635",wallBase:"#233030",coverBase:"#1b2627",accentColor:"#69f7c6",secondaryAccent:"#f0a854"},solar:{id:"solar",label:"HO\xC0NG H\xD4N L\xD2 PH\u1EA2N \u1EE8NG",shortLabel:"HO\xC0NG H\xD4N",skyTop:"#191019",skyHorizon:"#593325",fogColor:"#36221c",fogDensity:.0085,hemiSky:"#ffd5a8",hemiGround:"#2b1d1b",sunColor:"#ffbe7b",sunIntensity:3.3,floorBase:"#382f2c",wallBase:"#2f2726",coverBase:"#241d1d",accentColor:"#ff9d47",secondaryAccent:"#5de6ff"},cryo:{id:"cryo",label:"PH\xD2NG TH\xCD NGHI\u1EC6M CRYO",shortLabel:"B\u0102NG GI\xC1",skyTop:"#0b1829",skyHorizon:"#2d4f6c",fogColor:"#1f374d",fogDensity:.007,hemiSky:"#dff4ff",hemiGround:"#243546",sunColor:"#eef8ff",sunIntensity:3.2,floorBase:"#3c4c5c",wallBase:"#324252",coverBase:"#243240",accentColor:"#56dcff",secondaryAccent:"#a78bfa"}},nS={easy:{speedMult:.72,damageMult:.625,cooldownMult:1.4,scoreMult:.85,label:"D\u1EC4"},normal:{speedMult:1,damageMult:1,cooldownMult:1,scoreMult:1,label:"TH\u01AF\u1EDCNG"},hard:{speedMult:1.42,damageMult:1.5,cooldownMult:.7,scoreMult:1.35,label:"KH\xD3"}},qs={striker:{kind:"striker",label:"STRIKER",maxHealth:100,speed:1.55,stopDistance:9,fireRange:22,damage:8,cooldownBase:2.3,cooldownJitter:1.4,scale:1,armorColor:"#b5c7be",secondaryColor:"#2d4040",glowColor:"#ff6b35",dropChance:.26,scoreValue:100},rusher:{kind:"rusher",label:"RUSHER",maxHealth:70,speed:2.65,stopDistance:3.4,fireRange:14,damage:6,cooldownBase:1.42,cooldownJitter:.8,scale:.88,armorColor:"#d9c882",secondaryColor:"#363022",glowColor:"#ffe03d",dropChance:.3,scoreValue:135},heavy:{kind:"heavy",label:"TITAN",maxHealth:240,speed:1.08,stopDistance:10.5,fireRange:26,damage:13,cooldownBase:2.45,cooldownJitter:1.05,scale:1.26,armorColor:"#b3a3cc",secondaryColor:"#2c243b",glowColor:"#ff2e7e",dropChance:.88,scoreValue:300}};function XL(t){return t==="easy"||t==="normal"||t==="hard"}function YL(t){return t==="waves"||t==="timeattack"||t==="endless"}function ZL(t){return t==="cyber"||t==="solar"||t==="cryo"}function KL(t){return t<6?"striker":t%8===0?"heavy":t%3===0?"rusher":"striker"}function iS(t,e=1){let a=Math.max(1,Math.floor(t)),n=Math.max(0,e-1)*2,i=Math.min(30,4+a*2+n),s=[],r=a>=3?Math.min(4,Math.floor((a-1)/2)+(a%5===0?1:0)):0,o=a>=2?Math.min(i-r-2,Math.floor(i*.35)):1,l=Math.max(1,i-r-o);for(let u=0;u<l;u++)s.push("striker");for(let u=0;u<o;u++)s.push("rusher");for(let u=0;u<r;u++)s.push("heavy");return s}var Um="aimforge-scores-v1";function Zd(){if(typeof window>"u")return[];try{let t=JSON.parse(localStorage.getItem(Um)||"[]");return Array.isArray(t)?t.filter(sP).slice(0,60):[]}catch{return[]}}function QL(){if(!(typeof window>"u"))try{localStorage.removeItem(Um)}catch{}}function sP(t){if(!t||typeof t!="object")return!1;let e=t;return!(!(typeof e.name=="string"&&e.name.length>=1&&e.name.length<=16&&XL(e.difficulty)&&typeof e.date=="string"&&!Number.isNaN(Date.parse(e.date))&&Number.isInteger(e.kills)&&Number(e.kills)>=0&&Number(e.kills)<=1e4&&Number.isInteger(e.shots)&&Number(e.shots)>=0&&Number(e.shots)<=1e5&&Number.isInteger(e.hits)&&Number(e.hits)>=0&&Number(e.hits)<=Number(e.shots)&&Number(e.kills)<=Number(e.hits)&&typeof e.time=="number"&&Number.isFinite(e.time)&&e.time>=0&&e.time<=86400&&Number(e.shots)<=(e.time+1)*9)||e.headshots!==void 0&&(!Number.isInteger(e.headshots)||Number(e.headshots)<0||Number(e.headshots)>Number(e.hits))||e.points!==void 0&&(!Number.isInteger(e.points)||Number(e.points)<0||Number(e.points)>9999999)||e.maxStreak!==void 0&&(!Number.isInteger(e.maxStreak)||Number(e.maxStreak)<0)||e.wave!==void 0&&(!Number.isInteger(e.wave)||Number(e.wave)<1||Number(e.wave)>999)||e.mode!==void 0&&!YL(e.mode)||e.mapId!==void 0&&!Nm(e.mapId))}function jL(t){return[...t].sort((e,a)=>(a.points??a.kills*100)-(e.points??e.kills*100)||a.kills-e.kills||(a.wave??0)-(e.wave??0)||a.hits/Math.max(1,a.shots)-e.hits/Math.max(1,a.shots)||e.time-a.time)}var JL=[{minLevel:1,title:"T\xC2N BINH CHI\u1EBEN THU\u1EACT"},{minLevel:4,title:"\u0110\u1EB6C V\u1EE4 TI\u1EC0N PHONG"},{minLevel:8,title:"X\u1EA0 TH\u1EE6 TINH NHU\u1EC6"},{minLevel:14,title:"CH\u1EC8 HUY CHI\u1EBEN TR\u01AF\u1EDCNG"},{minLevel:22,title:"B\u1EACC TH\u1EA6Y T\xC2M NG\u1EAEM"},{minLevel:32,title:"HUY\u1EC0N THO\u1EA0I AIMFORGE"}];function sS(t){let e=t.difficulty==="hard"?1.35:t.difficulty==="easy"?.85:1,a=t.kills*28+(t.headshots??0)*18+Math.max(0,(t.wave??1)-1)*55;return Math.round(a*e)}function Bm(t){let e=0,a=0,n=0,i=0,s=0,r=0,o=1;for(let d of t){e+=sS(d),a+=d.kills,n+=d.headshots??0,i+=d.shots,s+=d.hits;let h=d.points??d.kills*100;h>r&&(r=h),(d.wave??1)>o&&(o=d.wave??1)}let l=1,u=e,c=450;for(;u>=c&&l<99;)u-=c,l++,c=450+(l-1)*180;let p=JL[0].title;for(let d of JL)l>=d.minLevel&&(p=d.title);return{level:l,rankTitle:p,xpCurrent:u,xpNext:c,xpPercent:Math.min(100,Math.round(u/c*100)),totalMatches:t.length,totalKills:a,totalHeadshots:n,bestPoints:r,bestWave:o,avgAccuracy:i>0?Math.round(s/i*100):0}}var He=ya(xn(),1),rP={easy:"D\u1EC4",normal:"TH\u01AF\u1EDCNG",hard:"KH\xD3"},oP={waves:"\u0110\u1EE2T S\xD3NG",timeattack:"90 GI\xC2Y",endless:"T\u1EF0 DO"};function rS({onCleared:t,onClose:e}){let[a,n]=(0,Hr.useState)(()=>Zd()),[i,s]=(0,Hr.useState)("all"),[r,o]=(0,Hr.useState)("top"),[l,u]=(0,Hr.useState)(!1),c=(0,Hr.useMemo)(()=>Bm(a),[a]),p=(0,Hr.useMemo)(()=>{let h=i==="all"?a:a.filter(x=>(x.mode||"waves")===i);return r==="top"?jL(h):[...h].sort((x,S)=>Date.parse(S.date)-Date.parse(x.date))},[a,i,r]);function d(){if(!l){u(!0);return}QL(),n([]),u(!1),t()}return(0,He.jsx)("div",{className:"modal-backdrop",onClick:e,children:(0,He.jsxs)("section",{className:"modal-card scores-modal",role:"dialog","aria-modal":"true","aria-label":"H\u1ED3 s\u01A1 \u0111\u1EB7c v\u1EE5 v\xE0 b\u1EA3ng th\xE0nh t\xEDch",onClick:h=>h.stopPropagation(),children:[(0,He.jsxs)("div",{className:"modal-header",children:[(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{className:"modal-eyebrow",children:"H\u1ED2 S\u01A0 CHI\u1EBEN \u0110\u1EA4U C\xC1 NH\xC2N \xB7 L\u01AFU TR\u1EEE NGO\u1EA0I TUY\u1EBEN"}),(0,He.jsxs)("h2",{children:[(0,He.jsx)(No,{size:22})," H\u1ED2 S\u01A0 & K\u1EF6 L\u1EE4C"]})]}),(0,He.jsx)("button",{className:"icon-close",onClick:e,"aria-label":"\u0110\xF3ng",children:(0,He.jsx)(Vs,{size:19})})]}),(0,He.jsxs)("div",{className:"career-banner",children:[(0,He.jsxs)("div",{className:"career-rank-head",children:[(0,He.jsxs)("div",{className:"career-lv",children:["LV.",String(c.level).padStart(2,"0")]}),(0,He.jsxs)("div",{className:"career-rank-info",children:[(0,He.jsx)("small",{children:"QU\xC2N H\xC0M HI\u1EC6N T\u1EA0I"}),(0,He.jsxs)("b",{children:[(0,He.jsx)(Ro,{size:15})," ",c.rankTitle]}),(0,He.jsx)("div",{className:"xp-track",children:(0,He.jsx)("i",{style:{width:`${c.xpPercent}%`}})})]}),(0,He.jsxs)("div",{className:"career-xp-num",children:[c.xpCurrent," / ",c.xpNext," XP"]})]}),(0,He.jsxs)("div",{className:"career-kpis",children:[(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{children:"T\u1ED4NG H\u1EA0 G\u1EE4C"}),(0,He.jsx)("strong",{children:c.totalKills})]}),(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{children:"HEADSHOT"}),(0,He.jsx)("strong",{children:c.totalHeadshots})]}),(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{children:"K\u1EF6 L\u1EE4C \u0110I\u1EC2M"}),(0,He.jsx)("strong",{children:c.bestPoints.toLocaleString("vi-VN")})]}),(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{children:"\u0110\u1EE2T CAO NH\u1EA4T"}),(0,He.jsxs)("strong",{children:["W",c.bestWave]})]}),(0,He.jsxs)("div",{children:[(0,He.jsx)("span",{children:"CH\xCDNH X\xC1C TB"}),(0,He.jsxs)("strong",{children:[c.avgAccuracy,"%"]})]})]})]}),(0,He.jsx)("div",{className:"score-tabs",children:[["all","T\u1EA4T C\u1EA2 CH\u1EBE \u0110\u1ED8"],["waves","\u0110\u1EE2T S\xD3NG (WAVE)"],["timeattack","\u0110UA 90 GI\xC2Y"],["endless","HU\u1EA4N LUY\u1EC6N T\u1EF0 DO"]].map(([h,x])=>(0,He.jsx)("button",{type:"button",className:i===h?"active":"",onClick:()=>s(h),children:x},h))}),(0,He.jsxs)("div",{className:"score-Subbar",children:[(0,He.jsxs)("div",{className:"sort-pills",children:[(0,He.jsx)("button",{type:"button",className:r==="top"?"active":"",onClick:()=>o("top"),children:"\u0110I\u1EC2M CAO NH\u1EA4T"}),(0,He.jsx)("button",{type:"button",className:r==="recent"?"active":"",onClick:()=>o("recent"),children:"L\u1ECACH S\u1EEC G\u1EA6N \u0110\xC2Y"})]}),a.length>0&&(0,He.jsxs)("button",{type:"button",className:"clear-scores-btn",onClick:d,children:[(0,He.jsx)(kr,{size:13})," ",l?"NH\u1EA4N L\u1EA6N N\u1EEEA \u0110\u1EC2 X\xD3A":"X\xD3A D\u1EEE LI\u1EC6U"]})]}),(0,He.jsxs)("div",{className:"score-table",children:[(0,He.jsxs)("div",{className:"score-row score-header",children:[(0,He.jsx)("span",{children:"#"}),(0,He.jsx)("span",{children:"\u0110\u1EB6C V\u1EE4"}),(0,He.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8"}),(0,He.jsx)("span",{children:"H\u1EA0 / HS / CX"}),(0,He.jsx)("span",{children:"\u0110I\u1EC2M S\u1ED0"})]}),p.length===0?(0,He.jsx)("div",{className:"score-empty",children:"CH\u01AFA C\xD3 L\u01AF\u1EE2T \u0110\u1EA4U N\xC0O \u2014 H\xC3Y XU\u1EA4T K\xCDCH \u0110\u1EC2 GHI K\u1EF6 L\u1EE4C \u0110\u1EA6U TI\xCAN"}):p.slice(0,25).map((h,x)=>{let S=h.shots?Math.round(h.hits/h.shots*100):0,g=h.headshots??0,f=h.points??h.kills*100,v=`${h.mapId?Da[h.mapId]?.code:"SECTOR-07"} \xB7 ${oP[h.mode||"waves"]} \xB7 ${rP[h.difficulty]}${(h.mode||"waves")==="waves"&&h.wave?` \xB7 W${h.wave}`:""}`;return(0,He.jsxs)("div",{className:"score-row",children:[(0,He.jsx)("span",{className:"rank-num",children:String(x+1).padStart(2,"0")}),(0,He.jsxs)("span",{children:[(0,He.jsx)("b",{children:h.name}),(0,He.jsxs)("small",{className:"score-date",children:[new Date(h.date).toLocaleString("vi-VN")," \xB7"," ",Math.floor(h.time/60),":",String(Math.floor(h.time%60)).padStart(2,"0")]})]}),(0,He.jsx)("span",{children:v}),(0,He.jsxs)("span",{children:[h.kills," K \xB7 ",g," HS \xB7 ",S,"%"]}),(0,He.jsx)("strong",{children:f.toLocaleString("vi-VN")})]},`${h.date}-${x}`)})]})]})})}var $L="aimforge-settings-v2",eT=[{value:"#b9f8d5",label:"NG\u1ECCC L\u1EE4C"},{value:"#56dcff",label:"XANH QUANG H\u1ECCC"},{value:"#ffe066",label:"V\xC0NG T\xC2M \u0110I\u1EC2M"},{value:"#ff6b9d",label:"H\u1ED2NG LASER"}],pa={agentName:"\u0110\u1EB6C V\u1EE4 01",sensitivity:1,fov:76,volume:.78,muted:!1,crosshairStyle:"cross",crosshairColor:"#b9f8d5",quality:"ultra",theme:"cyber",mapId:"sector07",enemyHighlight:!0,showMinimap:!0,showDamageNumbers:!0,showFps:!0,touchControls:!1};function oS(t,e,a,n){return typeof t!="number"||!Number.isFinite(t)?n:Math.max(e,Math.min(a,t))}function tT(t){if(!t||typeof t!="object")return{...pa};let e=t,a=typeof e.agentName=="string"?e.agentName.trim().slice(0,16):"",n=e.crosshairStyle==="dot"||e.crosshairStyle==="circle"||e.crosshairStyle==="cross"?e.crosshairStyle:pa.crosshairStyle,i=e.quality==="low"||e.quality==="high"||e.quality==="ultra"?e.quality:pa.quality,s=ZL(e.theme)?e.theme:pa.theme,r=Nm(e.mapId)?e.mapId:pa.mapId,o=typeof e.crosshairColor=="string"&&/^#[0-9a-fA-F]{6}$/.test(e.crosshairColor)?e.crosshairColor:pa.crosshairColor;return{agentName:a||pa.agentName,sensitivity:Number(oS(e.sensitivity,.25,3,pa.sensitivity).toFixed(2)),fov:Math.round(oS(e.fov,60,105,pa.fov)),volume:Number(oS(e.volume,0,1,pa.volume).toFixed(2)),muted:!!e.muted,crosshairStyle:n,crosshairColor:o,quality:i,theme:s,mapId:r,enemyHighlight:typeof e.enemyHighlight=="boolean"?e.enemyHighlight:pa.enemyHighlight,showMinimap:typeof e.showMinimap=="boolean"?e.showMinimap:pa.showMinimap,showDamageNumbers:typeof e.showDamageNumbers=="boolean"?e.showDamageNumbers:pa.showDamageNumbers,showFps:typeof e.showFps=="boolean"?e.showFps:pa.showFps,touchControls:typeof e.touchControls=="boolean"?e.touchControls:pa.touchControls}}function aT(){if(typeof window>"u")return{...pa};try{let t=localStorage.getItem($L)||localStorage.getItem("aimforge-settings-v1");return t?tT(JSON.parse(t)):{...pa}}catch{return{...pa}}}function nT(t){let e=tT(t);if(typeof window<"u")try{localStorage.setItem($L,JSON.stringify(e))}catch{}return e}var Be=ya(xn(),1);function lS({settings:t,onChange:e,onClose:a}){function n(i){e({...t,...i})}return(0,Be.jsx)("div",{className:"modal-backdrop",onClick:a,children:(0,Be.jsxs)("section",{className:"modal-card settings-modal",role:"dialog","aria-modal":"true","aria-label":"C\xE0i \u0111\u1EB7t \u0111\u1ED3 ho\u1EA1 v\xE0 \u0111i\u1EC1u khi\u1EC3n",onClick:i=>i.stopPropagation(),children:[(0,Be.jsxs)("div",{className:"modal-header",children:[(0,Be.jsxs)("div",{children:[(0,Be.jsx)("span",{className:"modal-eyebrow",children:"C\u1EA4U H\xCCNH H\u1EC6 TH\u1ED0NG \xB7 OFFLINE HDR ENGINE 4.0"}),(0,Be.jsxs)("h2",{children:[(0,Be.jsx)(Ei,{size:22})," \u0110\u1ED2 HO\u1EA0, B\u1EA2N \u0110\u1ED2 & \u0110I\u1EC0U KHI\u1EC2N"]})]}),(0,Be.jsx)("button",{className:"icon-close",onClick:a,"aria-label":"\u0110\xF3ng",children:(0,Be.jsx)(Vs,{size:19})})]}),(0,Be.jsxs)("div",{className:"settings-columns",children:[(0,Be.jsxs)("div",{className:"settings-section",children:[(0,Be.jsxs)("div",{className:"section-label",children:[(0,Be.jsx)(Hd,{size:14})," \u0110\u1ED2 HO\u1EA0 3D & B\u1EA2N \u0110\u1ED2"]}),(0,Be.jsxs)("label",{className:"settings-field",children:[(0,Be.jsx)("span",{children:"B\u1EA2N \u0110\u1ED2 \u0110\u1EA4U TR\u01AF\u1EDCNG (11 MAP)"}),(0,Be.jsx)("select",{className:"tactical-select",value:t.mapId,onChange:i=>n({mapId:i.target.value}),children:ns.map(i=>{let s=Da[i];return(0,Be.jsxs)("option",{value:i,children:["#",String(s.index).padStart(2,"0")," \u2014 ",s.name," ",s.isNew?"(M\u1EDAI)":""]},i)})})]}),(0,Be.jsxs)("div",{className:"settings-field",children:[(0,Be.jsx)("span",{children:"CH\u1EA4T L\u01AF\u1EE2NG \u0110\u1ED2 HO\u1EA0 (GRAPHICS PRESET)"}),(0,Be.jsx)("div",{className:"segmented-row",children:[["ultra","SI\xCAU C\u1EA4P (HDR BLOOM)"],["high","CAO (S\u1EAEC N\xC9T)"],["low","T\u1ED0I \u01AFU FPS"]].map(([i,s])=>(0,Be.jsx)("button",{type:"button",className:t.quality===i?"active":"",onClick:()=>n({quality:i}),children:s},i))})]}),(0,Be.jsxs)("label",{className:"settings-field",children:[(0,Be.jsxs)("span",{children:["G\xD3C NH\xCCN CAMERA (FOV) ",(0,Be.jsxs)("strong",{children:[t.fov,"\xB0"]})]}),(0,Be.jsx)("input",{type:"range",min:60,max:105,step:1,value:t.fov,onChange:i=>n({fov:Number(i.target.value)})})]}),(0,Be.jsxs)("div",{className:"settings-toggles",children:[(0,Be.jsxs)("label",{children:[(0,Be.jsx)("input",{type:"checkbox",checked:t.enemyHighlight,onChange:i=>n({enemyHighlight:i.target.checked})}),(0,Be.jsx)("span",{children:"VI\u1EC0N PH\xC1T QUANG N\u1ED4I B\u1EACT M\u1EE4C TI\xCAU \u0110\u1ECACH (D\u1EC4 NH\xCCN T\u1EA6M XA)"})]}),(0,Be.jsxs)("label",{children:[(0,Be.jsx)("input",{type:"checkbox",checked:t.showDamageNumbers,onChange:i=>n({showDamageNumbers:i.target.checked})}),(0,Be.jsx)("span",{children:"HI\u1EC2N TH\u1ECA S\u1ED0 S\xC1T TH\u01AF\u01A0NG N\u1ED4I 3D KHI B\u1EAEN TR\xDANG"})]}),(0,Be.jsxs)("label",{children:[(0,Be.jsx)("input",{type:"checkbox",checked:t.showMinimap,onChange:i=>n({showMinimap:i.target.checked})}),(0,Be.jsx)("span",{children:"HI\u1EC2N TH\u1ECA RADAR QU\xC9T M\u1EE4C TI\xCAU"})]}),(0,Be.jsxs)("label",{children:[(0,Be.jsx)("input",{type:"checkbox",checked:t.showFps,onChange:i=>n({showFps:i.target.checked})}),(0,Be.jsx)("span",{children:"HI\u1EC2N TH\u1ECA CH\u1EC8 S\u1ED0 KHUNG H\xCCNH (FPS)"})]}),(0,Be.jsxs)("label",{children:[(0,Be.jsx)("input",{type:"checkbox",checked:t.touchControls,onChange:i=>n({touchControls:i.target.checked})}),(0,Be.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8 N\xDAT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG (MOBILE / TABLET)"})]})]})]}),(0,Be.jsxs)("div",{className:"settings-section",children:[(0,Be.jsxs)("div",{className:"section-label",children:[(0,Be.jsx)(Do,{size:14})," T\xC2M NG\u1EAEM, CHU\u1ED8T & H\u1ED2 S\u01A0"]}),(0,Be.jsxs)("label",{className:"settings-field",children:[(0,Be.jsx)("span",{children:"BI\u1EC6T DANH \u0110\u1EB6C V\u1EE4 (L\u01AFU TR\xCAN THI\u1EBET B\u1ECA)"}),(0,Be.jsx)("input",{type:"text",maxLength:16,value:t.agentName,onChange:i=>n({agentName:i.target.value.slice(0,16)||"\u0110\u1EB6C V\u1EE4 01"}),placeholder:"\u0110\u1EB6C V\u1EE4 01"})]}),(0,Be.jsxs)("label",{className:"settings-field",children:[(0,Be.jsxs)("span",{children:["\u0110\u1ED8 NH\u1EA0Y CHU\u1ED8T (SENSITIVITY) ",(0,Be.jsxs)("strong",{children:[t.sensitivity.toFixed(2),"x"]})]}),(0,Be.jsx)("input",{type:"range",min:.25,max:3,step:.05,value:t.sensitivity,onChange:i=>n({sensitivity:Number(i.target.value)})})]}),(0,Be.jsxs)("label",{className:"settings-field",children:[(0,Be.jsxs)("span",{children:["\xC2M L\u01AF\u1EE2NG T\u1ED4NG ",(0,Be.jsxs)("strong",{children:[Math.round(t.volume*100),"%"]})]}),(0,Be.jsx)("input",{type:"range",min:0,max:1,step:.05,value:t.volume,onChange:i=>n({volume:Number(i.target.value),muted:!1})})]}),(0,Be.jsxs)("div",{className:"settings-field",children:[(0,Be.jsx)("span",{children:"KI\u1EC2U T\xC2M NG\u1EAEM"}),(0,Be.jsx)("div",{className:"segmented-row",children:[["cross","CH\u1EEE TH\u1EACP"],["dot","CH\u1EA4M T\xC2M"],["circle","V\xD2NG QUANG H\u1ECCC"]].map(([i,s])=>(0,Be.jsx)("button",{type:"button",className:t.crosshairStyle===i?"active":"",onClick:()=>n({crosshairStyle:i}),children:s},i))})]}),(0,Be.jsxs)("div",{className:"settings-field",children:[(0,Be.jsx)("span",{children:"M\xC0U S\u1EAEC T\xC2M NG\u1EAEM"}),(0,Be.jsx)("div",{className:"color-swatches",children:eT.map(i=>(0,Be.jsxs)("button",{type:"button",className:t.crosshairColor===i.value?"active":"",style:{"--swatch":i.value},onClick:()=>n({crosshairColor:i.value}),children:[(0,Be.jsx)("i",{style:{background:i.value}}),i.label]},i.value))})]})]})]}),(0,Be.jsxs)("div",{className:"modal-footer",children:[(0,Be.jsx)("button",{type:"button",className:"tactical-btn secondary",onClick:()=>e({...pa,agentName:t.agentName}),children:"KH\xD4I PH\u1EE4C M\u1EB6C \u0110\u1ECANH"}),(0,Be.jsx)("button",{type:"button",className:"tactical-btn primary",onClick:a,children:"\xC1P D\u1EE4NG & \u0110\xD3NG"})]})]})})}var gu=ya(us(),1),En=ya(xn(),1);function uS({bridgeRef:t,ads:e,crouching:a,onLook:n,onFireChange:i,onToggleAds:s,onReload:r,onJump:o,onToggleCrouch:l,onHeal:u,onPause:c}){let p=(0,gu.useRef)(null),d=(0,gu.useRef)({x:0,y:0}),h=(0,gu.useRef)(null),[x,S]=(0,gu.useState)({x:0,y:0}),g=42;return(0,En.jsxs)("div",{className:"touch-layer",children:[(0,En.jsx)("div",{className:"touch-stick",onPointerDown:f=>{if(p.current!==null)return;f.currentTarget.setPointerCapture(f.pointerId),p.current=f.pointerId;let m=f.currentTarget.getBoundingClientRect();d.current={x:m.left+m.width/2,y:m.top+m.height/2}},onPointerMove:f=>{if(p.current!==f.pointerId)return;let m=f.clientX-d.current.x,v=f.clientY-d.current.y,_=Math.hypot(m,v),T=_>g?g/_:1,A=m*T,y=v*T;S({x:A,y}),t.current.moveX=A/g,t.current.moveY=-y/g},onPointerUp:f=>{p.current===f.pointerId&&(p.current=null,S({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},onPointerCancel:f=>{p.current===f.pointerId&&(p.current=null,S({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},children:(0,En.jsx)("div",{className:"touch-stick-knob",style:{transform:`translate(${x.x}px, ${x.y}px)`}})}),(0,En.jsx)("div",{className:"touch-look-zone",onPointerDown:f=>{h.current===null&&(f.currentTarget.setPointerCapture(f.pointerId),h.current={id:f.pointerId,x:f.clientX,y:f.clientY})},onPointerMove:f=>{if(!h.current||h.current.id!==f.pointerId)return;let m=f.clientX-h.current.x,v=f.clientY-h.current.y;h.current.x=f.clientX,h.current.y=f.clientY,n(m*1.65,v*1.65)},onPointerUp:f=>{h.current?.id===f.pointerId&&(h.current=null)},onPointerCancel:f=>{h.current?.id===f.pointerId&&(h.current=null)}}),(0,En.jsxs)("div",{className:"touch-actions",children:[(0,En.jsx)("button",{type:"button",className:`touch-btn ${e?"active":""}`,onPointerDown:s,children:"NG\u1EAEM"}),(0,En.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:o,children:"NH\u1EA2Y"}),(0,En.jsx)("button",{type:"button",className:`touch-btn ${a?"active":""}`,onPointerDown:l,children:"NG\u1ED2I"}),(0,En.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:r,children:"N\u1EA0P"}),(0,En.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:u,children:"+M\xC1U"}),(0,En.jsx)("button",{type:"button",className:"touch-btn fire",onPointerDown:f=>{f.currentTarget.setPointerCapture(f.pointerId),i(!0)},onPointerUp:()=>i(!1),onPointerCancel:()=>i(!1),children:"B\u1EAEN"})]}),(0,En.jsx)("button",{type:"button",className:"touch-pause-btn",onPointerDown:c,children:"T\u1EA0M D\u1EEANG"})]})}var Om=class{constructor(){this.ctx=null;this.noiseBuffer=null;this.volume=.75;this.muted=!1}setConfig(e,a){this.volume=Math.max(0,Math.min(1,e)),this.muted=a}ensureContext(){if(this.muted||this.volume<=.001)return null;try{if(this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuffer){let e=Math.floor(this.ctx.sampleRate*.22),a=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=a.getChannelData(0);for(let i=0;i<e;i++)n[i]=(Math.random()*2-1)*Math.exp(-i/(e*.35));this.noiseBuffer=a}return this.ctx}catch{return null}}gainScale(e){return Math.max(5e-4,e*this.volume)}playTone(e,a,n,i,s,r=0){let o=this.ensureContext();if(o)try{let l=o.currentTime+r,u=o.createOscillator(),c=o.createGain();u.type=i,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(Math.max(28,a),l+n),c.gain.setValueAtTime(this.gainScale(s),l),c.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(c),c.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playNoise(e,a,n,i,s=1.1,r=0){let o=this.ensureContext();if(!(!o||!this.noiseBuffer))try{let l=o.currentTime+r,u=o.createBufferSource();u.buffer=this.noiseBuffer;let c=o.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(e,l),c.Q.setValueAtTime(s,l);let p=o.createGain();p.gain.setValueAtTime(this.gainScale(i),l),p.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(c),c.connect(p),p.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playShot(e){e==="rifle"?(this.playNoise(1850,"bandpass",.075,.09,.9),this.playTone(155,50,.085,"sawtooth",.055)):e==="shotgun"?(this.playNoise(920,"lowpass",.16,.14,.8),this.playTone(98,34,.17,"triangle",.09),this.playTone(340,220,.05,"square",.02,.24)):(this.playNoise(2600,"bandpass",.11,.1,1.3),this.playTone(220,44,.15,"sawtooth",.065),this.playTone(880,310,.09,"sine",.025))}playHit(e){e?(this.playTone(1220,1480,.075,"sine",.06),this.playTone(1840,2120,.11,"triangle",.045,.02)):this.playTone(680,420,.06,"sine",.04)}playWeaponSwitch(){this.playTone(420,560,.045,"triangle",.025)}playReloadStart(){this.playTone(280,170,.09,"triangle",.035),this.playNoise(1400,"bandpass",.05,.03,1.5,.08)}playReloadDone(){this.playTone(390,580,.07,"triangle",.035),this.playTone(640,780,.06,"sine",.025,.05)}playFootstep(e){this.playTone(e?92:76,36,.055,"sine",e?.026:.017),this.playNoise(380,"lowpass",.04,e?.018:.011)}playJump(){this.playTone(115,210,.09,"sine",.03)}playHeal(){this.playTone(480,660,.12,"sine",.045),this.playTone(660,880,.14,"sine",.04,.08)}playPickup(e){e==="medkit"?this.playHeal():(this.playTone(440,590,.08,"triangle",.04),this.playTone(620,820,.09,"triangle",.035,.06))}playHurt(){this.playTone(105,42,.15,"sawtooth",.05),this.playNoise(420,"lowpass",.1,.04)}playWaveClear(){this.playTone(523.25,530,.12,"triangle",.045,0),this.playTone(659.25,665,.12,"triangle",.045,.11),this.playTone(783.99,795,.22,"sine",.05,.22)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.noiseBuffer=null)}};var Fm=Da.sector07.halfSize,Kd=1.7,sT=1.05,rT=7.4,oT=20.5,km=Da.sector07.coverBlocks,gk=Da.sector07.botSpawns,xk=Da.sector07.respawnSpots,yk=[Da.sector07.playerSpawn];function Gr(t,e,a=.45,n=km,i=Fm){return Math.abs(t)>i||Math.abs(e)>i?!0:n.some(s=>Math.abs(t-s.x)<s.w/2+a&&Math.abs(e-s.z)<s.d/2+a)}var iT=[0,.55,-.55,1.05,-1.05,1.52,-1.52];function lT(t,e,a,n,i=.6,s=1,r=km,o=Fm){let l=a-t,u=n-e,c=Math.hypot(l,u);if(c<1e-4)return[0,0];let p=Math.atan2(l,u),d=Math.min(1.35,c);for(let h=0;h<iT.length;h++){let S=iT[h]*(s>=0?1:-1),g=p+S,f=Math.sin(g),m=Math.cos(g);if(!Gr(t+f*d,e+m*d,i,r,o)&&!Gr(t+f*(d*.5),e+m*(d*.5),i,r,o))return[f,m]}return[l/c,u/c]}function uT(t,e,a,n,i,s,r="#69f7c6",o=0,l=km,u=Fm){let c=t.getContext("2d");if(!c)return;let p=t.width,d=p/2,h=(d-12)/(u+2);c.clearRect(0,0,p,p),c.save(),c.beginPath(),c.arc(d,d,d-3,0,Math.PI*2);let x=c.createRadialGradient(d,d,8,d,d,d-3);x.addColorStop(0,"rgba(10, 26, 28, 0.92)"),x.addColorStop(1,"rgba(5, 13, 16, 0.96)"),c.fillStyle=x,c.fill(),c.lineWidth=1.6,c.strokeStyle="rgba(185, 248, 224, 0.38)",c.stroke(),c.clip(),c.strokeStyle="rgba(185, 248, 224, 0.09)",c.lineWidth=1;for(let _ of[d*.35,d*.68])c.beginPath(),c.arc(d,d,_,0,Math.PI*2),c.stroke();c.beginPath(),c.moveTo(d,6),c.lineTo(d,p-6),c.moveTo(6,d),c.lineTo(p-6,d),c.stroke();let S=o*1.9%(Math.PI*2);c.beginPath(),c.moveTo(d,d),c.arc(d,d,d,S,S+.44),c.closePath(),c.fillStyle="rgba(105, 247, 198, 0.08)",c.fill(),c.save(),c.translate(d,d),c.rotate(n);let g=(_,T)=>[(_-e)*h,(T-a)*h],[f,m]=g(-u,-u),v=u*2*h;c.strokeStyle="rgba(165, 245, 232, 0.28)",c.lineWidth=1.3,c.strokeRect(f,m,v,v),c.fillStyle="rgba(170, 200, 195, 0.4)";for(let _ of l){let[T,A]=g(_.x-_.w/2,_.z-_.d/2);c.fillRect(T,A,_.w*h,_.d*h)}for(let _ of s){let[T,A]=g(_.x,_.z);c.fillStyle=_.kind==="medkit"?"#7effbf":"#7ce2ff",c.fillRect(T-2.5,A-2.5,5,5)}for(let _ of i){let[T,A]=g(_.x,_.z);_.kind==="heavy"&&(c.beginPath(),c.arc(T,A,7,0,Math.PI*2),c.fillStyle="rgba(255, 46, 126, 0.3)",c.fill()),c.beginPath();let y=_.kind==="heavy"?4.5:_.kind==="rusher"?3.2:3.6;c.arc(T,A,y,0,Math.PI*2),c.fillStyle=_.kind==="heavy"?"#ff2e7e":_.kind==="rusher"?"#ffe03d":"#ff6b35",c.fill()}c.restore(),c.beginPath(),c.moveTo(d,d),c.arc(d,d,d*.72,-Math.PI/2-.5,-Math.PI/2+.5),c.closePath(),c.fillStyle="rgba(195, 250, 232, 0.13)",c.fill(),c.beginPath(),c.moveTo(d,d-5.5),c.lineTo(d+4.2,d+4.2),c.lineTo(d,d+2),c.lineTo(d-4.2,d+4.2),c.closePath(),c.fillStyle=r,c.fill(),c.restore()}var zm=class extends vo{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let a=new wr({side:Fa}),n=new wr,i=new Dr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new zt(e,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Xc(e,n,6),o=new _a;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new zt(e,xu(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new zt(e,xu(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let c=new zt(e,xu(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let p=new zt(e,xu(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new zt(e,xu(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new zt(e,xu(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function xu(t){return new $c({color:0,emissive:16777215,emissiveIntensity:t})}var Jd=new z;function gi(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Jd.copy(e),Jd[n]=0,Jd.normalize();let u=.5*r/(r+o),c=1-Jd.angleTo(t)/l;return Math.sign(Jd[a])===1?c*u:o/(r+o)+u+u*(1-c)}var Qd=class t extends An{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,u=new z,c=new z(e,a,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=p.length/6,S=new z,g=.5/r;for(let f=0,m=0;f<p.length;f+=3,m+=2)switch(l.fromArray(p,f),u.copy(l),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),p[f+0]=c.x*Math.sign(l.x)+u.x*s,p[f+1]=c.y*Math.sign(l.y)+u.y*s,p[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/x)){case 0:S.set(1,0,0),h[m+0]=gi(S,u,"z","y",s,n),h[m+1]=1-gi(S,u,"y","z",s,a);break;case 1:S.set(-1,0,0),h[m+0]=1-gi(S,u,"z","y",s,n),h[m+1]=1-gi(S,u,"y","z",s,a);break;case 2:S.set(0,1,0),h[m+0]=1-gi(S,u,"x","z",s,e),h[m+1]=gi(S,u,"z","x",s,n);break;case 3:S.set(0,-1,0),h[m+0]=1-gi(S,u,"x","z",s,e),h[m+1]=1-gi(S,u,"z","x",s,n);break;case 4:S.set(0,0,1),h[m+0]=1-gi(S,u,"x","y",s,e),h[m+1]=1-gi(S,u,"y","x",s,a);break;case 5:S.set(0,0,-1),h[m+0]=gi(S,u,"x","y",s,e),h[m+1]=1-gi(S,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var yu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lP=new Lo(-1,1,1,-1,0,1),cS=class extends Ea{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},uP=new cS,Vr=class{constructor(e){this._mesh=new zt(uP,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lP)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hm=class extends Kn{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Ra?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gs.clone(e.uniforms),this.material=new Ra({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vr(this.material)}render(e,a,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jd=class extends Kn{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Gm=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vm=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let n=e.getSize(new ze);this._width=n.width,this._height=n.height,a=new Oa(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hm(yu),this.copyPass.material.blending=Fs,this.timer=new id}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jd!==void 0&&(r instanceof jd?n=!0:r instanceof Gm&&(n=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $d={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var qm=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gs.clone($d.uniforms),this.material=new iu({name:$d.name,uniforms:this.uniforms,vertexShader:$d.vertexShader,fragmentShader:$d.fragmentShader}),this._fsQuad=new Vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ud?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wm=class extends Kn{constructor(e,a,n=null,i=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,a,n){let i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var cT={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Su=class t extends Kn{constructor(e,a=1,n,i){super(),this.strength=a,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Oa(s,r,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let p=new Oa(s,r,{type:en,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Oa(s,r,{type:en,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let o=cT;this.highPassUniforms=Gs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ra({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ze(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(yu.uniforms),this.blendMaterial=new Ra({uniforms:this.copyUniforms,vertexShader:yu.vertexShader,fragmentShader:yu.fragmentShader,premultipliedAlpha:!0,blending:ld,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new Vr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let n=Math.round(e/2),i=Math.round(a/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ze(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,a,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let a=[],n=e/3;for(let r=0;r<e;r++)a.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let o=a[r],l=r+1<e?a[r+1]:0,u=o+l;i.push((r*o+(r+1)*l)/u),s.push(u)}return new Ra({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ra({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Su.BlurDirectionX=new ze(1,0);Su.BlurDirectionY=new ze(0,1);function ef(t,e,a,n,i){let s=new $i(t);s.colorSpace=wa,s.wrapS=Ai,s.wrapT=Ai,s.repeat.set(a,n),s.anisotropy=i;let r=new $i(e);return r.wrapS=Ai,r.wrapT=Ai,r.repeat.set(a,n),r.anisotropy=i,{map:s,bumpMap:r}}function dT(t=4){let e=document.createElement("canvas"),a=document.createElement("canvas");e.width=a.width=512,e.height=a.height=512;{let u=e.getContext("2d"),c=a.getContext("2d"),p=u.createLinearGradient(0,0,512,512);p.addColorStop(0,"#d2dcda"),p.addColorStop(.5,"#bbc6c4"),p.addColorStop(1,"#ccd6d4"),u.fillStyle=p,u.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);for(let h=0;h<1600;h++){let x=h*73%512,S=h*137%512,g=h%5*.011;u.fillStyle=h%2===0?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,u.fillRect(x,S,14,2)}let d=256;for(let h=0;h<2;h++)for(let x=0;x<2;x++){let S=h*d,g=x*d;u.strokeStyle="rgba(24, 34, 36, 0.65)",u.lineWidth=5,u.strokeRect(S+3,g+3,d-6,d-6),c.strokeStyle="#242424",c.lineWidth=6,c.strokeRect(S+3,g+3,d-6,d-6),u.strokeStyle="rgba(255, 255, 255, 0.22)",u.lineWidth=2,u.strokeRect(S+9,g+9,d-18,d-18),c.strokeStyle="#bdbdbd",c.lineWidth=2,c.strokeRect(S+9,g+9,d-18,d-18),u.fillStyle="rgba(30, 44, 46, 0.18)",c.fillStyle="#5c5c5c";for(let f=38;f<d-38;f+=22)u.fillRect(S+36,g+f,d-72,3),c.fillRect(S+36,g+f,d-72,3);for(let f of[20,d-20])for(let m of[20,d-20])u.beginPath(),u.arc(S+f,g+m,4,0,Math.PI*2),u.fillStyle="rgba(25, 36, 38, 0.55)",u.fill(),c.beginPath(),c.arc(S+f,g+m,4,0,Math.PI*2),c.fillStyle="#d8d8d8",c.fill()}}let n=document.createElement("canvas"),i=document.createElement("canvas");n.width=i.width=512,n.height=i.height=512;{let u=n.getContext("2d"),c=i.getContext("2d");u.fillStyle="#d4d6d8",u.fillRect(0,0,512,512),c.fillStyle="#848484",c.fillRect(0,0,512,512);for(let d=0;d<2400;d++){let h=d*97%512,x=d*193%512,S=2+d%5;u.fillStyle=d%3===0?"rgba(255,255,255,0.06)":"rgba(20,24,28,0.05)",u.fillRect(h,x,S,S),c.fillStyle=d%2===0?"#8f8f8f":"#747474",c.fillRect(h,x,S,S)}let p=128;for(let d=0;d<4;d++){let h=d*p;u.fillStyle="rgba(18, 22, 26, 0.55)",u.fillRect(0,h,512,4),c.fillStyle="#2c2c2c",c.fillRect(0,h,512,5),u.fillStyle="rgba(255, 255, 255, 0.2)",u.fillRect(0,h+4,512,2);let x=d%2*128;for(let S of[x,x+256]){let g=S%512;u.fillStyle="rgba(18, 22, 26, 0.5)",u.fillRect(g,h,4,p),c.fillStyle="#2c2c2c",c.fillRect(g,h,5,p)}}}let s=document.createElement("canvas"),r=document.createElement("canvas");s.width=r.width=512,s.height=r.height=512;{let u=s.getContext("2d"),c=r.getContext("2d");u.fillStyle="#ddd2c2",u.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);for(let p=0;p<512;p+=6){let d=Math.sin(p*.08)*.04+.04;u.fillStyle=`rgba(90, 65, 40, ${d.toFixed(3)})`,u.fillRect(0,p,512,3),c.fillStyle=p%12===0?"#929292":"#6e6e6e",c.fillRect(0,p,512,3)}for(let p=0;p<2600;p++){let d=p*61%512,h=p*151%512;u.fillStyle=p%2===0?"rgba(255,248,230,0.08)":"rgba(65,45,25,0.07)",u.fillRect(d,h,3,3)}u.strokeStyle="rgba(55, 40, 26, 0.35)",u.lineWidth=4,u.strokeRect(2,2,508,508),c.strokeStyle="#404040",c.lineWidth=4,c.strokeRect(2,2,508,508)}let o=document.createElement("canvas"),l=document.createElement("canvas");o.width=l.width=512,o.height=l.height=512;{let u=o.getContext("2d"),c=l.getContext("2d");u.fillStyle="#b8c4e0",u.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512),u.strokeStyle="rgba(255, 255, 255, 0.22)",u.lineWidth=2;for(let p=0;p<=512;p+=64)u.beginPath(),u.moveTo(p,0),u.lineTo(p,512),u.moveTo(0,p),u.lineTo(512,p),u.stroke();u.strokeStyle="rgba(255, 255, 255, 0.55)",u.lineWidth=4,u.strokeRect(2,2,508,508),c.strokeStyle="#b5b5b5",c.lineWidth=4,c.strokeRect(2,2,508,508)}return{metal:ef(e,a,14,14,t),stone:ef(n,i,12,12,t),sand:ef(s,r,10,10,t),grid:ef(o,l,15,15,t)}}function fT(t=4){let a=document.createElement("canvas");a.width=512,a.height=512;let n=a.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;let s=i.getContext("2d");n.fillStyle="#c8d2d0",n.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);for(let r=0;r<512;r+=128)n.fillStyle="rgba(18, 28, 30, 0.55)",n.fillRect(0,r,512,6),n.fillStyle="rgba(255, 255, 255, 0.2)",n.fillRect(0,r+6,512,3),s.fillStyle="#252525",s.fillRect(0,r,512,6),s.fillStyle="#bcbcbc",s.fillRect(0,r+6,512,3);for(let r=0;r<512;r+=256)n.fillStyle="rgba(18, 28, 30, 0.45)",n.fillRect(r,0,5,512),s.fillStyle="#303030",s.fillRect(r,0,5,512);n.save(),n.beginPath(),n.rect(0,458,512,32),n.clip(),n.fillStyle="rgba(26, 32, 34, 0.45)",n.fillRect(0,458,512,32),n.fillStyle="rgba(240, 200, 115, 0.44)";for(let r=-512;r<512*2;r+=36)n.beginPath(),n.moveTo(r,458),n.lineTo(r+18,458),n.lineTo(r-6,490),n.lineTo(r-24,490),n.closePath(),n.fill();return n.restore(),ef(a,i,8,2,t)}function hT(t=4){let e=o=>{let u=document.createElement("canvas");u.width=256,u.height=256;let c=u.getContext("2d");o(c,256);let p=new $i(u);return p.colorSpace=wa,p.wrapS=Ai,p.wrapT=Ai,p.anisotropy=t,p},a=e((o,l)=>{o.fillStyle="#cad4d2",o.fillRect(0,0,l,l),o.fillStyle="rgba(18, 28, 30, 0.15)";for(let u=0;u<l;u+=8)for(let c=u%16===0?0:4;c<l;c+=8)o.fillRect(c,u,4,4);o.strokeStyle="rgba(15, 22, 24, 0.65)",o.lineWidth=8,o.strokeRect(4,4,l-8,l-8),o.strokeStyle="rgba(255, 255, 255, 0.24)",o.lineWidth=2,o.strokeRect(12,12,l-24,l-24)}),n=e((o,l)=>{o.fillStyle="#cdd6de",o.fillRect(0,0,l,l);for(let u=0;u<l;u+=16)o.fillStyle="rgba(15, 24, 34, 0.26)",o.fillRect(u,14,7,l-28),o.fillStyle="rgba(255, 255, 255, 0.22)",o.fillRect(u+7,14,4,l-28);o.strokeStyle="rgba(16, 24, 32, 0.72)",o.lineWidth=10,o.strokeRect(5,5,l-10,l-10)}),i=e((o,l)=>{let u=o.createLinearGradient(0,0,l,l);u.addColorStop(0,"#e4f7ff"),u.addColorStop(.5,"#b8dce8"),u.addColorStop(1,"#d5f2ff"),o.fillStyle=u,o.fillRect(0,0,l,l),o.strokeStyle="rgba(255, 255, 255, 0.45)",o.lineWidth=3,o.beginPath(),o.moveTo(0,60),o.lineTo(120,0),o.lineTo(l,140),o.lineTo(140,l),o.closePath(),o.stroke(),o.strokeStyle="rgba(20, 48, 64, 0.4)",o.lineWidth=6,o.strokeRect(3,3,l-6,l-6)}),s=e((o,l)=>{o.fillStyle="#d8d5d0",o.fillRect(0,0,l,l);for(let u=24;u<l-20;u+=24)o.fillStyle="rgba(25, 20, 18, 0.2)",o.fillRect(u,24,6,l-48),o.fillStyle="rgba(255, 255, 255, 0.2)",o.fillRect(u+6,24,3,l-48);o.strokeStyle="rgba(24, 20, 18, 0.62)",o.lineWidth=8,o.strokeRect(4,4,l-8,l-8),o.strokeStyle="rgba(255, 232, 175, 0.35)",o.lineWidth=3,o.strokeRect(14,14,l-28,l-28)}),r=e((o,l)=>{o.fillStyle="#c5d2eb",o.fillRect(0,0,l,l),o.strokeStyle="rgba(255, 255, 255, 0.32)",o.lineWidth=2;for(let u=32;u<l;u+=32)o.beginPath(),o.moveTo(u,12),o.lineTo(u,l-12),o.moveTo(12,u),o.lineTo(l-12,u),o.stroke();o.strokeStyle="rgba(18, 28, 52, 0.7)",o.lineWidth=8,o.strokeRect(4,4,l-8,l-8)});return{bunker:a,crate:n,crystal:i,marble:s,holo:r}}function pT(t,e,a){return new Ra({side:Fa,depthWrite:!1,uniforms:{uTop:{value:new Xe(t)},uHorizon:{value:new Xe(e)},uAccent:{value:new Xe(a)},uSunDir:{value:new z(-.4,.65,.35).normalize()},uSunColor:{value:new Xe("#fff5e0")},uStarIntensity:{value:.85},uAuroraIntensity:{value:.35},uTime:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vWorldPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uAccent;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uStarIntensity;
      uniform float uAuroraIntensity;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.22 + 0.12, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.66));

        // Atmospheric horizon rim glow
        float rim = exp(-abs(dir.y) * 8.5);
        col += uAccent * rim * 0.16;

        // Solar / Lunar Celestial Disc + Mie Scattering Corona
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 16.0) * 0.26;
        col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 0.95;

        // Shimmering Aurora / Nebula Energy Ribbon
        if (uAuroraIntensity > 0.02 && dir.y > 0.08) {
          float wave = sin(dir.x * 6.5 + uTime * 0.35 + sin(dir.z * 5.0 - uTime * 0.22) * 1.8);
          float band = smoothstep(0.35, 0.98, wave) * smoothstep(0.08, 0.42, dir.y) * smoothstep(0.88, 0.35, dir.y);
          col += uAccent * band * uAuroraIntensity * 0.24;
        }

        // Crisp upper-sky starlight field
        if (uStarIntensity > 0.05 && dir.y > 0.12) {
          vec2 uv = floor(dir.xz / (dir.y + 0.35) * 205.0);
          float s = hash(uv);
          if (s > 0.9962) {
            float twinkle = 0.72 + 0.28 * sin(uTime * 2.4 + s * 400.0);
            col += vec3(0.88) * uStarIntensity * twinkle * smoothstep(0.12, 0.52, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function cP(t,e,a,n){let i=t.getContext("2d");if(!i)return;let s=t.width,r=t.height;i.clearRect(0,0,s,r),i.fillStyle="rgba(7, 14, 18, 0.88)",i.strokeStyle=n,i.lineWidth=2.6,i.fillRect(6,8,s-12,r-16),i.strokeRect(6,8,s-12,r-16),i.font="bold 18px Barlow, Arial, sans-serif",i.fillStyle="#f4fbf8",i.textAlign="left",i.fillText(e,16,28),i.textAlign="right",i.fillStyle=n,i.fillText(`${Math.max(1,Math.round(a*100))}%`,s-16,28);let o=16,l=36,u=s-32,c=10;i.fillStyle="rgba(255,255,255,0.16)",i.fillRect(o,l,u,c),i.fillStyle=a>.45?n:"#ff4f4f",i.fillRect(o,l,Math.max(3,Math.round(u*Math.max(0,Math.min(1,a)))),c)}function mT(t){let e=new Im({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),e.setSize(t.clientWidth,t.clientHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Fp,e.outputColorSpace=wa,e.toneMapping=Ao,e.toneMappingExposure=1.18,t.appendChild(e.domElement);let a=new vo,n=Da.sector07,i=!0,s=new zc(n.fogColor,n.fogDensity);a.fog=s;let r=new hu(e),o=new zm,l=r.fromScene(o,.04);a.environment=l.texture,a.environmentIntensity=.78,o.dispose(),r.dispose();let u=new on(76,t.clientWidth/t.clientHeight,.06,180);u.position.set(0,1.7,22.5),u.rotation.order="YXZ",a.add(u);let c=new Vm(e),p=new Wm(a,u),d=new Su(new ze(t.clientWidth,t.clientHeight),.34,.32,.86),h=new qm;c.addPass(p),c.addPass(d),c.addPass(h),c.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),c.setSize(t.clientWidth,t.clientHeight);let x="ultra",S=new nu(138,36,24),g=pT(n.skyTop,n.skyHorizon,n.accentColor),f=new zt(S,g);a.add(f);let m=new td(n.hemiSky,n.hemiGround,1.95);a.add(m);let v=new ru(n.sunColor,n.sunIntensity);v.position.set(...n.sunPos),v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.camera.left=-38,v.shadow.camera.right=38,v.shadow.camera.top=38,v.shadow.camera.bottom=-38,v.shadow.camera.near=4,v.shadow.camera.far=110,v.shadow.normalBias=.035,a.add(v);let _=new ru("#d8f3ff",1.15);_.position.set(18,16,-24),a.add(_);let T=new Dr(n.accentColor,2.3,26);T.position.set(0,2.4,0),a.add(T);let A=[g],y=[S],L=[l.texture],N=Math.min(8,e.capabilities.getMaxAnisotropy()),I=dT(N),k=fT(N),V=hT(N);for(let E of Object.values(I))L.push(E.map,E.bumpMap);L.push(k.map,k.bumpMap,...Object.values(V));let Y=(E,X={})=>{let te=new wr({color:E,roughness:.7,...X});return A.push(te),te},P=Y(n.floorBase,{map:I.metal.map,bumpMap:I.metal.bumpMap,bumpScale:.035,metalness:.34,roughness:.56}),j=Y(n.wallBase,{map:k.map,bumpMap:k.bumpMap,bumpScale:.04,metalness:.3,roughness:.64}),ee=Y(n.coverBase,{map:V.bunker,metalness:.38,roughness:.5}),G=Y("#182226",{metalness:.64,roughness:.36}),he=Y("#9cb2ac",{metalness:.7,roughness:.3}),K=Y(n.accentColor,{emissive:n.accentColor,emissiveIntensity:2.3,roughness:.2}),ne=Y(n.secondaryAccent,{emissive:n.secondaryAccent,emissiveIntensity:1.75,roughness:.24}),fe=Y("#bff2ff",{metalness:.18,roughness:.14,transparent:!0,opacity:.84}),Ie=Y("#151f22",{metalness:.78,roughness:.28}),Ye=Y("#607570",{metalness:.76,roughness:.25}),ae=Y("#bfd1cd",{metalness:.92,roughness:.15}),Ae=Y("#1d2a2e",{metalness:.24,roughness:.68}),Oe=Y("#394d52",{metalness:.58,roughness:.34}),We=Y("#f7cb6b",{metalness:.88,roughness:.2,emissive:"#593b08",emissiveIntensity:.25}),Le=Y("#7effbf",{emissive:"#1ee682",emissiveIntensity:2.2}),nt=Y("#7ce2ff",{emissive:"#22a8ff",emissiveIntensity:2.2}),Zt=[],Pe=new Ia;a.add(Pe);let _t=[],Mt=null,lt=null,bt=null,Bt=new hi({color:n.accentColor,side:wn,transparent:!0,opacity:.78});A.push(Bt);function oa(E,X,te,D,Se,ve){y.push(E);let Ke=new zt(E,X);return Ke.position.set(te,D,Se),Ke.castShadow=!0,Ke.receiveShadow=!0,ve.add(Ke),Ke}function it(E,X,te,D,Se,ve,Ke,H){return oa(new An(E,X,te),D,Se,ve,Ke,H)}function ot(E,X,te,D,Se,ve,Ke,H,Ee){return oa(new Qd(E,X,te,3,D),Se,ve,Ke,H,Ee)}function mt(E,X,te,D,Se,ve,Ke,H,Ee){return oa(new bo(E,X,te,D),Se,ve,Ke,H,Ee)}function la(E,X,te,D,Se,ve=Pe,Ke=!1){_t.push(E);let H=new zt(E,X);return H.position.set(te,D,Se),H.castShadow=!0,H.receiveShadow=!0,ve.add(H),Ke&&Zt.push(H),H}function je(E,X,te,D,Se,ve,Ke,H=Pe,Ee=!1){return la(new An(E,X,te),D,Se,ve,Ke,H,Ee)}function ma(E,X,te,D,Se,ve,Ke,H,Ee=Pe,ut=!1){return la(new Qd(E,X,te,3,D),Se,ve,Ke,H,Ee,ut)}function O(E,X,te,D,Se,ve,Ke,H,Ee=Pe,ut=!1){return la(new bo(E,X,te,D),Se,ve,Ke,H,Ee,ut)}let Ha=160,Nt=new Float32Array(Ha*3);for(let E=0;E<Ha;E++)Nt[E*3]=(Math.random()-.5)*58,Nt[E*3+1]=.4+Math.random()*8.5,Nt[E*3+2]=(Math.random()-.5)*58;let St=new Ea;St.setAttribute("position",new Tn(Nt,3));let Me=new au({color:n.particleColor,size:.1,transparent:!0,opacity:.58,depthWrite:!1});y.push(St),A.push(Me);let jt=new Zc(St,Me);a.add(jt);function qe(){for(Zt.length=0;Pe.children.length>0;)Pe.remove(Pe.children[0]);for(let E of _t)E.dispose();_t=[],Mt=null,lt=null,bt=null}function ce(E){g.uniforms.uTop.value.set(E.skyTop),g.uniforms.uHorizon.value.set(E.skyHorizon),g.uniforms.uAccent.value.set(E.accentColor),g.uniforms.uSunDir.value.set(E.sunPos[0],E.sunPos[1],E.sunPos[2]).normalize(),g.uniforms.uSunColor.value.set(E.sunColor),g.uniforms.uStarIntensity.value=E.starIntensity,g.uniforms.uAuroraIntensity.value=E.auroraIntensity,s.color.set(E.fogColor),s.density=E.fogDensity,m.color.set(E.hemiSky),m.groundColor.set(E.hemiGround),v.color.set(E.sunColor),v.intensity=E.sunIntensity,v.position.set(E.sunPos[0],E.sunPos[1],E.sunPos[2]);let X=E.halfSize+9;v.shadow.camera.left=-X,v.shadow.camera.right=X,v.shadow.camera.top=X,v.shadow.camera.bottom=-X,v.shadow.camera.updateProjectionMatrix(),_.position.set(-E.sunPos[0]*.75,16,-E.sunPos[2]*.75),T.color.set(E.accentColor);let te=I[E.floorPattern];P.map=te.map,P.bumpMap=te.bumpMap,P.color.set(E.floorBase),P.metalness=E.floorPattern==="metal"?.38:E.floorPattern==="grid"?.44:.16,P.roughness=E.floorPattern==="sand"?.78:E.floorPattern==="stone"?.62:.52,P.needsUpdate=!0,j.color.set(E.wallBase),ee.map=V[E.coverStyle],ee.color.set(E.coverBase),ee.metalness=E.coverStyle==="crystal"?.25:E.coverStyle==="marble"?.2:.42,ee.roughness=E.coverStyle==="crystal"?.28:.5,ee.needsUpdate=!0,K.color.set(E.accentColor),K.emissive.set(E.accentColor),ne.color.set(E.secondaryAccent),ne.emissive.set(E.secondaryAccent),Bt.color.set(E.accentColor),Me.color.set(E.particleColor)}function C(E){let X=Da[E]??Da.sector07;n=X,qe(),ce(X);let te=X.halfSize+1,D=te*2+2;je(D,.44,D,P,0,-.22,0,Pe,!0);for(let H of[-X.halfSize*.44,0,X.halfSize*.44])je(.06,.015,D-4,K,H,-.01,0),je(D-4,.015,.06,K,0,-.009,H);let Se=X.id==="zenith_temple"?6.8:9.4;for(let H of[-te,te]){je(1.1,Se,D,j,H,Se/2,0,Pe,!0),je(.14,.14,D-3,K,H*.978,3.2,0),je(.1,.08,D-3,ne,H*.978,Se-1.6,0);for(let Ee=-X.halfSize+3;Ee<=X.halfSize-3;Ee+=9)if(X.id==="zenith_temple")O(.58,.66,Se+2.2,16,he,H*.96,(Se+2.2)/2,Ee,Pe,!0),je(1.5,.4,1.5,K,H*.96,Se+2.3,Ee);else{ma(1.7,Se+1.1,1.5,.12,G,H*.97,(Se+1.1)/2,Ee,Pe,!0);let ut=H>0?-1:1,Gt=je(2.4,.28,.42,G,H+ut*1.3,Se,Ee);Gt.rotation.z=ut*-.18,je(.58,.12,.34,K,H+ut*2.2,Se-.28,Ee)}}for(let H of[-te,te]){je(D,Se,1.1,j,0,Se/2,H,Pe,!0),je(D-3,.14,.14,K,0,3.2,H*.978),je(D-3,.08,.1,ne,0,Se-1.6,H*.978);for(let Ee=-X.halfSize+3;Ee<=X.halfSize-3;Ee+=9)ma(1.5,Se+1.1,1.7,.12,G,Ee,(Se+1.1)/2,H*.97,Pe,!0)}if(X.id==="orbital_station"){let H=new nu(18,28,20);la(H,ne,-54,42,-68);let Ee=new Ar(23,31,48);la(Ee,Bt,-54,42,-68).rotation.set(1.15,.35,-.4);for(let Gt of[-14,0,14])je(D+2,.55,.8,he,0,13.5,Gt),je(D,.12,.24,K,0,13.18,Gt)}else if(X.id==="cargo_dock"){for(let H of[-11,11])je(D+8,1.1,1.4,ne,0,14.5,H),je(D+8,.45,2,G,0,13.8,H);for(let H=0;H<18;H++){let Ee=H/18*Math.PI*2,ut=X.halfSize+14;je(7,8+H%3*3.5,4,H%2?ee:G,Math.sin(Ee)*ut,4,Math.cos(Ee)*ut)}}else if(X.id==="cryo_glacier")for(let H=0;H<20;H++){let Ee=H/20*Math.PI*2,ut=X.halfSize+15+H%3*5,Gt=16+H%5*6;O(.4,5.5+H%3,Gt,6,H%3===0?fe:j,Math.sin(Ee)*ut,Gt/2-1,Math.cos(Ee)*ut)}else if(X.id==="emerald_jungle"){for(let H of[-12,0,12])je(D,.4,.6,G,0,14.2,H),je(D-2,.1,.22,K,0,13.95,H);for(let H=0;H<16;H++){let Ee=H/16*Math.PI*2,ut=X.halfSize+13,Gt=12+H%4*4;O(1.2,2.4,Gt,8,j,Math.sin(Ee)*ut,Gt/2,Math.cos(Ee)*ut),je(.35,Gt*.65,.35,K,Math.sin(Ee)*(ut-1.5),Gt*.55,Math.cos(Ee)*(ut-1.5))}}else for(let H=0;H<22;H++){let Ee=H/22*Math.PI*2,ut=X.halfSize+14+H%4*5.5,Gt=X.id==="desert_outpost"?9+H%3*3.5:X.id==="neon_shibuya"?18+H%5*7:14+H%5*5.5,xt=Math.sin(Ee)*ut,pe=Math.cos(Ee)*ut;je(5.6+H%3,Gt,5.6,H%2?G:j,xt,Gt/2-1,pe),je(X.id==="neon_shibuya"?1.1:.28,Gt*.58,X.id==="neon_shibuya"?1.1:.28,H%2===0?ne:K,xt*.92,Gt*.6,pe*.92)}for(let H of X.coverBlocks)if(X.coverStyle==="crystal")ma(H.w,H.h,H.d,.16,ee,H.x,H.h/2,H.z,Pe,!0),je(H.w*.7,.14,H.d*.7,K,H.x,H.h+.05,H.z),je(H.w+.16,.14,H.d+.16,G,H.x,.07,H.z);else if(X.coverStyle==="crate"){je(H.w,H.h,H.d,ee,H.x,H.h/2,H.z,Pe,!0),je(H.w+.12,.14,H.d+.12,G,H.x,H.h-.06,H.z),je(H.w+.12,.14,H.d+.12,G,H.x,.07,H.z);for(let Ee of[-1,1])je(H.w*.46,.12,.05,ne,H.x,H.h*.55,H.z+Ee*(H.d/2+.03))}else{ma(H.w,H.h,H.d,.1,ee,H.x,H.h/2,H.z,Pe,!0),ma(H.w+.18,.16,H.d+.18,.05,he,H.x,H.h+.04,H.z),je(H.w+.14,.14,H.d+.14,G,H.x,.07,H.z);for(let Ee of[-1,1]){je(H.w*.58,.09,.05,X.coverStyle==="holo"?K:ne,H.x,H.h*.68,H.z+Ee*(H.d/2+.03));for(let ut of[-1,1])je(.14,H.h*.84,.1,he,H.x+ut*(H.w/2-.24),H.h/2,H.z+Ee*(H.d/2+.03))}}let ve=new Ar(4.55,4.76,64);_t.push(ve),Mt=new zt(ve,Bt),Mt.rotation.x=-Math.PI/2,Mt.position.y=.012,Pe.add(Mt);let Ke=new Ar(2.85,3.05,48);_t.push(Ke),lt=new zt(Ke,Bt),lt.rotation.x=-Math.PI/2,lt.position.y=.016,Pe.add(lt),O(1.2,1.4,.08,32,G,0,.02,0),O(.72,.72,.09,24,K,0,.026,0);for(let H=0;H<8;H++){let Ee=H*Math.PI/4,ut=je(.14,.02,.92,ne,Math.sin(Ee)*4,.012,Math.cos(Ee)*4);ut.rotation.y=Ee}if(bt=new Ia,bt.position.set(0,6.4,0),Pe.add(bt),X.landmark==="quantum_cube"||X.landmark==="neon_spire"){ma(1.5,1.5,1.5,.12,K,0,0,0,bt).rotation.set(.6,.6,0);let Ee=O(2.4,2.4,.08,32,ne,0,0,0,bt);Ee.rotation.z=.4}else if(X.landmark==="ice_obelisk"||X.landmark==="bio_tree")O(.08,.85,2.4,6,K,0,.6,0,bt),O(.85,.08,1.4,6,ne,0,-1.2,0,bt);else if(X.landmark==="warp_core"||X.landmark==="zen_pagoda"){let H=new Co(1.65,.09,12,42);la(H,K,0,0,0,bt);let Ee=new Co(1.15,.07,12,36),ut=la(Ee,ne,0,0,0,bt);ut.rotation.x=Math.PI/2}else{let H=new Co(1.45,.07,10,36),Ee=la(H,K,0,0,0,bt);Ee.rotation.x=Math.PI/2}return X}C("sector07");let M=new Ia;M.position.set(.36,-.38,-.76),M.rotation.set(-.02,-.05,-.02),u.add(M);let F=new Ia;ot(.13,.13,.56,.035,Ae,.06,-.25,.42,F).rotation.set(.26,-.08,0),ot(.14,.14,.16,.03,Oe,.02,-.18,.14,F),ot(.12,.12,.58,.035,Ae,-.18,-.21,-.12,F).rotation.set(.18,.34,.12),ot(.135,.13,.16,.03,Oe,-.05,-.13,-.36,F),M.add(F);let ue=Y("#69f7c6",{emissive:"#69f7c6",emissiveIntensity:2.6,roughness:.2}),me=[],Z=[],R=new hi({color:"#ffea75"});A.push(R);function ge(E,X){it(.165,.018,.14,Ie,0,.154,X,E),it(.011,.168,.11,Ie,-.088,.242,X,E),it(.011,.168,.11,Ie,.088,.242,X,E),it(.186,.011,.11,Ie,0,.328,X,E),it(.12,.006,.04,K,0,.335,X,E);let te=it(.009,.009,.006,R,0,.242,X,E);te.castShadow=!1,Z.push(te)}let w=new Ia;ot(.18,.18,.78,.032,Ie,0,-.01,0,w),ot(.15,.065,.58,.018,Ye,0,.11,-.06,w);let ie=mt(.03,.034,.56,14,ae,0,.02,-.62,w);ie.rotation.x=Math.PI/2,ot(.135,.13,.34,.022,Ie,0,.01,-.5,w);let $=mt(.044,.04,.12,12,Ye,0,.02,-.9,w);$.rotation.x=Math.PI/2;let ye=ot(.088,.3,.14,.02,Ye,0,-.22,-.08,w);ye.rotation.x=.24,ot(.092,.25,.12,.02,Ie,0,-.2,.2,w).rotation.x=-.28,ge(w,.04),me.push(it(.02,.036,.24,ue,-.096,.04,.04,w)),M.add(w);let oe=new Ia;oe.visible=!1,ot(.22,.2,.72,.036,Ie,0,-.02,.04,oe),ot(.18,.075,.62,.022,Ye,0,.095,-.32,oe);for(let E of[-.046,.046]){let X=mt(.036,.038,.74,14,ae,E,.035,-.48,oe);X.rotation.x=Math.PI/2}let se=mt(.034,.034,.64,12,Ie,0,-.04,-.42,oe);se.rotation.x=Math.PI/2,ot(.21,.12,.3,.028,he,0,-.05,-.38,oe);for(let E=0;E<4;E++){let X=mt(.015,.015,.07,8,ne,-.12,.01,-.06+E*.06,oe);X.rotation.z=.15}ge(oe,.02),me.push(it(.02,.038,.22,ue,-.115,.06,.06,oe)),M.add(oe);let we=new Ia;we.visible=!1,ot(.175,.18,.86,.03,Ie,0,-.02,.02,we);let st=mt(.028,.034,.9,14,ae,0,.02,-.68,we);st.rotation.x=Math.PI/2,ot(.135,.12,.56,.02,Ye,0,.02,-.52,we),it(.145,.032,.48,K,0,.02,-.52,we);let xe=mt(.048,.044,.42,16,Ie,0,.2,-.02,we);xe.rotation.x=Math.PI/2;let Ge=mt(.054,.054,.06,16,Ye,0,.2,-.24,we);Ge.rotation.x=Math.PI/2,me.push(it(.02,.036,.24,ue,-.092,.04,.05,we)),M.add(we);let Ze=new Dr("#ffd584",0,11);Ze.position.set(0,.02,-1.04),M.add(Ze);let _e=new hi({color:"#ffe89e",transparent:!0,opacity:0,side:wn,depthWrite:!1});A.push(_e);let ht=new Ia;ht.position.set(0,.01,-1);let Je=it(.28,.055,.01,_e,0,0,0,ht),Rn=it(.055,.28,.01,_e,0,0,0,ht),Dn=it(.05,.05,.24,_e,0,0,-.08,ht);Je.castShadow=!1,Rn.castShadow=!1,Dn.castShadow=!1,M.add(ht);let Jn=0;function qr(E,X=!1){_e.color.set(E),_e.opacity=X?.26:.88,Ze.color.set(E),Ze.intensity=X?4.5:8.5,ht.rotation.z=Math.random()*Math.PI;let te=X?.34:.82+Math.random()*.4;ht.scale.setScalar(te),Jn=X?.035:.052}function is(E){w.visible=E==="rifle",oe.visible=E==="shotgun",we.visible=E==="dmr"}function Wr(E,X,te){for(let D of Z)D.visible=!E;te&&(M.visible=!(E&&X==="dmr"))}function tn(E,X){let te=Math.max(.04,Math.min(1,E/Math.max(1,X))),D=te>.4?"#69f7c6":te>.2?"#ffbe55":"#ff5353";ue.color.set(D),ue.emissive.set(D);for(let Se of me)Se.scale.z=te}let Di=[],Ws=[];function $t(E,X,te){return E.userData.botIndex=X,E.userData.hitbox=te,Ws.push(E),E}function Qn(E,X,te,D="striker"){let Se=qs[D],ve=new Ia;ve.position.set(E,0,X),a.add(ve);let Ke=Y(Se.armorColor,{metalness:.42,roughness:.34}),H=Y(Se.secondaryColor,{metalness:.52,roughness:.4}),Ee=Y(Se.glowColor,{emissive:Se.glowColor,emissiveIntensity:2.8,roughness:.18}),ut=$t(ot(.78,.84,.44,.08,Ke,0,1.38,0,ve),te,"body"),Gt=$t(ot(.58,.22,.36,.05,H,0,.88,0,ve),te,"body"),xt=$t(ot(.62,.46,.12,.04,H,0,1.48,.2,ve),te,"body"),pe=$t(mt(.12,.12,.07,16,Ee,0,1.48,.25,ve),te,"body");pe.rotation.x=Math.PI/2,$t(mt(.12,.15,.18,12,H,0,1.86,0,ve),te,"head");let ke=$t(ot(.52,.46,.44,.09,Ke,0,2.1,0,ve),te,"head"),$e=$t(ot(.46,.15,.1,.03,Ee,0,2.11,.21,ve),te,"head"),Dt=$t(it(.32,.05,.28,Ee,0,2.34,0,ve),te,"head"),Pt=$t(ot(.7,.14,.3,.03,Ee,0,2.42,-.02,ve),te,"head"),an=ot(.28,.34,.38,.04,Ke,-.52,1.92,-.08,ve),Pi=ot(.28,.34,.38,.04,Ke,.52,1.92,-.08,ve),Xs=[Pt,an,Pi],Si=it(.06,.46,.38,Ee,-.34,1.66,-.28,ve);Si.rotation.x=-.38;let un=it(.06,.46,.38,Ee,.34,1.66,-.28,ve);un.rotation.x=-.38;let rs=[Si,un],Yr=[],Za=[ut,ke,an,Pi],yn=[Gt,xt],Ni=[pe,$e,Dt,Pt,Si,un];for(let cn of[-1,1]){let Oi=$t(ot(.3,.28,.34,.06,Ke,cn*.56,1.68,0,ve),te,"limb"),Uo=it(.06,.2,.26,Ee,cn*.71,1.68,0,ve);Za.push(Oi),Ni.push(Uo);let De=new Ia;De.position.set(cn*.56,1.56,0),ve.add(De);let Et=$t(ot(.2,.68,.22,.05,H,0,-.32,0,De),te,"limb");if(yn.push(Et),cn===1){ot(.14,.15,.44,.03,Ie,0,-.58,.18,De);let Zr=it(.075,.075,.06,Ee,0,-.58,.41,De);Ni.push(Zr)}Yr.push(De);let ta=new Ia;ta.position.set(cn*.23,.84,0),ve.add(ta);let Pa=$t(ot(.24,.72,.28,.05,H,0,-.36,0,ta),te,"limb"),vt=$t(ot(.26,.2,.12,.04,Ke,0,-.36,.14,ta),te,"limb"),Na=it(.14,.18,.04,Ee,0,-.56,.15,ta),Un=$t(ot(.28,.18,.4,.04,Ke,0,-.74,.05,ta),te,"limb");yn.push(Pa),Za.push(vt,Un),Ni.push(Na),Yr.push(ta)}let Ui=document.createElement("canvas");Ui.width=240,Ui.height=58;let Nn=new $i(Ui);Nn.colorSpace=wa,L.push(Nn);let Kt=new _o({map:Nn,transparent:!0,depthTest:!1});A.push(Kt);let Bi=new eu(Kt);Bi.position.set(0,2.74,0),Bi.scale.set(1.6,.4,1),Bi.visible=!1,ve.add(Bi);let os={index:te,kind:D,group:ve,body:ut,armorMeshes:Za,secondaryMeshes:yn,glowMeshes:Ni,heavyAttachments:Xs,rusherFins:rs,limbs:Yr,hpSprite:Bi,hpCanvas:Ui,lastHpRatio:-1,health:Se.maxHealth,maxHealth:Se.maxHealth,speed:Se.speed,phase:Math.random()*7,cooldown:1+Math.random()*2.4,dead:!1,hitFlash:0,deathAt:0};return Ya(os,D),Di.push(os),os}function ss(E,X=!1){if(E.dead||E.health<=0||!X&&E.health>=E.maxHealth){E.hpSprite.visible=!1,E.health>=E.maxHealth&&(E.lastHpRatio=-1);return}E.hpSprite.visible=!0;let te=Math.max(0,E.health/E.maxHealth);if(Math.abs(te-E.lastHpRatio)>.006){E.lastHpRatio=te;let D=qs[E.kind];cP(E.hpCanvas,D.label,te,D.glowColor);let Se=E.hpSprite.material.map;Se&&(Se.needsUpdate=!0)}}function Xr(E){let X=qs[E.kind];for(let te of E.armorMeshes){let D=te.material;D.color.set(X.armorColor),E!==void 0&&te!==E.body&&(D.emissive.set(i?X.glowColor:"#000000"),D.emissiveIntensity=i?.16:0)}for(let te of E.glowMeshes){let D=te.material;D.color.set(X.glowColor),D.emissive.set(X.glowColor),D.emissiveIntensity=i?2.9:1.7}}function Ya(E,X){let te=qs[X];E.kind=X,E.maxHealth=te.maxHealth,E.speed=te.speed*(.93+E.index%3*.07),E.group.scale.setScalar(te.scale);for(let D of E.heavyAttachments)D.visible=X==="heavy";for(let D of E.rusherFins)D.visible=X==="rusher";for(let D of E.secondaryMeshes)D.material.color.set(te.secondaryColor);Xr(E),E.hpSprite.visible=!1,E.lastHpRatio=-1}function Ma(E){i=E;for(let X of Di)Xr(X)}for(let E=0;E<8;E++){let X=Qn(0,-20,E,"striker");E>=6&&(X.dead=!0,X.group.visible=!1)}let jn=[],fa=[],xi=[],Pn=[],Ht=[],yi=new An(.075,.075,.075),b=new bo(.013,.013,.055,8),U=new Ar(.25,.44,32);y.push(yi,b,U);function Q(E,X,te,D=.13){let Se=new Ea().setFromPoints([E,X]),ve=new tu({color:te,transparent:!0,opacity:.92,depthWrite:!1}),Ke=new Yc(Se,ve);a.add(Ke),jn.push({line:Ke,life:D,maxLife:D})}function q(E,X,te=7){let D=x==="low"?Math.ceil(te*.4):te;if(!(fa.length>130))for(let Se=0;Se<D;Se++){let ve=new hi({color:X,transparent:!0,opacity:1}),Ke=new zt(yi,ve);Ke.position.copy(E),a.add(Ke),fa.push({mesh:Ke,vx:(Math.random()-.5)*6.2,vy:1.4+Math.random()*4.8,vz:(Math.random()-.5)*6.2,life:.25+Math.random()*.16})}}function W(){if(x==="low"||xi.length>24)return;let E=M.localToWorld(new z(.12,.04,-.05)),X=new z(1,.42,-.15).applyQuaternion(u.quaternion).normalize(),te=new zt(b,We);te.position.copy(E),te.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),a.add(te);let D=2.2+Math.random()*1.1;xi.push({mesh:te,vx:X.x*D,vy:X.y*D+1.1,vz:X.z*D,rx:10+Math.random()*12,rz:8+Math.random()*12,life:1.15})}function be(E,X,te){q(new z(E,1.35,X),te,16);let D=new hi({color:te,side:wn,transparent:!0,opacity:.92,depthWrite:!1}),Se=new zt(U,D);Se.rotation.x=-Math.PI/2,Se.position.set(E,.04,X),a.add(Se),Pn.push({mesh:Se,life:.44,maxLife:.44,maxScale:5})}function Ne(E,X,te){if(Ht.length>18)return;let D=document.createElement("canvas");D.width=180,D.height=64;let Se=D.getContext("2d");Se.font=te?'900 38px "Barlow Condensed", Arial':'800 30px "Barlow Condensed", Arial',Se.textAlign="center",Se.strokeStyle="rgba(0, 0, 0, 0.88)",Se.lineWidth=5;let ve=te?`\u26A1 ${X}`:`${X}`;Se.strokeText(ve,90,44),Se.fillStyle=te?"#ffe46b":"#ffffff",Se.fillText(ve,90,44);let Ke=new $i(D);Ke.colorSpace=wa;let H=new _o({map:Ke,transparent:!0,depthTest:!1}),Ee=new eu(H);Ee.position.copy(E).add(new z((Math.random()-.5)*.25,.24,0));let ut=te?1.05:.78;Ee.scale.set(ut*1.6,ut*.58,1),a.add(Ee),Ht.push({sprite:Ee,texture:Ke,vy:1.55,life:.62,maxLife:.62})}function Ce(E,X){g.uniforms.uTime.value=X,Jn>0&&(Jn-=E,Jn<=0&&(_e.opacity=0)),Ze.intensity=Math.max(0,Ze.intensity-E*75),Mt&&(Mt.rotation.z=X*.14),lt&&(lt.rotation.z=-X*.24),bt&&(bt.rotation.y=X*.45,bt.position.y=6.4+Math.sin(X*1.6)*.28),jt.rotation.y=X*.02;for(let te=jn.length-1;te>=0;te--){let D=jn[te];D.life-=E,D.line.material.opacity=Math.max(0,D.life/D.maxLife),D.life<=0&&(a.remove(D.line),D.line.geometry.dispose(),D.line.material.dispose(),jn.splice(te,1))}for(let te=fa.length-1;te>=0;te--){let D=fa[te];D.life-=E,D.vy-=15*E,D.mesh.position.x+=D.vx*E,D.mesh.position.y+=D.vy*E,D.mesh.position.z+=D.vz*E,D.mesh.position.y<.03&&(D.mesh.position.y=.03,D.vy*=-.35),D.mesh.material.opacity=Math.max(0,D.life*3.2),D.life<=0&&(a.remove(D.mesh),D.mesh.material.dispose(),fa.splice(te,1))}for(let te=xi.length-1;te>=0;te--){let D=xi[te];D.life-=E,D.vy-=16.5*E,D.mesh.position.x+=D.vx*E,D.mesh.position.y+=D.vy*E,D.mesh.position.z+=D.vz*E,D.mesh.rotation.x+=D.rx*E,D.mesh.rotation.z+=D.rz*E,D.mesh.position.y<.025&&(D.mesh.position.y=.025,D.vy=Math.abs(D.vy)*.38,D.vx*=.65,D.vz*=.65),D.life<=0&&(a.remove(D.mesh),xi.splice(te,1))}for(let te=Pn.length-1;te>=0;te--){let D=Pn[te];D.life-=E;let Se=1-Math.max(0,D.life/D.maxLife);D.mesh.scale.setScalar(1+Se*D.maxScale),D.mesh.material.opacity=(1-Se)*.85,D.life<=0&&(a.remove(D.mesh),D.mesh.material.dispose(),Pn.splice(te,1))}for(let te=Ht.length-1;te>=0;te--){let D=Ht[te];D.life-=E,D.sprite.position.y+=D.vy*E,D.vy*=.94,D.sprite.material.opacity=Math.max(0,D.life/D.maxLife),D.life<=0&&(a.remove(D.sprite),D.texture.dispose(),D.sprite.material.dispose(),Ht.splice(te,1))}}let Te=new Map;function Fe(E,X){let te=new Set;for(let D of E){te.add(D.id);let Se=Te.get(D.id);if(!Se){let ve=new Ia,Ke=D.kind==="medkit"?Le:nt;mt(.42,.46,.04,20,Ke,0,.03,0,ve),D.kind==="medkit"?(ot(.46,.28,.46,.05,G,0,.38,0,ve),it(.32,.09,.1,Le,0,.54,0,ve),it(.1,.09,.32,Le,0,.54,0,ve)):(ot(.44,.32,.34,.05,G,0,.4,0,ve),it(.34,.1,.24,nt,0,.56,0,ve)),a.add(ve),Se={id:D.id,kind:D.kind,group:ve},Te.set(D.id,Se)}Se.group.position.set(D.x,Math.sin(X*3.4+D.id)*.09,D.z),Se.group.rotation.y=X*1.85+D.id}for(let[D,Se]of Te.entries())te.has(D)||(a.remove(Se.group),Te.delete(D))}function tt(E){WL[E],ce(n)}function dt(E){x=E;let X=Math.min(window.devicePixelRatio,E==="low"?1:1.5);e.setPixelRatio(X),c.setPixelRatio(X),e.setSize(t.clientWidth,t.clientHeight),c.setSize(t.clientWidth,t.clientHeight);let te=E!=="low";e.shadowMap.enabled=te,v.castShadow=te;let D=E==="ultra"?2048:1024;v.shadow.mapSize.width!==D&&(v.shadow.mapSize.set(D,D),v.shadow.map?.dispose(),v.shadow.map=null),e.shadowMap.needsUpdate=!0,jt.visible=E!=="low"}function Ue(){x==="ultra"?c.render():e.render(a,u)}function gt(){let E=t.clientWidth,X=t.clientHeight;e.setSize(E,X),c.setSize(E,X),d.resolution.set(E,X),u.aspect=E/X,u.updateProjectionMatrix()}function ea(){for(Fe([],0),qe();jn.length;){let E=jn.pop();a.remove(E.line),E.line.geometry.dispose(),E.line.material.dispose()}for(;fa.length;){let E=fa.pop();a.remove(E.mesh),E.mesh.material.dispose()}for(;xi.length;){let E=xi.pop();a.remove(E.mesh)}for(;Pn.length;){let E=Pn.pop();a.remove(E.mesh),E.mesh.material.dispose()}for(;Ht.length;){let E=Ht.pop();a.remove(E.sprite),E.texture.dispose(),E.sprite.material.dispose()}c.dispose(),l.dispose();for(let E of L)E.dispose();for(let E of y)E.dispose();for(let E of A)E.dispose();e.dispose(),e.domElement.remove()}return{renderer:e,scene:a,camera:u,weaponRig:M,obstacleMeshes:Zt,bots:Di,botHitboxMeshes:Ws,loadMap:C,setEnemyHighlight:Ma,setActiveWeaponModel:is,syncAdsVisuals:Wr,updateWeaponAmmoBar:tn,triggerMuzzleFlash:qr,configureBotKind:Ya,updateBotHealthBar:ss,spawnTracer:Q,spawnImpact:q,spawnShellCasing:W,spawnDeathBurst:be,spawnDamagePopup:Ne,updateEffects:Ce,syncPickups:Fe,applyTheme:tt,applyQuality:dt,renderFrame:Ue,resize:gt,dispose:ea}}var B=ya(xn(),1),gT=90;function dS(t="waves",e="rifle"){return{health:100,weapon:e,ammo:ha[e].magazine,ammos:{rifle:ha.rifle.magazine,shotgun:ha.shotgun.magazine,dmr:ha.dmr.magazine},kills:0,shots:0,hits:0,headshots:0,points:0,streak:0,maxStreak:0,time:0,timeLeft:gT,reloading:!1,reloadProgress:0,medkits:3,wave:1,remaining:6,mode:t,crouching:!1,airborne:!1,ads:!1,fps:60,targetEnemy:null}}function fS(){let t=(0,et.useRef)(null),e=(0,et.useRef)(null),a=(0,et.useRef)({moveX:0,moveY:0}),n=(0,et.useRef)(null),i=(0,et.useRef)(null),[s,r]=(0,et.useState)(pa),o=(0,et.useRef)(pa),[l,u]=(0,et.useState)("ready"),[c,p]=(0,et.useState)(!1),[d,h]=(0,et.useState)(!1),[x,S]=(0,et.useState)("normal"),g=(0,et.useRef)("normal"),[f,m]=(0,et.useState)("waves"),v=(0,et.useRef)("waves"),[_,T]=(0,et.useState)("rifle"),A=(0,et.useRef)("rifle"),[y,L]=(0,et.useState)([]),[N,I]=(0,et.useState)(!1),[k,V]=(0,et.useState)(!1),[Y,P]=(0,et.useState)(!1),[j,ee]=(0,et.useState)(!1),[G,he]=(0,et.useState)(()=>dS("waves","rifle")),[K,ne]=(0,et.useState)([]),[fe,Ie]=(0,et.useState)(""),[Ye,ae]=(0,et.useState)(""),[Ae,Oe]=(0,et.useState)(!1),[We,Le]=(0,et.useState)("none"),[nt,Zt]=(0,et.useState)(!1),[Pe,_t]=(0,et.useState)(null),[Mt,lt]=(0,et.useState)(!1),bt=(0,et.useRef)(null),Bt=(0,et.useRef)(null),oa=(0,et.useRef)(null),it=(0,et.useRef)(1),ot=(0,et.useMemo)(()=>Bm(y),[y]),mt=(0,et.useCallback)((ce,C=2300)=>{Ie(ce),oa.current&&clearTimeout(oa.current),oa.current=setTimeout(()=>Ie(""),C)},[]),la=(0,et.useCallback)((ce,C,M,F)=>{let le=it.current++;ne(J=>[{id:le,weaponCode:ce,botLabel:C,headshot:M,points:F},...J].slice(0,4)),setTimeout(()=>{ne(J=>J.filter(ue=>ue.id!==le))},3600)},[]),je=(0,et.useCallback)(ce=>{let C=o.current.mapId,M=nT(ce);o.current=M,r(M),i.current?.setConfig(M.volume,M.muted),n.current?.applyQuality(M.quality),n.current?.applyEnemyHighlight(M.enemyHighlight),M.mapId!==C&&n.current?.applyMap(M.mapId)},[]);(0,et.useEffect)(()=>{let ce=aT(),C=Zd();o.current=ce,i.current?.setConfig(ce.volume,ce.muted),n.current?.applyQuality(ce.quality),n.current?.applyEnemyHighlight(ce.enemyHighlight),n.current?.applyMap(ce.mapId),queueMicrotask(()=>{r(ce),L(C)})},[]);let ma=(0,et.useCallback)(ce=>{let C=Zd(),M=C.reduce((J,ue)=>Math.max(J,ue.points??ue.kills*100),0),le=[{name:o.current.agentName||"\u0110\u1EB6C V\u1EE4 01",kills:ce.kills,shots:ce.shots,hits:ce.hits,headshots:ce.headshots,points:ce.points,maxStreak:ce.maxStreak,wave:ce.wave,mode:ce.mode,mapId:o.current.mapId,time:Math.round(ce.time),difficulty:g.current,date:new Date().toISOString()},...C].slice(0,60);h(ce.points>0&&ce.points>M),L(le);try{localStorage.setItem(Um,JSON.stringify(le))}catch{}},[]),O=(0,et.useCallback)(ce=>{Le(ce?"head":"body"),bt.current&&clearTimeout(bt.current),bt.current=setTimeout(()=>Le("none"),ce?230:130)},[]),Ha=(0,et.useCallback)(ce=>{Zt(!0),_t(ce),Bt.current&&clearTimeout(Bt.current),Bt.current=setTimeout(()=>{Zt(!1),_t(null)},340)},[]);(0,et.useEffect)(()=>{let ce=t.current;if(!ce)return;let C;try{C=mT(ce)}catch{queueMicrotask(()=>lt(!0));return}let M=new Om;M.setConfig(o.current.volume,o.current.muted),i.current=M,C.applyQuality(o.current.quality),C.setEnemyHighlight(o.current.enemyHighlight);let F=C.loadMap(o.current.mapId),{renderer:le,camera:J,weaponRig:ue,bots:me}=C,Z="ready",R=dS(v.current,A.current),ge=0,w=0,ie=Kd,$=0,ye=0,oe=!1,se=!1,we=!1,st=!0,xe=0,Ge=-10,Ze=0,_e=0,ht=-10,Je=0,Rn=0,Dn=0,Jn=0,qr=0,is=0,Wr=60,tn=null,Di=0,Ws=!1,$t=[],Qn=0,ss=6,Xr=1,Ya=[],Ma=new Set,jn=new rd,fa=new sd,xi=new ze(0,0),Pn=new z;function Ht(){let pe=R.reloading&&_e>Ze?Math.max(0,Math.min(1,(Je-Ze)/(_e-Ze))):0;he({...R,ammos:{...R.ammos},reloadProgress:pe,crouching:oe,airborne:$>.06,ads:se,fps:Wr,targetEnemy:tn})}function yi(pe){if(Z==="ready"){C.setActiveWeaponModel(pe),C.updateWeaponAmmoBar(ha[pe].magazine,ha[pe].magazine);return}Z!=="playing"||R.weapon===pe||(R.weapon=pe,R.ammo=R.ammos[pe],R.reloading=!1,_e=0,C.setActiveWeaponModel(pe),C.syncAdsVisuals(se,pe,!0),C.updateWeaponAmmoBar(R.ammo,ha[pe].magazine),M.playWeaponSwitch(),Ht())}function b(){Z!=="playing"||R.medkits<=0||R.health>=100||(R.health=Math.min(100,R.health+35),R.medkits--,M.playHeal(),mt("\u271A H\u1ED2I PH\u1EE4C +35 GI\xC1P SINH H\u1ECCC",1400),Ht())}function U(){Z==="playing"&&$<=.01&&(oe=!1,ye=rT,M.playJump())}function Q(pe){Ya=[],Qn=0;let ke=F.botSpawns;if(pe==="waves"){let $e=iS(1,1),Dt=$e.slice(0,6);$t=$e.slice(6),ss=Dt.length,R.wave=1,R.remaining=$e.length,me.forEach((Pt,an)=>{if(an<Dt.length){let Pi=ke[an%ke.length];C.configureBotKind(Pt,Dt[an]),Pt.group.position.set(Pi[0],0,Pi[1]),Pt.health=Pt.maxHealth,Pt.dead=!1,Pt.group.visible=!0,Pt.group.rotation.z=0,Pt.hitFlash=0,Pt.cooldown=1+Math.random()*2.2}else Pt.dead=!0,Pt.group.visible=!1})}else $t=[],ss=6,R.wave=1,R.remaining=6,me.forEach(($e,Dt)=>{if(Dt<6){let Pt=ke[Dt%ke.length],an=pe==="timeattack"&&Dt===5?"rusher":"striker";C.configureBotKind($e,an),$e.group.position.set(Pt[0],0,Pt[1]),$e.health=$e.maxHealth,$e.dead=!1,$e.group.visible=!0,$e.group.rotation.z=0,$e.hitFlash=0,$e.cooldown=.9+Math.random()*2.2}else $e.dead=!0,$e.group.visible=!1})}Q(v.current);function q(pe){F=C.loadMap(pe),Z!=="playing"&&Q(v.current)}function W(){F=C.loadMap(o.current.mapId),C.syncPickups([],0),ne([]),p(!1),h(!1);let pe=v.current,ke=A.current;R=dS(pe,ke),tn=null,Je=0,Ze=0,_e=0,Ge=-10,ht=-10,xe=0,$=0,ye=0,ie=Kd,oe=!1,se=!1,ue.visible=!0,C.syncAdsVisuals(!1,ke,!0),J.position.set(F.playerSpawn[0],Kd,F.playerSpawn[1]),ge=0,w=0,J.rotation.set(0,0,0),C.setActiveWeaponModel(ke),C.updateWeaponAmmoBar(R.ammo,ha[ke].magazine),Q(pe),Ht()}function be(pe){Z="gameover",p(pe),u("gameover"),ma(R),we=!1,se=!1,tn=null,C.syncAdsVisuals(!1,R.weapon,!1),document.pointerLockElement&&document.exitPointerLock(),pe&&M.playWaveClear(),Ht()}function Ne(){Z="playing",C.syncAdsVisuals(se,R.weapon,!0),u("playing"),ae(""),jn.getDelta()}function Ce(){if(o.current.touchControls){Ne();return}if(document.pointerLockElement!==le.domElement){let pe=le.domElement.requestPointerLock();pe&&typeof pe.catch=="function"&&pe.catch(()=>{ae("Kh\xF4ng th\u1EC3 kh\xF3a chu\u1ED9t t\u1EF1 \u0111\u1ED9ng. Nh\u1EA5n l\u1EA1i n\xFAt Xu\u1EA5t k\xEDch ho\u1EB7c b\u1EADt C\u1EA3m \u1EE9ng trong C\xE0i \u0111\u1EB7t.")})}}function Te(){(Z==="gameover"||Z==="ready")&&(W(),v.current==="waves"?mt(`\u0110\u1EE2T 01 \u2014 ${F.name}`):v.current==="timeattack"?mt(`90 GI\xC2Y B\u1EAET \u0110\u1EA6U \xB7 ${F.code}`):mt(`HU\u1EA4N LUY\u1EC6N T\u1EF0 DO \xB7 ${F.name}`)),Ce()}function Fe(){document.pointerLockElement&&document.exitPointerLock(),we=!1,se=!1,Ma.clear(),W(),Z="ready",u("ready")}function tt(){Z==="playing"&&(document.pointerLockElement===le.domElement?document.exitPointerLock():(Z="paused",u("paused"),we=!1,se=!1,C.syncAdsVisuals(!1,R.weapon,!0),Ma.clear(),a.current.moveX=0,a.current.moveY=0))}function dt(){let pe=ha[R.weapon];Z!=="playing"||R.reloading||R.ammo>=pe.magazine||(R.reloading=!0,Ze=Je,_e=Je+pe.reloadSec,M.playReloadStart(),Ht())}function Ue(pe){let ke=ha[R.weapon];if(Z!=="playing"||R.reloading||pe-Ge<ke.cooldownSec||!ke.auto&&!st)return;if(R.ammo<=0){dt();return}st=!1,Ge=pe,R.ammo--,R.ammos[R.weapon]=R.ammo,R.shots++,Dn=Math.min(1.35,Dn+(ke.id==="shotgun"?1.15:ke.id==="dmr"?.95:.75)),C.triggerMuzzleFlash(ke.tracerColor,se),C.spawnShellCasing(),C.updateWeaponAmmoBar(R.ammo,ke.magazine),M.playShot(ke.id);let Pt=HL(ge,w,ke,se,xe++),an=se&&ke.id==="dmr"?J.localToWorld(new z(.08,-.14,-.5)):ue.localToWorld(new z(0,.02,-1));w=mi.clamp(w+ke.recoilKick*(se?.55:1),-1.32,1.32),J.rotation.set(w,ge,0);let Pi=!1,Xs=!1,Si=new Map;for(let un of Pt){let rs=new z(un[0],un[1],un[2]);fa.set(J.position,rs),fa.far=ke.maxRange;let Za=fa.intersectObjects(C.botHitboxMeshes,!1).find(Nn=>{let Kt=me[Nn.object.userData.botIndex];return Kt&&!Kt.dead&&Kt.group.visible}),yn=fa.intersectObjects(C.obstacleMeshes,!1)[0],Ni=!!(Za&&yn&&yn.distance<Za.distance-.05),Ui=Za&&!Ni?Za.point:yn?.point??fa.ray.at(ke.maxRange,new z);if(C.spawnTracer(an,Ui,ke.tracerColor),Za&&!Ni){let Nn=Za.object.userData.botIndex,Kt=me[Nn],Bi=Za.object.userData.hitbox||"body",os=zL(ke.damage,Bi),cn=Bi==="head";C.spawnImpact(Za.point,cn?"#ffe46b":"#ff8a59",cn?10:5);let Oi=Si.get(Nn);Oi?(Oi.dmg+=os,Oi.hs=Oi.hs||cn):Si.set(Nn,{dmg:os,hs:cn,point:Za.point.clone()});let Uo=Kt.dead;if(Kt.health-=os,Kt.hitFlash=.18,Pi=!0,cn&&(Xs=!0),!Uo&&Kt.health<=0){Kt.dead=!0,Kt.deathAt=Je,R.kills++,Je-ht<=4.5?R.streak++:R.streak=1,ht=Je,R.streak>R.maxStreak&&(R.maxStreak=R.streak);let De=qs[Kt.kind],Et=nS[g.current].scoreMult,ta=cn?1.5:1,Pa=1+Math.min(1.5,(R.streak-1)*.25),vt=Math.round(De.scoreValue*ta*Pa*Et);R.points+=vt,la(ke.code,De.label,cn,vt),C.spawnDeathBurst(Kt.group.position.x,Kt.group.position.z,De.glowColor),R.streak===3?mt("\u{1F525} CHU\u1ED6I LI\xCAN HO\xC0N \xD73!",1500):R.streak>=5&&mt(`\u26A1 H\u1EE6Y DI\u1EC6T \xD7${R.streak}!`,1600),Ya.length<6&&Math.random()<De.dropChance&&Ya.push({id:Xr++,kind:Math.random()<.52?"medkit":"ammo",x:Kt.group.position.x,z:Kt.group.position.z}),R.mode==="waves"?(R.remaining=Math.max(0,R.remaining-1),Kt.cooldown=$t.length>0?Je+1.3:Number.POSITIVE_INFINITY):R.mode==="timeattack"?Kt.cooldown=Je+1.15:Kt.cooldown=Je+2.8}C.updateBotHealthBar(Kt)}else yn&&C.spawnImpact(yn.point,ke.tracerColor,4)}if(o.current.showDamageNumbers)for(let un of Si.values())C.spawnDamagePopup(un.point,un.dmg,un.hs);Pi&&(R.hits++,Xs&&R.headshots++,O(Xs),M.playHit(Xs)),R.ammo<=0&&dt(),Ht()}function gt(pe,ke){if(Z!=="playing")return;let $e=.0022*o.current.sensitivity*(se?.58:1);ge-=pe*$e,w=mi.clamp(w-ke*$e,-1.32,1.32),J.rotation.set(w,ge,0)}function ea(){document.pointerLockElement===le.domElement?Ne():Z==="playing"&&!o.current.touchControls&&(Z="paused",u("paused"),we=!1,se=!1,C.syncAdsVisuals(!1,R.weapon,!0),Ma.clear())}function E(pe){document.pointerLockElement===le.domElement&&gt(pe.movementX,pe.movementY)}function X(pe){Z==="playing"&&(pe.button===0?(we=!0,st=!0,Ue(Je)):pe.button===2&&(se=!0,C.syncAdsVisuals(!0,R.weapon,!0),Ht()))}function te(pe){pe.button===0?(we=!1,st=!0):pe.button===2&&(se=!1,C.syncAdsVisuals(!1,R.weapon,Z==="playing"),Ht())}function D(pe){if(Z!=="playing")return;let $e=(zr.indexOf(R.weapon)+(pe.deltaY>0?1:-1)+zr.length)%zr.length;yi(zr[$e])}function Se(pe){pe.preventDefault()}function ve(pe){Z==="playing"&&(["KeyW","KeyA","KeyS","KeyD","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(pe.code)&&pe.preventDefault(),Ma.add(pe.code),!pe.repeat&&(pe.code==="KeyR"?dt():pe.code==="KeyQ"?b():pe.code==="Space"?U():pe.code==="KeyC"?(oe=!oe,Ht()):pe.code==="ControlLeft"||pe.code==="ControlRight"?(oe=!0,Ht()):pe.code==="Digit1"?yi("rifle"):pe.code==="Digit2"?yi("shotgun"):pe.code==="Digit3"?yi("dmr"):pe.code==="Escape"&&o.current.touchControls&&tt()))}function Ke(pe){Ma.delete(pe.code),(pe.code==="ControlLeft"||pe.code==="ControlRight")&&(oe=!1,Ht())}function H(){Ma.clear(),we=!1,se=!1,C.syncAdsVisuals(!1,R.weapon,Z==="playing")}function Ee(){C.resize()}function ut(){Oe(!!document.fullscreenElement),C.resize()}function Gt(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>ae("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 ch\u1EBF \u0111\u1ED9 to\xE0n m\xE0n h\xECnh."))}document.addEventListener("pointerlockchange",ea),document.addEventListener("mousemove",E),document.addEventListener("mousedown",X),document.addEventListener("mouseup",te),window.addEventListener("wheel",D,{passive:!0}),le.domElement.addEventListener("contextmenu",Se),window.addEventListener("keydown",ve),window.addEventListener("keyup",Ke),window.addEventListener("blur",H),window.addEventListener("resize",Ee),document.addEventListener("fullscreenchange",ut),n.current={start:Te,pause:tt,returnToLobby:Fe,reload:dt,heal:b,jump:U,toggleCrouch:()=>{oe=!oe,Ht()},toggleAds:()=>{se=!se,C.syncAdsVisuals(se,R.weapon,Z==="playing"),Ht()},setFire:pe=>{we=pe,st=!0,pe&&Ue(Je)},look:gt,selectWeapon:yi,fullscreen:Gt,applyQuality:pe=>C.applyQuality(pe),applyMap:q,applyEnemyHighlight:pe=>C.setEnemyHighlight(pe)};function xt(){if(Ws)return;Di=requestAnimationFrame(xt);let pe=jn.getDelta(),ke=Math.min(pe,.05);qr++,is+=pe,is>=.5&&(Wr=Math.min(240,Math.max(1,Math.round(qr/is))),qr=0,is=0);let $e=performance.now()*.001;if(C.updateEffects(ke,Z==="playing"?Je:$e),Z==="playing"){if(Je+=ke,R.time=Je,R.streak>0&&Je-ht>4.5&&(R.streak=0),R.mode==="timeattack"&&(R.timeLeft=Math.max(0,gT-Je),R.timeLeft<=0)){be(!0),C.renderFrame();return}if(R.reloading&&Je>=_e){let De=ha[R.weapon];R.ammo=De.magazine,R.ammos[R.weapon]=De.magazine,R.reloading=!1,C.updateWeaponAmmoBar(R.ammo,De.magazine),M.playReloadDone(),Ht()}we&&ha[R.weapon].auto&&Ue(Je);let Dt=oe?sT:Kd;ie=mi.lerp(ie,Dt,Math.min(1,ke*12)),($>0||ye!==0)&&($+=ye*ke,ye-=oT*ke,$<=0&&($=0,ye=0)),J.position.y=ie+$;let Pt=ha[R.weapon],an=o.current.fov*(se?Pt.adsZoom:1);Math.abs(J.fov-an)>.05&&(J.fov=mi.lerp(J.fov,an,Math.min(1,ke*15)),J.updateProjectionMatrix());let Pi=Number(Ma.has("KeyW")||Ma.has("ArrowUp"))-Number(Ma.has("KeyS")||Ma.has("ArrowDown")),Xs=Number(Ma.has("KeyD")||Ma.has("ArrowRight"))-Number(Ma.has("KeyA")||Ma.has("ArrowLeft")),Si=Pi+a.current.moveY,un=Xs+a.current.moveX,rs=Math.hypot(Si,un),Yr=rs>1?Si/rs:Si,Za=rs>1?un/rs:un,yn=(Ma.has("ShiftLeft")||Ma.has("ShiftRight"))&&!oe&&!se,Ni=oe?3.1:se?3.7:yn?8.1:5.4,Ui=(Za*Math.cos(ge)-Yr*Math.sin(ge))*Ni*ke,Nn=(-Yr*Math.cos(ge)-Za*Math.sin(ge))*Ni*ke,Kt=0;Gr(J.position.x+Ui,J.position.z,.45,F.coverBlocks,F.halfSize)||(J.position.x+=Ui,Kt+=Math.abs(Ui)),Gr(J.position.x,J.position.z+Nn,.45,F.coverBlocks,F.halfSize)||(J.position.z+=Nn,Kt+=Math.abs(Nn)),Kt>.001&&$<=.02&&(Jn+=Kt,Jn>=(yn?2.3:1.85)&&(Jn=0,M.playFootstep(yn))),Dn=Math.max(0,Dn-ke*7.2),C.syncAdsVisuals(se,R.weapon,!0);let Bi=se?0:.36,os=(se?-.242:-.38)-Dn*(se?.014:.052)+(rs>.1&&$<=.02?Math.sin(Je*(yn?13:9.5))*(se?.0025:.011):0)-(R.reloading?.16:0),cn=(se?-.47:-.76)+Dn*(se?.045:.095);ue.position.x=mi.lerp(ue.position.x,Bi,ke*16),ue.position.y=mi.lerp(ue.position.y,os,ke*17),ue.position.z=mi.lerp(ue.position.z,cn,ke*17),ue.rotation.y=mi.lerp(ue.rotation.y,se?0:-.05,ke*15),ue.rotation.z=mi.lerp(ue.rotation.z,R.reloading?-.44:Za*(se?-.008:-.032)-(se?0:.02),ke*8),ue.rotation.x=mi.lerp(ue.rotation.x,R.reloading?-.26:se?Dn*.01:-.02+Dn*.075,ke*8);for(let De=Ya.length-1;De>=0;De--){let Et=Ya[De];Math.hypot(J.position.x-Et.x,J.position.z-Et.z)<=1.7&&(Ya.splice(De,1),Et.kind==="medkit"?R.medkits<5?R.medkits++:R.health=Math.min(100,R.health+25):(R.ammos={rifle:ha.rifle.magazine,shotgun:ha.shotgun.magazine,dmr:ha.dmr.magazine},R.ammo=R.ammos[R.weapon],R.reloading=!1,C.updateWeaponAmmoBar(R.ammo,ha[R.weapon].magazine),R.health=Math.min(100,R.health+15)),R.points+=50,M.playPickup(Et.kind),mt(Et.kind==="medkit"?"\u271A TI\u1EBEP T\u1EBE B\u1ED8 C\u1EE8U TH\u01AF\u01A0NG (+50 PTS)":"\u26A1 \u0110\u1EA6Y \u0110\u1EA0N TO\xC0N B\u1ED8 V\u0168 KH\xCD & +15 HP",1700),Ht())}if(C.syncPickups(Ya,Je),R.mode==="waves"&&me.filter(Et=>!Et.dead&&Et.group.visible).length===0&&$t.length===0)if(Qn){if(Je>=Qn){Qn=0,R.wave++;let Et=iS(R.wave,1),ta=Et.slice(0,6);$t=Et.slice(6),R.remaining=Et.length;let Pa=F.respawnSpots;me.forEach((vt,Na)=>{if(Na<ta.length){let Un=Pa[(Na+R.wave)%Pa.length];C.configureBotKind(vt,ta[Na]),vt.group.position.set(Un[0],0,Un[1]),vt.health=vt.maxHealth,vt.dead=!1,vt.group.visible=!0,vt.group.rotation.z=0,vt.cooldown=1.5+Math.random()}else vt.dead=!0,vt.group.visible=!1}),mt(`\u0110\u1EE2T ${String(R.wave).padStart(2,"0")} XU\u1EA4T K\xCDCH \xB7 ${Et.length} M\u1EE4C TI\xCAU`),Ht()}}else{Qn=Je+2.3;let Et=R.wave*250;R.points+=Et,R.medkits=Math.min(5,R.medkits+1),M.playWaveClear(),mt(`HO\xC0N TH\xC0NH \u0110\u1EE2T ${String(R.wave).padStart(2,"0")} \xB7 +${Et} PTS \xB7 +1 M\xC1U`),Ht()}let Oi=nS[g.current],Uo=F.respawnSpots;if(me.forEach((De,Et)=>{if(Z!=="playing")return;if(De.dead){if(De.group.visible&&(De.group.rotation.z=Math.min(1.4,(Je-De.deathAt)*4.2),Je-De.deathAt>.75&&(De.group.visible=!1)),Je>=De.cooldown){let vt="striker";if(R.mode==="waves"){if($t.length===0){De.cooldown=Number.POSITIVE_INFINITY;return}vt=$t.shift()}else vt=KL(ss++);let Na=Uo[(Et+ss)%Uo.length];C.configureBotKind(De,vt),De.group.position.set(Na[0],0,Na[1]),De.health=De.maxHealth,De.dead=!1,De.group.visible=!0,De.group.rotation.z=0,De.cooldown=R.mode==="timeattack"?1.2:1.7}return}let ta=qs[De.kind];De.hitFlash=Math.max(0,De.hitFlash-ke),De.body.material.emissive.set(De.hitFlash>0?"#ff6644":o.current.enemyHighlight?ta.glowColor:"#000000"),De.body.material.emissiveIntensity=De.hitFlash>0?1.1:o.current.enemyHighlight?.16:0,Pn.set(J.position.x-De.group.position.x,0,J.position.z-De.group.position.z);let Pa=Pn.length();if(De.group.rotation.y=Math.atan2(Pn.x,Pn.z),De.limbs.forEach((vt,Na)=>{vt.rotation.x=Math.sin(Je*7.5+De.phase+(Na%2?Math.PI:0))*(Pa>ta.stopDistance?.34:.05)}),Pa>ta.stopDistance){let[vt,Na]=lT(De.group.position.x,De.group.position.z,J.position.x,J.position.z,.6,Et%2===0?1:-1,F.coverBlocks,F.halfSize),Un=De.speed*Oi.speedMult*ke,Zr=De.group.position.x+vt*Un,Xm=De.group.position.z+Na*Un;Gr(Zr,De.group.position.z,.6,F.coverBlocks,F.halfSize)||(De.group.position.x=Zr),Gr(De.group.position.x,Xm,.6,F.coverBlocks,F.halfSize)||(De.group.position.z=Xm)}else{let vt=De.group.position.x+Math.cos(Je*1.5+De.phase)*ke*.48;Gr(vt,De.group.position.z,.6,F.coverBlocks,F.halfSize)||(De.group.position.x=vt)}if(De.cooldown-=ke,Pa<ta.fireRange&&De.cooldown<=0){De.cooldown=(ta.cooldownBase+Math.random()*ta.cooldownJitter)*Oi.cooldownMult;let vt=De.group.position.clone().add(new z(0,1.5*ta.scale,0)),Na=J.position.clone().add(new z(0,-.1,0)),Un=Na.clone().sub(vt),Zr=Un.length();if(fa.set(vt,Un.normalize()),fa.far=Zr,!fa.intersectObjects(C.obstacleMeshes,!1).some(Ym=>Ym.distance<Zr-.25)){C.spawnTracer(vt,Na,ta.glowColor);let Ym=Math.max(1,Math.round(ta.damage*Oi.damageMult));R.health=Math.max(0,R.health-Ym);let vT=(Math.atan2(De.group.position.x-J.position.x,-(De.group.position.z-J.position.z))+ge)*180/Math.PI;Ha(vT),M.playHurt(),Ht()}R.health<=0&&be(!1)}}),o.current.showMinimap&&e.current){let De=me.filter(Et=>!Et.dead&&Et.group.visible).map(Et=>({x:Et.group.position.x,z:Et.group.position.z,kind:Et.kind}));uT(e.current,J.position.x,J.position.z,ge,De,Ya,F.accentColor,Je,F.coverBlocks,F.halfSize)}if(Je-Rn>.1){Rn=Je,fa.setFromCamera(xi,J),fa.far=75;let Et=fa.intersectObjects(C.botHitboxMeshes,!1).find(Pa=>{let vt=me[Pa.object.userData.botIndex];return vt&&!vt.dead&&vt.group.visible}),ta=-1;if(Et){let Pa=fa.intersectObjects(C.obstacleMeshes,!1)[0];if(!Pa||Pa.distance>Et.distance-.05){let vt=Et.object.userData.botIndex,Na=me[vt],Un=qs[Na.kind];ta=vt,tn={label:Un.label,hpPercent:Math.max(1,Math.round(Na.health/Na.maxHealth*100)),distanceMeters:Math.max(1,Math.round(Et.distance)),color:Un.glowColor}}else tn=null}else tn=null;me.forEach((Pa,vt)=>{!Pa.dead&&Pa.group.visible&&C.updateBotHealthBar(Pa,vt===ta)}),Ht()}}else if(Z==="ready"){ue.visible=!1;let Dt=$e*.12,Pt=Math.min(22,F.halfSize*.72);J.position.set(Math.sin(Dt)*Pt,7.2+Math.sin($e*.35)*.6,Math.cos(Dt)*Pt),J.lookAt(0,1.6,-2)}C.renderFrame()}return xt(),()=>{Ws=!0,cancelAnimationFrame(Di),n.current=null,i.current=null,document.removeEventListener("pointerlockchange",ea),document.removeEventListener("mousemove",E),document.removeEventListener("mousedown",X),document.removeEventListener("mouseup",te),window.removeEventListener("wheel",D),le.domElement.removeEventListener("contextmenu",Se),window.removeEventListener("keydown",ve),window.removeEventListener("keyup",Ke),window.removeEventListener("blur",H),window.removeEventListener("resize",Ee),document.removeEventListener("fullscreenchange",ut),document.pointerLockElement===le.domElement&&document.exitPointerLock(),C.dispose(),M.dispose(),bt.current&&clearTimeout(bt.current),Bt.current&&clearTimeout(Bt.current),oa.current&&clearTimeout(oa.current)}},[O,Ha,la,ma,mt]),(0,et.useEffect)(()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register(new URL("./sw.js",document.baseURI).href)},[]);function Nt(ce){if(l==="playing"||l==="paused")return;let M=(ns.indexOf(s.mapId)+ce+ns.length)%ns.length;je({...s,mapId:ns[M]})}let St=Da[s.mapId]??Da.sector07,Me=ha[_],jt=G.shots?Math.round(G.hits/G.shots*100):0,qe=(0,et.useMemo)(()=>sS({kills:G.kills,headshots:G.headshots,wave:G.wave,difficulty:x}),[G.kills,G.headshots,G.wave,x]);return(0,B.jsxs)("main",{className:"app-shell",style:{"--theme-accent":St.accentColor},children:[(0,B.jsx)("div",{className:"game-canvas",ref:t}),(0,B.jsx)("div",{className:`vignette ${l==="playing"?"in-game":""}`}),(0,B.jsx)("div",{className:`damage ${nt?"show":""}`}),(0,B.jsxs)("header",{className:"topbar",children:[(0,B.jsxs)("div",{className:"brand",children:[(0,B.jsx)("div",{className:"brand-mark",children:(0,B.jsx)(Do,{size:20})}),(0,B.jsxs)("div",{children:[(0,B.jsxs)("div",{className:"brand-name",children:["AIM",(0,B.jsx)("span",{children:"FORGE"}),(0,B.jsx)("i",{children:"4.0"})]}),(0,B.jsx)("div",{className:"brand-sub",children:"11 MAPS OFFLINE \xB7 ULTRA HDR ENGINE"})]})]}),(0,B.jsxs)("div",{className:"top-center",children:[(0,B.jsxs)("button",{type:"button",className:"theme-pill-btn",disabled:l==="playing"||l==="paused",onClick:()=>P(!0),title:"M\u1EDF danh s\xE1ch 11 B\u1EA3n \u0111\u1ED3 chi\u1EBFn \u0111\u1EA5u",children:[(0,B.jsx)(Fr,{size:13})," #",String(St.index).padStart(2,"0")," \xB7 ",St.name]}),(0,B.jsx)("span",{className:"top-divider"}),(0,B.jsxs)("span",{className:"quality-tag",children:[(0,B.jsx)(Ri,{size:12})," ",s.quality==="ultra"?"HDR BLOOM":s.quality==="high"?"CAO C\u1EA4P":"T\u1ED0I \u01AFU FPS"]})]}),(0,B.jsxs)("div",{className:"top-actions",children:[(0,B.jsx)("button",{title:s.muted?"B\u1EADt \xE2m thanh":"T\u1EAFt \xE2m thanh",onClick:()=>je({...s,muted:!s.muted}),children:s.muted?(0,B.jsx)(Xd,{size:17}):(0,B.jsx)(Wd,{size:17})}),(0,B.jsx)("button",{title:"\u0110\u1ED3 ho\u1EA1, B\u1EA3n \u0111\u1ED3 & \u0110i\u1EC1u khi\u1EC3n",onClick:()=>V(!0),children:(0,B.jsx)(Ei,{size:17})}),(0,B.jsx)("button",{title:Ae?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh",onClick:()=>n.current?.fullscreen(),children:(0,B.jsx)(Ud,{size:17})}),(0,B.jsxs)("button",{type:"button",className:"agent-badge",onClick:()=>I(!0),title:"Xem H\u1ED3 s\u01A1 Qu\xE2n h\xE0m & K\u1EF7 l\u1EE5c",children:[(0,B.jsxs)("span",{className:"agent-lv",children:["LV.",ot.level]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("b",{children:s.agentName}),(0,B.jsx)("small",{children:ot.rankTitle})]})]})]})]}),l==="playing"&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(eS,{stats:G,settings:s,mapCode:St.code,hitState:We,hurtAngleDeg:Pe,banner:fe,killFeed:K,radarCanvasRef:e,onSelectWeapon:ce=>n.current?.selectWeapon(ce)}),s.touchControls&&(0,B.jsx)(uS,{bridgeRef:a,ads:G.ads,crouching:G.crouching,onLook:(ce,C)=>n.current?.look(ce,C),onFireChange:ce=>n.current?.setFire(ce),onToggleAds:()=>n.current?.toggleAds(),onReload:()=>n.current?.reload(),onJump:()=>n.current?.jump(),onToggleCrouch:()=>n.current?.toggleCrouch(),onHeal:()=>n.current?.heal(),onPause:()=>n.current?.pause()})]}),l!=="playing"&&(0,B.jsx)("div",{className:"command-overlay",children:(0,B.jsxs)("div",{className:"command-grid",children:[(0,B.jsxs)("div",{className:"mission-deck",children:[(0,B.jsxs)("div",{className:"eyebrow",children:[(0,B.jsx)("span",{className:"eyebrow-line"}),l==="gameover"?c?"HO\xC0N TH\xC0NH CHI\u1EBEN D\u1ECACH":"B\xC1O C\xC1O SAU TR\u1EACN \u0110\u1EA4U":l==="paused"?"T\u1EA0M D\u1EEANG M\xD4 PH\u1ECENG":"11 \u0110\u1EA4U TR\u01AF\u1EDCNG 3D \xB7 10 B\u1EA2N \u0110\u1ED2 M\u1EDAI"]}),(0,B.jsx)("h1",{children:l==="gameover"?c?(0,B.jsxs)(B.Fragment,{children:["CHI\u1EBEN TH\u1EAENG",(0,B.jsx)("br",{}),(0,B.jsx)("em",{children:"XU\u1EA4T S\u1EAEC."})]}):(0,B.jsxs)(B.Fragment,{children:["NHI\u1EC6M V\u1EE4",(0,B.jsx)("br",{}),(0,B.jsx)("em",{children:"K\u1EBET TH\xDAC."})]}):l==="paused"?(0,B.jsxs)(B.Fragment,{children:["T\u1EA0M",(0,B.jsx)("br",{}),(0,B.jsx)("em",{children:"D\u1EEANG."})]}):(0,B.jsxs)(B.Fragment,{children:["L\xC0M CH\u1EE6",(0,B.jsx)("br",{}),(0,B.jsx)("em",{children:"\u0110\u01AF\u1EDCNG \u0110\u1EA0N."})]})}),(0,B.jsxs)("div",{className:"lobby-map-selector",children:[(0,B.jsx)(tS,{spec:St,size:52}),(0,B.jsxs)("div",{className:"lms-info",children:[(0,B.jsxs)("div",{className:"lms-top",children:[(0,B.jsxs)("span",{children:["MAP #",String(St.index).padStart(2,"0"),"/11 \xB7 ",St.combatTag]}),St.isNew&&(0,B.jsx)("em",{children:"M\u1EDAI"})]}),(0,B.jsx)("b",{children:St.name})]}),(0,B.jsxs)("div",{className:"lms-actions",children:[(0,B.jsx)("button",{type:"button",disabled:l==="paused",onClick:()=>Nt(-1),title:"B\u1EA3n \u0111\u1ED3 tr\u01B0\u1EDBc","aria-label":"B\u1EA3n \u0111\u1ED3 tr\u01B0\u1EDBc",children:(0,B.jsx)(Rd,{size:16})}),(0,B.jsx)("button",{type:"button",disabled:l==="paused",onClick:()=>Nt(1),title:"B\u1EA3n \u0111\u1ED3 ti\u1EBFp theo","aria-label":"B\u1EA3n \u0111\u1ED3 ti\u1EBFp theo",children:(0,B.jsx)(Dd,{size:16})}),(0,B.jsx)("button",{type:"button",className:"lms-all-btn",disabled:l==="paused",onClick:()=>P(!0),children:"11 MAP"})]})]}),(0,B.jsx)("div",{className:"mode-cards-grid",children:[{id:"waves",title:"CHI\u1EBEN D\u1ECACH WAVE",sub:"\u0110\u1EE3t t\u1EA5n c\xF4ng t\u0103ng d\u1EA7n & Boss Titan",Icon:Or},{id:"timeattack",title:"\u0110UA \u0110I\u1EC2M 90 GI\xC2Y",sub:"T\u1ED1c \u0111\u1ED9 cao & Nh\xE2n \u0111i\u1EC3m chu\u1ED7i Combo",Icon:Pd},{id:"endless",title:"HU\u1EA4N LUY\u1EC6N T\u1EF0 DO",sub:"Kh\xF4ng gi\u1EDBi h\u1EA1n th\u1EDDi gian \xB7 Luy\u1EC7n t\xE2m",Icon:Fd}].map(({id:ce,title:C,sub:M,Icon:F})=>(0,B.jsxs)("button",{type:"button",disabled:l==="paused",className:`mode-tile ${f===ce?"selected":""}`,onClick:()=>{v.current=ce,m(ce)},children:[(0,B.jsx)(F,{size:18}),(0,B.jsxs)("div",{children:[(0,B.jsx)("b",{children:C}),(0,B.jsx)("span",{children:M})]})]},ce))}),(0,B.jsxs)("div",{className:"difficulty-bar",children:[(0,B.jsx)("span",{children:"C\u1EA4P \u0110\u1ED8 AI"}),[["easy","D\u1EC4 (0.85x \u0110I\u1EC2M)"],["normal","TH\u01AF\u1EDCNG (1.0x)"],["hard","KH\xD3 (1.35x \u0110I\u1EC2M)"]].map(([ce,C])=>(0,B.jsx)("button",{type:"button",disabled:l==="paused",className:x===ce?"selected":"",onClick:()=>{g.current=ce,S(ce)},children:C},ce))]}),(0,B.jsxs)("div",{className:"launch-row",children:[(0,B.jsxs)("button",{type:"button",className:"launch-button",onClick:()=>n.current?.start(),disabled:Mt,children:[(0,B.jsx)("span",{children:l==="paused"?"TI\u1EBEP T\u1EE4C CHI\u1EBEN \u0110\u1EA4U":l==="gameover"?"T\xC1I \u0110\u1EA4U NGAY":"B\u1EAET \u0110\u1EA6U XU\u1EA4T K\xCDCH"}),(0,B.jsx)("span",{className:"arrow",children:"\u2197"})]}),l==="paused"&&(0,B.jsx)("button",{type:"button",className:"square-btn wide",onClick:()=>n.current?.returnToLobby(),title:"V\u1EC1 s\u1EA3nh ch\xEDnh \u0111\u1ED5i b\u1EA3n \u0111\u1ED3 ho\u1EB7c ch\u1EBF \u0111\u1ED9",children:"\u0110\u1ED4I MAP / CH\u1EBE \u0110\u1ED8"}),(0,B.jsx)("button",{type:"button",className:"square-btn",disabled:l==="paused",onClick:()=>P(!0),title:"Ch\u1ECDn trong 11 B\u1EA3n \u0111\u1ED3",children:(0,B.jsx)(Fr,{size:18})}),(0,B.jsx)("button",{type:"button",className:"square-btn",onClick:()=>V(!0),title:"C\xE0i \u0111\u1EB7t \u0110\u1ED3 ho\u1EA1 & T\xE2m ng\u1EAFm",children:(0,B.jsx)(Ei,{size:18})}),(0,B.jsx)("button",{type:"button",className:"square-btn",onClick:()=>n.current?.fullscreen(),title:"To\xE0n m\xE0n h\xECnh",children:(0,B.jsx)(zd,{size:18})})]}),(0,B.jsxs)("div",{className:"deck-links",children:[(0,B.jsxs)("span",{className:"offline-ready",children:[(0,B.jsx)("i",{})," 100% OFFLINE \xB7 K\xCDNH NG\u1EAEM QUANG H\u1ECCC S\u1EAEC N\xC9T"]}),(0,B.jsxs)("button",{type:"button",className:"text-link-btn",onClick:()=>I(!0),children:[(0,B.jsx)(No,{size:14})," H\u1ED2 S\u01A0 & K\u1EF6 L\u1EE4C (",y.length,") \u2197"]})]}),Ye&&(0,B.jsx)("div",{className:"notice",children:Ye}),Mt&&(0,B.jsx)("div",{className:"notice",children:"Kh\xF4ng th\u1EC3 kh\u1EDFi t\u1EA1o WebGL. H\xE3y b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng tr\xEAn tr\xECnh duy\u1EC7t c\u1EE7a b\u1EA1n."})]}),(0,B.jsx)("aside",{className:"intel-deck",children:l==="gameover"?(0,B.jsxs)("div",{className:"debrief-card",children:[(0,B.jsxs)("div",{className:"intel-head",children:[(0,B.jsxs)("span",{children:["T\u1ED4NG K\u1EBET \xB7 ",St.code]}),d&&(0,B.jsxs)("em",{className:"record-badge",children:[(0,B.jsx)(Ri,{size:12})," K\u1EF6 L\u1EE4C M\u1EDAI!"]})]}),(0,B.jsxs)("div",{className:"debrief-score",children:[(0,B.jsxs)("small",{children:["T\u1ED4NG \u0110I\u1EC2M \u0110\u1EA0T \u0110\u01AF\u1EE2C (",$y(G.time),")"]}),(0,B.jsx)("strong",{children:G.points.toLocaleString("vi-VN")})]}),(0,B.jsxs)("div",{className:"debrief-grid",children:[(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"H\u1EA0 G\u1EE4C"}),(0,B.jsx)("b",{children:G.kills})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"HEADSHOT"}),(0,B.jsx)("b",{children:G.headshots})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"\u0110\u1ED8 CH\xCDNH X\xC1C"}),(0,B.jsxs)("b",{children:[jt,"%"]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"CHU\u1ED6I T\u1ED0I \u0110A"}),(0,B.jsxs)("b",{children:["\xD7",G.maxStreak]})]})]}),(0,B.jsxs)("div",{className:"debrief-xp",children:[(0,B.jsxs)("div",{className:"xp-row",children:[(0,B.jsxs)("span",{children:[(0,B.jsx)(Ro,{size:14})," ",ot.rankTitle," (LV.",ot.level,")"]}),(0,B.jsxs)("b",{children:["+",qe," XP"]})]}),(0,B.jsx)("div",{className:"xp-track",children:(0,B.jsx)("i",{style:{width:`${ot.xpPercent}%`}})})]})]}):(0,B.jsxs)("div",{className:"arsenal-card",children:[(0,B.jsxs)("div",{className:"intel-head",children:[(0,B.jsx)("span",{children:"KHO V\u0168 KH\xCD QUANG H\u1ECCC"}),(0,B.jsx)("small",{children:"PH\xCDM 1 \xB7 2 \xB7 3 TRONG TR\u1EACN"})]}),(0,B.jsx)("div",{className:"arsenal-tabs",children:zr.map(ce=>{let C=ha[ce];return(0,B.jsxs)("button",{type:"button",className:_===ce?"active":"",onClick:()=>{A.current=ce,T(ce),n.current?.selectWeapon(ce)},children:[(0,B.jsxs)("small",{children:["[",C.slot,"]"]})," ",C.code]},ce)})}),(0,B.jsxs)("div",{className:"weapon-detail",children:[(0,B.jsxs)("div",{className:"wd-title",children:[(0,B.jsx)("b",{children:Me.code}),(0,B.jsx)("span",{children:Me.label})]}),(0,B.jsx)("p",{children:Me.description}),(0,B.jsxs)("div",{className:"stat-bars",children:[(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"S\xC1T TH\u01AF\u01A0NG"}),(0,B.jsx)("div",{className:"bar-track",children:(0,B.jsx)("i",{style:{width:`${Me.bars.power}%`}})})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"NH\u1ECAP \u0110\u1ED8 B\u1EAEN"}),(0,B.jsx)("div",{className:"bar-track",children:(0,B.jsx)("i",{style:{width:`${Me.bars.cadence}%`}})})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{children:"\u0110\u1ED8 CH\xCDNH X\xC1C"}),(0,B.jsx)("div",{className:"bar-track",children:(0,B.jsx)("i",{style:{width:`${Me.bars.precision}%`}})})]})]})]}),(0,B.jsxs)("div",{className:"threat-intel",children:[(0,B.jsx)("small",{children:"M\u1EE4C TI\xCAU VI\u1EC0N PH\xC1T QUANG \u0110\u1ED8 T\u01AF\u01A0NG PH\u1EA2N CAO"}),(0,B.jsxs)("div",{className:"threat-chips",children:[(0,B.jsxs)("span",{children:[(0,B.jsx)("i",{style:{background:"#ff6b35"}})," STRIKER \xB7 100 HP"]}),(0,B.jsxs)("span",{children:[(0,B.jsx)("i",{style:{background:"#ffe03d"}})," RUSHER \xB7 C\u01A0 \u0110\u1ED8NG"]}),(0,B.jsxs)("span",{children:[(0,B.jsx)("i",{style:{background:"#ff2e7e"}})," TITAN \xB7 240 HP"]})]})]})]})})]})}),Y&&(0,B.jsx)(aS,{selectedMapId:s.mapId,onSelectMap:ce=>je({...s,mapId:ce}),onClose:()=>P(!1)}),N&&(0,B.jsx)(rS,{onCleared:()=>L([]),onClose:()=>I(!1)}),k&&(0,B.jsx)(lS,{settings:s,onChange:je,onClose:()=>V(!1)}),(0,B.jsxs)("footer",{className:"bottom-bar",children:[(0,B.jsxs)("div",{className:"controls",children:[(0,B.jsxs)("div",{children:[(0,B.jsx)(kd,{size:16}),(0,B.jsxs)("span",{children:[(0,B.jsx)("b",{children:"WASD \xB7 SHIFT \xB7 SPACE \xB7 C"}),(0,B.jsx)("small",{children:"CH\u1EA0Y \xB7 NH\u1EA2Y \xB7 NG\u1ED2I N\u1EA4P"})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)(Gd,{size:15}),(0,B.jsxs)("span",{children:[(0,B.jsx)("b",{children:"CHU\u1ED8T TR\xC1I / PH\u1EA2I"}),(0,B.jsx)("small",{children:"B\u1EAEN & K\xCDNH NG\u1EAEM R\xD5 N\xC9T"})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{className:"key-icon",children:"1-3"}),(0,B.jsxs)("span",{children:[(0,B.jsx)("b",{children:"PH\xCDM 1 \xB7 2 \xB7 3"}),(0,B.jsx)("small",{children:"\u0110\u1ED4I S\xDANG NHANH"})]})]}),(0,B.jsxs)("div",{children:[(0,B.jsx)("span",{className:"key-icon",children:"R/Q"}),(0,B.jsxs)("span",{children:[(0,B.jsx)("b",{children:"N\u1EA0P \u0110\u1EA0N / +35 HP"}),(0,B.jsx)("small",{children:"ESC T\u1EA0M D\u1EEANG"})]})]})]}),(0,B.jsxs)("div",{className:"bottom-right",children:[(0,B.jsx)(Od,{size:15}),(0,B.jsx)("span",{children:"\xC2M THANH 3D T\u1ED4NG H\u1EE2P"}),(0,B.jsx)("i",{}),(0,B.jsxs)("b",{children:[(0,B.jsx)(Po,{size:13})," ",(0,B.jsx)(Yd,{size:13})," AIMFORGE 4.0 \xB7 11 MAPS"]})]})]}),!s.touchControls&&!j&&(0,B.jsxs)("div",{className:"mobile-warning",children:[(0,B.jsx)(Id,{size:22}),(0,B.jsx)("b",{children:"THI\u1EBET B\u1ECA M\xC0N H\xCCNH C\u1EA2M \u1EE8NG"}),(0,B.jsx)("span",{children:"AimForge ph\xE1t huy t\u1ED1i \u0111a s\u1EE9c m\u1EA1nh v\u1EDBi chu\u1ED9t & b\xE0n ph\xEDm, ho\u1EB7c b\u1EADt giao di\u1EC7n \u0111i\u1EC1u khi\u1EC3n c\u1EA3m \u1EE9ng \u0111a \u0111i\u1EC3m \u0111\u1EC3 ch\u01A1i ngay."}),(0,B.jsxs)("div",{className:"mobile-warning-actions",children:[(0,B.jsx)("button",{type:"button",className:"tactical-btn primary",onClick:()=>{je({...s,touchControls:!0}),ee(!0)},children:"B\u1EACT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG & CH\u01A0I NGAY"}),(0,B.jsx)("button",{type:"button",className:"tactical-btn secondary",onClick:()=>ee(!0),children:"T\xD4I \u0110ANG D\xD9NG B\xC0N PH\xCDM & CHU\u1ED8T R\u1EDCI"})]})]})]})}var ST=ya(xn(),1),xT=document.getElementById("root");xT&&(0,yT.createRoot)(xT).render((0,ST.jsx)(fS,{}));})();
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
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-left.mjs:
lucide-react/dist/esm/icons/chevron-right.mjs:
lucide-react/dist/esm/icons/clock.mjs:
lucide-react/dist/esm/icons/compass.mjs:
lucide-react/dist/esm/icons/crosshair.mjs:
lucide-react/dist/esm/icons/expand.mjs:
lucide-react/dist/esm/icons/flame.mjs:
lucide-react/dist/esm/icons/gauge.mjs:
lucide-react/dist/esm/icons/headphones.mjs:
lucide-react/dist/esm/icons/infinity.mjs:
lucide-react/dist/esm/icons/keyboard.mjs:
lucide-react/dist/esm/icons/layers.mjs:
lucide-react/dist/esm/icons/map.mjs:
lucide-react/dist/esm/icons/maximize.mjs:
lucide-react/dist/esm/icons/monitor.mjs:
lucide-react/dist/esm/icons/mouse-pointer-2.mjs:
lucide-react/dist/esm/icons/shield.mjs:
lucide-react/dist/esm/icons/sliders-vertical.mjs:
lucide-react/dist/esm/icons/sparkles.mjs:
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
