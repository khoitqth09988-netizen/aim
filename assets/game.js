"use strict";(()=>{var i1=Object.create;var my=Object.defineProperty;var s1=Object.getOwnPropertyDescriptor;var r1=Object.getOwnPropertyNames;var o1=Object.getPrototypeOf,l1=Object.prototype.hasOwnProperty;var di=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var u1=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of r1(e))!l1.call(t,i)&&i!==a&&my(t,i,{get:()=>e[i],enumerable:!(n=s1(e,i))||n.enumerable});return t};var ia=(t,e,a)=>(a=t!=null?i1(o1(t)):{},u1(e||!t||!t.__esModule?my(a,"default",{value:t,enumerable:!0}):a,t));var Cy=di($t=>{"use strict";function Zp(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<ad(i,e))t[n]=e,t[a]=i,a=n;else break e}}function fi(t){return t.length===0?null:t[0]}function id(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>ad(o,a))l<i&&0>ad(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>ad(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function ad(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}$t.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(gy=performance,$t.unstable_now=function(){return gy.now()}):(Wp=Date,xy=Wp.now(),$t.unstable_now=function(){return Wp.now()-xy});var gy,Wp,xy,Ei=[],ms=[],c1=1,En=null,Fa=3,Kp=!1,Rl=!1,Dl=!1,Jp=!1,vy=typeof setTimeout=="function"?setTimeout:null,_y=typeof clearTimeout=="function"?clearTimeout:null,yy=typeof setImmediate<"u"?setImmediate:null;function nd(t){for(var e=fi(ms);e!==null;){if(e.callback===null)id(ms);else if(e.startTime<=t)id(ms),e.sortIndex=e.expirationTime,Zp(Ei,e);else break;e=fi(ms)}}function Qp(t){if(Dl=!1,nd(t),!Rl)if(fi(Ei)!==null)Rl=!0,Yr||(Yr=!0,Xr());else{var e=fi(ms);e!==null&&jp(Qp,e.startTime-t)}}var Yr=!1,Pl=-1,My=5,by=-1;function Ly(){return Jp?!0:!($t.unstable_now()-by<My)}function Xp(){if(Jp=!1,Yr){var t=$t.unstable_now();by=t;var e=!0;try{e:{Rl=!1,Dl&&(Dl=!1,_y(Pl),Pl=-1),Kp=!0;var a=Fa;try{t:{for(nd(t),En=fi(Ei);En!==null&&!(En.expirationTime>t&&Ly());){var n=En.callback;if(typeof n=="function"){En.callback=null,Fa=En.priorityLevel;var i=n(En.expirationTime<=t);if(t=$t.unstable_now(),typeof i=="function"){En.callback=i,nd(t),e=!0;break t}En===fi(Ei)&&id(Ei),nd(t)}else id(Ei);En=fi(Ei)}if(En!==null)e=!0;else{var s=fi(ms);s!==null&&jp(Qp,s.startTime-t),e=!1}}break e}finally{En=null,Fa=a,Kp=!1}e=void 0}}finally{e?Xr():Yr=!1}}}var Xr;typeof yy=="function"?Xr=function(){yy(Xp)}:typeof MessageChannel<"u"?(Yp=new MessageChannel,Sy=Yp.port2,Yp.port1.onmessage=Xp,Xr=function(){Sy.postMessage(null)}):Xr=function(){vy(Xp,0)};var Yp,Sy;function jp(t,e){Pl=vy(function(){t($t.unstable_now())},e)}$t.unstable_IdlePriority=5;$t.unstable_ImmediatePriority=1;$t.unstable_LowPriority=4;$t.unstable_NormalPriority=3;$t.unstable_Profiling=null;$t.unstable_UserBlockingPriority=2;$t.unstable_cancelCallback=function(t){t.callback=null};$t.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):My=0<t?Math.floor(1e3/t):5};$t.unstable_getCurrentPriorityLevel=function(){return Fa};$t.unstable_next=function(t){switch(Fa){case 1:case 2:case 3:var e=3;break;default:e=Fa}var a=Fa;Fa=e;try{return t()}finally{Fa=a}};$t.unstable_requestPaint=function(){Jp=!0};$t.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Fa;Fa=t;try{return e()}finally{Fa=a}};$t.unstable_scheduleCallback=function(t,e,a){var n=$t.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:c1++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Zp(ms,t),fi(Ei)===null&&t===fi(ms)&&(Dl?(_y(Pl),Pl=-1):Dl=!0,jp(Qp,a-n))):(t.sortIndex=i,Zp(Ei,t),Rl||Kp||(Rl=!0,Yr||(Yr=!0,Xr()))),t};$t.unstable_shouldYield=Ly;$t.unstable_wrapCallback=function(t){var e=Fa;return function(){var a=Fa;Fa=e;try{return t.apply(this,arguments)}finally{Fa=a}}}});var Ay=di((ZD,Ty)=>{"use strict";Ty.exports=Cy()});var Fy=di(ot=>{"use strict";var tm=Symbol.for("react.transitional.element"),d1=Symbol.for("react.portal"),f1=Symbol.for("react.fragment"),h1=Symbol.for("react.strict_mode"),p1=Symbol.for("react.profiler"),m1=Symbol.for("react.consumer"),g1=Symbol.for("react.context"),x1=Symbol.for("react.forward_ref"),y1=Symbol.for("react.suspense"),S1=Symbol.for("react.memo"),Dy=Symbol.for("react.lazy"),v1=Symbol.for("react.activity"),Iy=Symbol.iterator;function _1(t){return t===null||typeof t!="object"?null:(t=Iy&&t[Iy]||t["@@iterator"],typeof t=="function"?t:null)}var Py={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ny=Object.assign,Uy={};function Kr(t,e,a){this.props=t,this.context=e,this.refs=Uy,this.updater=a||Py}Kr.prototype.isReactComponent={};Kr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Kr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Oy(){}Oy.prototype=Kr.prototype;function am(t,e,a){this.props=t,this.context=e,this.refs=Uy,this.updater=a||Py}var nm=am.prototype=new Oy;nm.constructor=am;Ny(nm,Kr.prototype);nm.isPureReactComponent=!0;var wy=Array.isArray;function em(){}var Zt={H:null,A:null,T:null,S:null},By=Object.prototype.hasOwnProperty;function im(t,e,a){var n=a.ref;return{$$typeof:tm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function M1(t,e){return im(t.type,e,t.props)}function sm(t){return typeof t=="object"&&t!==null&&t.$$typeof===tm}function b1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Ey=/\/+/g;function $p(t,e){return typeof t=="object"&&t!==null&&t.key!=null?b1(""+t.key):e.toString(36)}function L1(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(em,em):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Zr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case tm:case d1:r=!0;break;case Dy:return r=t._init,Zr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+$p(t,0):n,wy(i)?(a="",r!=null&&(a=r.replace(Ey,"$&/")+"/"),Zr(i,e,a,"",function(u){return u})):i!=null&&(sm(i)&&(i=M1(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(Ey,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(wy(t))for(var l=0;l<t.length;l++)n=t[l],s=o+$p(n,l),r+=Zr(n,e,a,s,i);else if(l=_1(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+$p(n,l++),r+=Zr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Zr(L1(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function sd(t,e,a){if(t==null)return t;var n=[],i=0;return Zr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function C1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ry=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},T1={map:sd,forEach:function(t,e,a){sd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return sd(t,function(){e++}),e},toArray:function(t){return sd(t,function(e){return e})||[]},only:function(t){if(!sm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Activity=v1;ot.Children=T1;ot.Component=Kr;ot.Fragment=f1;ot.Profiler=p1;ot.PureComponent=am;ot.StrictMode=h1;ot.Suspense=y1;ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Zt;ot.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Zt.H.useMemoCache(t)}};ot.cache=function(t){return function(){return t.apply(null,arguments)}};ot.cacheSignal=function(){return null};ot.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=Ny({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!By.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return im(t.type,i,n)};ot.createContext=function(t){return t={$$typeof:g1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:m1,_context:t},t};ot.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)By.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return im(t,s,i)};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:x1,render:t}};ot.isValidElement=sm;ot.lazy=function(t){return{$$typeof:Dy,_payload:{_status:-1,_result:t},_init:C1}};ot.memo=function(t,e){return{$$typeof:S1,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=Zt.T,a={};Zt.T=a;try{var n=t(),i=Zt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(em,Ry)}catch(s){Ry(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Zt.T=e}};ot.unstable_useCacheRefresh=function(){return Zt.H.useCacheRefresh()};ot.use=function(t){return Zt.H.use(t)};ot.useActionState=function(t,e,a){return Zt.H.useActionState(t,e,a)};ot.useCallback=function(t,e){return Zt.H.useCallback(t,e)};ot.useContext=function(t){return Zt.H.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t,e){return Zt.H.useDeferredValue(t,e)};ot.useEffect=function(t,e){return Zt.H.useEffect(t,e)};ot.useEffectEvent=function(t){return Zt.H.useEffectEvent(t)};ot.useId=function(){return Zt.H.useId()};ot.useImperativeHandle=function(t,e,a){return Zt.H.useImperativeHandle(t,e,a)};ot.useInsertionEffect=function(t,e){return Zt.H.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return Zt.H.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return Zt.H.useMemo(t,e)};ot.useOptimistic=function(t,e){return Zt.H.useOptimistic(t,e)};ot.useReducer=function(t,e,a){return Zt.H.useReducer(t,e,a)};ot.useRef=function(t){return Zt.H.useRef(t)};ot.useState=function(t){return Zt.H.useState(t)};ot.useSyncExternalStore=function(t,e,a){return Zt.H.useSyncExternalStore(t,e,a)};ot.useTransition=function(){return Zt.H.useTransition()};ot.version="19.2.6"});var hi=di((JD,ky)=>{"use strict";ky.exports=Fy()});var Hy=di(Ya=>{"use strict";var A1=hi();function zy(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function gs(){}var Xa={d:{f:gs,r:function(){throw Error(zy(522))},D:gs,C:gs,L:gs,m:gs,X:gs,S:gs,M:gs},p:0,findDOMNode:null},I1=Symbol.for("react.portal");function w1(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I1,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var Nl=A1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function rd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ya.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xa;Ya.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(zy(299));return w1(t,e,null,a)};Ya.flushSync=function(t){var e=Nl.T,a=Xa.p;try{if(Nl.T=null,Xa.p=2,t)return t()}finally{Nl.T=e,Xa.p=a,Xa.d.f()}};Ya.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Xa.d.C(t,e))};Ya.prefetchDNS=function(t){typeof t=="string"&&Xa.d.D(t)};Ya.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=rd(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Xa.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Xa.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ya.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=rd(e.as,e.crossOrigin);Xa.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Xa.d.M(t)};Ya.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=rd(a,e.crossOrigin);Xa.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ya.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=rd(e.as,e.crossOrigin);Xa.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Xa.d.m(t)};Ya.requestFormReset=function(t){Xa.d.r(t)};Ya.unstable_batchedUpdates=function(t,e){return t(e)};Ya.useFormState=function(t,e,a){return Nl.H.useFormState(t,e,a)};Ya.useFormStatus=function(){return Nl.H.useHostTransitionStatus()};Ya.version="19.2.6"});var qy=di((jD,Vy)=>{"use strict";function Gy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gy)}catch(t){console.error(t)}}Gy(),Vy.exports=Hy()});var ab=di(Df=>{"use strict";var ga=Ay(),gv=hi(),E1=qy();function se(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vu(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function yv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Sv(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wy(t){if(vu(t)!==t)throw Error(se(188))}function R1(t){var e=t.alternate;if(!e){if(e=vu(t),e===null)throw Error(se(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return Wy(i),t;if(s===n)return Wy(i),e;s=s.sibling}throw Error(se(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(se(189))}}if(a.alternate!==n)throw Error(se(190))}if(a.tag!==3)throw Error(se(188));return a.stateNode.current===a?t:e}function vv(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=vv(t),e!==null)return e;t=t.sibling}return null}var Qt=Object.assign,D1=Symbol.for("react.element"),od=Symbol.for("react.transitional.element"),Gl=Symbol.for("react.portal"),to=Symbol.for("react.fragment"),_v=Symbol.for("react.strict_mode"),km=Symbol.for("react.profiler"),Mv=Symbol.for("react.consumer"),Fi=Symbol.for("react.context"),Ng=Symbol.for("react.forward_ref"),zm=Symbol.for("react.suspense"),Hm=Symbol.for("react.suspense_list"),Ug=Symbol.for("react.memo"),xs=Symbol.for("react.lazy"),Gm=Symbol.for("react.activity"),P1=Symbol.for("react.memo_cache_sentinel"),Xy=Symbol.iterator;function Ul(t){return t===null||typeof t!="object"?null:(t=Xy&&t[Xy]||t["@@iterator"],typeof t=="function"?t:null)}var N1=Symbol.for("react.client.reference");function Vm(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===N1?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case to:return"Fragment";case km:return"Profiler";case _v:return"StrictMode";case zm:return"Suspense";case Hm:return"SuspenseList";case Gm:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Gl:return"Portal";case Fi:return t.displayName||"Context";case Mv:return(t._context.displayName||"Context")+".Consumer";case Ng:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ug:return e=t.displayName||null,e!==null?e:Vm(t.type)||"Memo";case xs:e=t._payload,t=t._init;try{return Vm(t(e))}catch{}}return null}var Vl=Array.isArray,Je=gv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Et=E1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mr={pending:!1,data:null,method:null,action:null},qm=[],ao=-1;function yi(t){return{current:t}}function La(t){0>ao||(t.current=qm[ao],qm[ao]=null,ao--)}function Yt(t,e){ao++,qm[ao]=t.current,t.current=e}var xi=yi(null),ru=yi(null),Is=yi(null),zd=yi(null);function Hd(t,e){switch(Yt(Is,e),Yt(ru,t),Yt(xi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?$S(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=$S(e),t=GM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}La(xi),Yt(xi,t)}function _o(){La(xi),La(ru),La(Is)}function Wm(t){t.memoizedState!==null&&Yt(zd,t);var e=xi.current,a=GM(e,t.type);e!==a&&(Yt(ru,t),Yt(xi,a))}function Gd(t){ru.current===t&&(La(xi),La(ru)),zd.current===t&&(La(zd),xu._currentValue=mr)}var rm,Yy;function dr(t){if(rm===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);rm=e&&e[1]||"",Yy=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rm+t+Yy}var om=!1;function lm(t,e){if(!t||om)return"";om=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var d=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){d=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){d=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&d&&typeof h.stack=="string")return[h.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{om=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?dr(a):""}function U1(t,e){switch(t.tag){case 26:case 27:case 5:return dr(t.type);case 16:return dr("Lazy");case 13:return t.child!==e&&e!==null?dr("Suspense Fallback"):dr("Suspense");case 19:return dr("SuspenseList");case 0:case 15:return lm(t.type,!1);case 11:return lm(t.type.render,!1);case 1:return lm(t.type,!0);case 31:return dr("Activity");default:return""}}function Zy(t){try{var e="",a=null;do e+=U1(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Xm=Object.prototype.hasOwnProperty,Og=ga.unstable_scheduleCallback,um=ga.unstable_cancelCallback,O1=ga.unstable_shouldYield,B1=ga.unstable_requestPaint,yn=ga.unstable_now,F1=ga.unstable_getCurrentPriorityLevel,bv=ga.unstable_ImmediatePriority,Lv=ga.unstable_UserBlockingPriority,Vd=ga.unstable_NormalPriority,k1=ga.unstable_LowPriority,Cv=ga.unstable_IdlePriority,z1=ga.log,H1=ga.unstable_setDisableYieldValue,_u=null,Sn=null;function bs(t){if(typeof z1=="function"&&H1(t),Sn&&typeof Sn.setStrictMode=="function")try{Sn.setStrictMode(_u,t)}catch{}}var vn=Math.clz32?Math.clz32:q1,G1=Math.log,V1=Math.LN2;function q1(t){return t>>>=0,t===0?32:31-(G1(t)/V1|0)|0}var ld=256,ud=262144,cd=4194304;function fr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function gf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=fr(n):(r&=o,r!==0?i=fr(r):a||(a=o&~t,a!==0&&(i=fr(a))))):(o=n&~s,o!==0?i=fr(o):r!==0?i=fr(r):a||(a=n&~t,a!==0&&(i=fr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function Mu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function W1(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tv(){var t=cd;return cd<<=1,(cd&62914560)===0&&(cd=4194304),t}function cm(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function bu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function X1(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-vn(a),p=1<<f;o[f]=0,l[f]=-1;var d=u[f];if(d!==null)for(u[f]=null,f=0;f<d.length;f++){var h=d[f];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&Av(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function Av(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-vn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function Iv(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-vn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function wv(t,e){var a=e&-e;return a=(a&42)!==0?1:Bg(a),(a&(t.suspendedLanes|e))!==0?0:a}function Bg(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Fg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ev(){var t=Et.p;return t!==0?t:(t=window.event,t===void 0?32:$M(t.type))}function Ky(t,e){var a=Et.p;try{return Et.p=t,e()}finally{Et.p=a}}var Hs=Math.random().toString(36).slice(2),Pa="__reactFiber$"+Hs,cn="__reactProps$"+Hs,Do="__reactContainer$"+Hs,Ym="__reactEvents$"+Hs,Y1="__reactListeners$"+Hs,Z1="__reactHandles$"+Hs,Jy="__reactResources$"+Hs,Lu="__reactMarker$"+Hs;function kg(t){delete t[Pa],delete t[cn],delete t[Ym],delete t[Y1],delete t[Z1]}function no(t){var e=t[Pa];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Do]||a[Pa]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=iv(t);t!==null;){if(a=t[Pa])return a;t=iv(t)}return e}t=a,a=t.parentNode}return null}function Po(t){if(t=t[Pa]||t[Do]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ql(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(se(33))}function po(t){var e=t[Jy];return e||(e=t[Jy]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ba(t){t[Lu]=!0}var Rv=new Set,Dv={};function Cr(t,e){Mo(t,e),Mo(t+"Capture",e)}function Mo(t,e){for(Dv[t]=e,t=0;t<e.length;t++)Rv.add(e[t])}var K1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qy={},jy={};function J1(t){return Xm.call(jy,t)?!0:Xm.call(Qy,t)?!1:K1.test(t)?jy[t]=!0:(Qy[t]=!0,!1)}function Cd(t,e,a){if(J1(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function dd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Ri(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function Dn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Q1(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Zm(t){if(!t._valueTracker){var e=Pv(t)?"checked":"value";t._valueTracker=Q1(t,e,""+t[e])}}function Nv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Pv(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function qd(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var j1=/[\n"\\]/g;function Un(t){return t.replace(j1,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Km(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Dn(e)):t.value!==""+Dn(e)&&(t.value=""+Dn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?Jm(t,r,Dn(e)):a!=null?Jm(t,r,Dn(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Dn(o):t.removeAttribute("name")}function Uv(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Zm(t);return}a=a!=null?""+Dn(a):"",e=e!=null?""+Dn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Zm(t)}function Jm(t,e,a){e==="number"&&qd(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function mo(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Dn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Ov(t,e,a){if(e!=null&&(e=""+Dn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Dn(a):""}function Bv(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(se(92));if(Vl(n)){if(1<n.length)throw Error(se(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Dn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Zm(t)}function bo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var $1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $y(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||$1.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Fv(t,e,a){if(e!=null&&typeof e!="object")throw Error(se(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&$y(t,i,n)}else for(var s in e)e.hasOwnProperty(s)&&$y(t,s,e[s])}function zg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Td(t){return tT.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var Qm=null;function Hg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var io=null,go=null;function eS(t){var e=Po(t);if(e&&(t=e.stateNode)){var a=t[cn]||null;e:switch(t=e.stateNode,e.type){case"input":if(Km(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Un(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[cn]||null;if(!i)throw Error(se(90));Km(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Nv(n)}break e;case"textarea":Ov(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&mo(t,!!a.multiple,e,!1)}}}var dm=!1;function kv(t,e,a){if(dm)return t(e,a);dm=!0;try{var n=t(e);return n}finally{if(dm=!1,(io!==null||go!==null)&&(If(),io&&(e=io,t=go,go=io=null,eS(e),t)))for(e=0;e<t.length;e++)eS(t[e])}}function ou(t,e){var a=t.stateNode;if(a===null)return null;var n=a[cn]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(se(231,e,typeof a));return a}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jm=!1;if(qi)try{Jr={},Object.defineProperty(Jr,"passive",{get:function(){jm=!0}}),window.addEventListener("test",Jr,Jr),window.removeEventListener("test",Jr,Jr)}catch{jm=!1}var Jr,Ls=null,Gg=null,Ad=null;function zv(){if(Ad)return Ad;var t,e=Gg,a=e.length,n,i="value"in Ls?Ls.value:Ls.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Ad=i.slice(t,1<n?1-n:void 0)}function Id(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fd(){return!0}function tS(){return!1}function dn(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?fd:tS,this.isPropagationStopped=tS,this}return Qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fd)},persist:function(){},isPersistent:fd}),e}var Tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xf=dn(Tr),Cu=Qt({},Tr,{view:0,detail:0}),aT=dn(Cu),fm,hm,Ol,yf=Qt({},Cu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ol&&(Ol&&t.type==="mousemove"?(fm=t.screenX-Ol.screenX,hm=t.screenY-Ol.screenY):hm=fm=0,Ol=t),fm)},movementY:function(t){return"movementY"in t?t.movementY:hm}}),aS=dn(yf),nT=Qt({},yf,{dataTransfer:0}),iT=dn(nT),sT=Qt({},Cu,{relatedTarget:0}),pm=dn(sT),rT=Qt({},Tr,{animationName:0,elapsedTime:0,pseudoElement:0}),oT=dn(rT),lT=Qt({},Tr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),uT=dn(lT),cT=Qt({},Tr,{data:0}),nS=dn(cT),dT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pT(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=hT[t])?!!e[t]:!1}function Vg(){return pT}var mT=Qt({},Cu,{key:function(t){if(t.key){var e=dT[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Id(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?fT[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vg,charCode:function(t){return t.type==="keypress"?Id(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Id(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),gT=dn(mT),xT=Qt({},yf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iS=dn(xT),yT=Qt({},Cu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vg}),ST=dn(yT),vT=Qt({},Tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),_T=dn(vT),MT=Qt({},yf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bT=dn(MT),LT=Qt({},Tr,{newState:0,oldState:0}),CT=dn(LT),TT=[9,13,27,32],qg=qi&&"CompositionEvent"in window,Yl=null;qi&&"documentMode"in document&&(Yl=document.documentMode);var AT=qi&&"TextEvent"in window&&!Yl,Hv=qi&&(!qg||Yl&&8<Yl&&11>=Yl),sS=" ",rS=!1;function Gv(t,e){switch(t){case"keyup":return TT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var so=!1;function IT(t,e){switch(t){case"compositionend":return Vv(e);case"keypress":return e.which!==32?null:(rS=!0,sS);case"textInput":return t=e.data,t===sS&&rS?null:t;default:return null}}function wT(t,e){if(so)return t==="compositionend"||!qg&&Gv(t,e)?(t=zv(),Ad=Gg=Ls=null,so=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Hv&&e.locale!=="ko"?null:e.data;default:return null}}var ET={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function oS(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ET[t.type]:e==="textarea"}function qv(t,e,a,n){io?go?go.push(n):go=[n]:io=n,e=uf(e,"onChange"),0<e.length&&(a=new xf("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Zl=null,lu=null;function RT(t){kM(t,0)}function Sf(t){var e=ql(t);if(Nv(e))return t}function lS(t,e){if(t==="change")return e}var Wv=!1;qi&&(qi?(pd="oninput"in document,pd||(mm=document.createElement("div"),mm.setAttribute("oninput","return;"),pd=typeof mm.oninput=="function"),hd=pd):hd=!1,Wv=hd&&(!document.documentMode||9<document.documentMode));var hd,pd,mm;function uS(){Zl&&(Zl.detachEvent("onpropertychange",Xv),lu=Zl=null)}function Xv(t){if(t.propertyName==="value"&&Sf(lu)){var e=[];qv(e,lu,t,Hg(t)),kv(RT,e)}}function DT(t,e,a){t==="focusin"?(uS(),Zl=e,lu=a,Zl.attachEvent("onpropertychange",Xv)):t==="focusout"&&uS()}function PT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Sf(lu)}function NT(t,e){if(t==="click")return Sf(e)}function UT(t,e){if(t==="input"||t==="change")return Sf(e)}function OT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mn=typeof Object.is=="function"?Object.is:OT;function uu(t,e){if(Mn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Xm.call(e,i)||!Mn(t[i],e[i]))return!1}return!0}function cS(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dS(t,e){var a=cS(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=cS(a)}}function Yv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Yv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Zv(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=qd(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=qd(t.document)}return e}function Wg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var BT=qi&&"documentMode"in document&&11>=document.documentMode,ro=null,$m=null,Kl=null,eg=!1;function fS(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;eg||ro==null||ro!==qd(n)||(n=ro,"selectionStart"in n&&Wg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Kl&&uu(Kl,n)||(Kl=n,n=uf($m,"onSelect"),0<n.length&&(e=new xf("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=ro)))}function cr(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var oo={animationend:cr("Animation","AnimationEnd"),animationiteration:cr("Animation","AnimationIteration"),animationstart:cr("Animation","AnimationStart"),transitionrun:cr("Transition","TransitionRun"),transitionstart:cr("Transition","TransitionStart"),transitioncancel:cr("Transition","TransitionCancel"),transitionend:cr("Transition","TransitionEnd")},gm={},Kv={};qi&&(Kv=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function Ar(t){if(gm[t])return gm[t];if(!oo[t])return t;var e=oo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Kv)return gm[t]=e[a];return t}var Jv=Ar("animationend"),Qv=Ar("animationiteration"),jv=Ar("animationstart"),FT=Ar("transitionrun"),kT=Ar("transitionstart"),zT=Ar("transitioncancel"),$v=Ar("transitionend"),e_=new Map,tg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tg.push("scrollEnd");function jn(t,e){e_.set(t,e),Cr(e,[t])}var Wd=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Rn=[],lo=0,Xg=0;function vf(){for(var t=lo,e=Xg=lo=0;e<t;){var a=Rn[e];Rn[e++]=null;var n=Rn[e];Rn[e++]=null;var i=Rn[e];Rn[e++]=null;var s=Rn[e];if(Rn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&t_(a,i,s)}}function _f(t,e,a,n){Rn[lo++]=t,Rn[lo++]=e,Rn[lo++]=a,Rn[lo++]=n,Xg|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Yg(t,e,a,n){return _f(t,e,a,n),Xd(t)}function Ir(t,e){return _f(t,null,null,e),Xd(t)}function t_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-vn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Xd(t){if(50<iu)throw iu=0,Mg=null,Error(se(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var uo={};function HT(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gn(t,e,a,n){return new HT(t,e,a,n)}function Zg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Hi(t,e){var a=t.alternate;return a===null?(a=gn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function a_(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function wd(t,e,a,n,i,s){var r=0;if(n=t,typeof t=="function")Zg(t)&&(r=1);else if(typeof t=="string")r=qA(t,a,xi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Gm:return t=gn(31,a,e,i),t.elementType=Gm,t.lanes=s,t;case to:return gr(a.children,i,s,e);case _v:r=8,i|=24;break;case km:return t=gn(12,a,e,i|2),t.elementType=km,t.lanes=s,t;case zm:return t=gn(13,a,e,i),t.elementType=zm,t.lanes=s,t;case Hm:return t=gn(19,a,e,i),t.elementType=Hm,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fi:r=10;break e;case Mv:r=9;break e;case Ng:r=11;break e;case Ug:r=14;break e;case xs:r=16,n=null;break e}r=29,a=Error(se(130,t===null?"null":typeof t,"")),n=null}return e=gn(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function gr(t,e,a,n){return t=gn(7,t,n,e),t.lanes=a,t}function xm(t,e,a){return t=gn(6,t,null,e),t.lanes=a,t}function n_(t){var e=gn(18,null,null,0);return e.stateNode=t,e}function ym(t,e,a){return e=gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var hS=new WeakMap;function On(t,e){if(typeof t=="object"&&t!==null){var a=hS.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Zy(e)},hS.set(t,e),e)}return{value:t,source:e,stack:Zy(e)}}var co=[],fo=0,Yd=null,cu=0,Pn=[],Nn=0,Bs=null,pi=1,mi="";function Oi(t,e){co[fo++]=cu,co[fo++]=Yd,Yd=t,cu=e}function i_(t,e,a){Pn[Nn++]=pi,Pn[Nn++]=mi,Pn[Nn++]=Bs,Bs=t;var n=pi;t=mi;var i=32-vn(n)-1;n&=~(1<<i),a+=1;var s=32-vn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,pi=1<<32-vn(e)+i|a<<i|n,mi=s+t}else pi=1<<s|a<<i|n,mi=t}function Kg(t){t.return!==null&&(Oi(t,1),i_(t,1,0))}function Jg(t){for(;t===Yd;)Yd=co[--fo],co[fo]=null,cu=co[--fo],co[fo]=null;for(;t===Bs;)Bs=Pn[--Nn],Pn[Nn]=null,mi=Pn[--Nn],Pn[Nn]=null,pi=Pn[--Nn],Pn[Nn]=null}function s_(t,e){Pn[Nn++]=pi,Pn[Nn++]=mi,Pn[Nn++]=Bs,pi=e.id,mi=e.overflow,Bs=t}var Na=null,Jt=null,Lt=!1,ws=null,Bn=!1,ag=Error(se(519));function Fs(t){var e=Error(se(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw du(On(e,t)),ag}function pS(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Pa]=t,e[cn]=n,a){case"dialog":yt("cancel",e),yt("close",e);break;case"iframe":case"object":case"embed":yt("load",e);break;case"video":case"audio":for(a=0;a<mu.length;a++)yt(mu[a],e);break;case"source":yt("error",e);break;case"img":case"image":case"link":yt("error",e),yt("load",e);break;case"details":yt("toggle",e);break;case"input":yt("invalid",e),Uv(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":yt("invalid",e);break;case"textarea":yt("invalid",e),Bv(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||HM(e.textContent,a)?(n.popover!=null&&(yt("beforetoggle",e),yt("toggle",e)),n.onScroll!=null&&yt("scroll",e),n.onScrollEnd!=null&&yt("scrollend",e),n.onClick!=null&&(e.onclick=ki),e=!0):e=!1,e||Fs(t,!0)}function mS(t){for(Na=t.return;Na;)switch(Na.tag){case 5:case 31:case 13:Bn=!1;return;case 27:case 3:Bn=!0;return;default:Na=Na.return}}function Qr(t){if(t!==Na)return!1;if(!Lt)return mS(t),Lt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Ag(t.type,t.memoizedProps)),a=!a),a&&Jt&&Fs(t),mS(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));Jt=nv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));Jt=nv(t)}else e===27?(e=Jt,Gs(t.type)?(t=Rg,Rg=null,Jt=t):Jt=e):Jt=Na?kn(t.stateNode.nextSibling):null;return!0}function vr(){Jt=Na=null,Lt=!1}function Sm(){var t=ws;return t!==null&&(ln===null?ln=t:ln.push.apply(ln,t),ws=null),t}function du(t){ws===null?ws=[t]:ws.push(t)}var ng=yi(null),wr=null,zi=null;function Ss(t,e,a){Yt(ng,e._currentValue),e._currentValue=a}function Gi(t){t._currentValue=ng.current,La(ng)}function ig(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function sg(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),ig(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(se(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),ig(r,a,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function No(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(se(387));if(r=r.memoizedProps,r!==null){var o=i.type;Mn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===zd.current){if(r=i.alternate,r===null)throw Error(se(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(xu):t=[xu])}i=i.return}t!==null&&sg(e,t,a,n),e.flags|=262144}function Zd(t){for(t=t.firstContext;t!==null;){if(!Mn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function _r(t){wr=t,zi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ua(t){return r_(wr,t)}function md(t,e){return wr===null&&_r(t),r_(t,e)}function r_(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},zi===null){if(t===null)throw Error(se(308));zi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else zi=zi.next=e;return a}var GT=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},VT=ga.unstable_scheduleCallback,qT=ga.unstable_NormalPriority,da={$$typeof:Fi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qg(){return{controller:new GT,data:new Map,refCount:0}}function Tu(t){t.refCount--,t.refCount===0&&VT(qT,function(){t.controller.abort()})}var Jl=null,rg=0,Lo=0,xo=null;function WT(t,e){if(Jl===null){var a=Jl=[];rg=0,Lo=M0(),xo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return rg++,e.then(gS,gS),e}function gS(){if(--rg===0&&Jl!==null){xo!==null&&(xo.status="fulfilled");var t=Jl;Jl=null,Lo=0,xo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function XT(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var xS=Je.S;Je.S=function(t,e){vM=yn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&WT(t,e),xS!==null&&xS(t,e)};var xr=yi(null);function jg(){var t=xr.current;return t!==null?t:Vt.pooledCache}function Ed(t,e){e===null?Yt(xr,xr.current):Yt(xr,e.pool)}function o_(){var t=jg();return t===null?null:{parent:da._currentValue,pool:t}}var Uo=Error(se(460)),$g=Error(se(474)),Mf=Error(se(542)),Kd={then:function(){}};function yS(t){return t=t.status,t==="fulfilled"||t==="rejected"}function l_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ki,ki),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vS(t),t;default:if(typeof e.status=="string")e.then(ki,ki);else{if(t=Vt,t!==null&&100<t.shellSuspendCounter)throw Error(se(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vS(t),t}throw yr=e,Uo}}function hr(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(yr=a,Uo):a}}var yr=null;function SS(){if(yr===null)throw Error(se(459));var t=yr;return yr=null,t}function vS(t){if(t===Uo||t===Mf)throw Error(se(483))}var yo=null,fu=0;function gd(t){var e=fu;return fu+=1,yo===null&&(yo=[]),l_(yo,t,e)}function Bl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function xd(t,e){throw e.$$typeof===D1?Error(se(525)):(t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function u_(t){function e(c,g){if(t){var S=c.deletions;S===null?(c.deletions=[g],c.flags|=16):S.push(g)}}function a(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function n(c){for(var g=new Map;c!==null;)c.key!==null?g.set(c.key,c):g.set(c.index,c),c=c.sibling;return g}function i(c,g){return c=Hi(c,g),c.index=0,c.sibling=null,c}function s(c,g,S){return c.index=S,t?(S=c.alternate,S!==null?(S=S.index,S<g?(c.flags|=67108866,g):S):(c.flags|=67108866,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=67108866),c}function o(c,g,S,_){return g===null||g.tag!==6?(g=xm(S,c.mode,_),g.return=c,g):(g=i(g,S),g.return=c,g)}function l(c,g,S,_){var T=S.type;return T===to?f(c,g,S.props.children,_,S.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xs&&hr(T)===g.type)?(g=i(g,S.props),Bl(g,S),g.return=c,g):(g=wd(S.type,S.key,S.props,null,c.mode,_),Bl(g,S),g.return=c,g)}function u(c,g,S,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=ym(S,c.mode,_),g.return=c,g):(g=i(g,S.children||[]),g.return=c,g)}function f(c,g,S,_,T){return g===null||g.tag!==7?(g=gr(S,c.mode,_,T),g.return=c,g):(g=i(g,S),g.return=c,g)}function p(c,g,S){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=xm(""+g,c.mode,S),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case od:return S=wd(g.type,g.key,g.props,null,c.mode,S),Bl(S,g),S.return=c,S;case Gl:return g=ym(g,c.mode,S),g.return=c,g;case xs:return g=hr(g),p(c,g,S)}if(Vl(g)||Ul(g))return g=gr(g,c.mode,S,null),g.return=c,g;if(typeof g.then=="function")return p(c,gd(g),S);if(g.$$typeof===Fi)return p(c,md(c,g),S);xd(c,g)}return null}function d(c,g,S,_){var T=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return T!==null?null:o(c,g,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case od:return S.key===T?l(c,g,S,_):null;case Gl:return S.key===T?u(c,g,S,_):null;case xs:return S=hr(S),d(c,g,S,_)}if(Vl(S)||Ul(S))return T!==null?null:f(c,g,S,_,null);if(typeof S.then=="function")return d(c,g,gd(S),_);if(S.$$typeof===Fi)return d(c,g,md(c,S),_);xd(c,S)}return null}function h(c,g,S,_,T){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return c=c.get(S)||null,o(g,c,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case od:return c=c.get(_.key===null?S:_.key)||null,l(g,c,_,T);case Gl:return c=c.get(_.key===null?S:_.key)||null,u(g,c,_,T);case xs:return _=hr(_),h(c,g,S,_,T)}if(Vl(_)||Ul(_))return c=c.get(S)||null,f(g,c,_,T,null);if(typeof _.then=="function")return h(c,g,S,gd(_),T);if(_.$$typeof===Fi)return h(c,g,S,md(g,_),T);xd(g,_)}return null}function y(c,g,S,_){for(var T=null,C=null,x=g,b=g=0,N=null;x!==null&&b<S.length;b++){x.index>b?(N=x,x=null):N=x.sibling;var w=d(c,x,S[b],_);if(w===null){x===null&&(x=N);break}t&&x&&w.alternate===null&&e(c,x),g=s(w,g,b),C===null?T=w:C.sibling=w,C=w,x=N}if(b===S.length)return a(c,x),Lt&&Oi(c,b),T;if(x===null){for(;b<S.length;b++)x=p(c,S[b],_),x!==null&&(g=s(x,g,b),C===null?T=x:C.sibling=x,C=x);return Lt&&Oi(c,b),T}for(x=n(x);b<S.length;b++)N=h(x,c,b,S[b],_),N!==null&&(t&&N.alternate!==null&&x.delete(N.key===null?b:N.key),g=s(N,g,b),C===null?T=N:C.sibling=N,C=N);return t&&x.forEach(function(D){return e(c,D)}),Lt&&Oi(c,b),T}function v(c,g,S,_){if(S==null)throw Error(se(151));for(var T=null,C=null,x=g,b=g=0,N=null,w=S.next();x!==null&&!w.done;b++,w=S.next()){x.index>b?(N=x,x=null):N=x.sibling;var D=d(c,x,w.value,_);if(D===null){x===null&&(x=N);break}t&&x&&D.alternate===null&&e(c,x),g=s(D,g,b),C===null?T=D:C.sibling=D,C=D,x=N}if(w.done)return a(c,x),Lt&&Oi(c,b),T;if(x===null){for(;!w.done;b++,w=S.next())w=p(c,w.value,_),w!==null&&(g=s(w,g,b),C===null?T=w:C.sibling=w,C=w);return Lt&&Oi(c,b),T}for(x=n(x);!w.done;b++,w=S.next())w=h(x,c,b,w.value,_),w!==null&&(t&&w.alternate!==null&&x.delete(w.key===null?b:w.key),g=s(w,g,b),C===null?T=w:C.sibling=w,C=w);return t&&x.forEach(function(O){return e(c,O)}),Lt&&Oi(c,b),T}function m(c,g,S,_){if(typeof S=="object"&&S!==null&&S.type===to&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case od:e:{for(var T=S.key;g!==null;){if(g.key===T){if(T=S.type,T===to){if(g.tag===7){a(c,g.sibling),_=i(g,S.props.children),_.return=c,c=_;break e}}else if(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xs&&hr(T)===g.type){a(c,g.sibling),_=i(g,S.props),Bl(_,S),_.return=c,c=_;break e}a(c,g);break}else e(c,g);g=g.sibling}S.type===to?(_=gr(S.props.children,c.mode,_,S.key),_.return=c,c=_):(_=wd(S.type,S.key,S.props,null,c.mode,_),Bl(_,S),_.return=c,c=_)}return r(c);case Gl:e:{for(T=S.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){a(c,g.sibling),_=i(g,S.children||[]),_.return=c,c=_;break e}else{a(c,g);break}else e(c,g);g=g.sibling}_=ym(S,c.mode,_),_.return=c,c=_}return r(c);case xs:return S=hr(S),m(c,g,S,_)}if(Vl(S))return y(c,g,S,_);if(Ul(S)){if(T=Ul(S),typeof T!="function")throw Error(se(150));return S=T.call(S),v(c,g,S,_)}if(typeof S.then=="function")return m(c,g,gd(S),_);if(S.$$typeof===Fi)return m(c,g,md(c,S),_);xd(c,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,g!==null&&g.tag===6?(a(c,g.sibling),_=i(g,S),_.return=c,c=_):(a(c,g),_=xm(S,c.mode,_),_.return=c,c=_),r(c)):a(c,g)}return function(c,g,S,_){try{fu=0;var T=m(c,g,S,_);return yo=null,T}catch(x){if(x===Uo||x===Mf)throw x;var C=gn(29,x,null,c.mode);return C.lanes=_,C.return=c,C}}}var Mr=u_(!0),c_=u_(!1),ys=!1;function e0(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function og(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Es(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Rs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(wt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Xd(t),t_(t,null,a),e}return _f(t,n,e,a),Xd(t)}function Ql(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Iv(t,a)}}function vm(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var lg=!1;function jl(){if(lg){var t=xo;if(t!==null)throw t}}function $l(t,e,a,n){lg=!1;var i=t.updateQueue;ys=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,f=u=l=null,o=s;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(vt&d)===d:(n&d)===d){d!==0&&d===Lo&&(lg=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=t,v=o;d=e;var m=a;switch(v.tag){case 1:if(y=v.payload,typeof y=="function"){p=y.call(m,p,d);break e}p=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=v.payload,d=typeof y=="function"?y.call(m,p,d):y,d==null)break e;p=Qt({},p,d);break e;case 2:ys=!0}}d=o.callback,d!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=h,l=p):f=f.next=h,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);f===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),zs|=r,t.lanes=r,t.memoizedState=p}}function d_(t,e){if(typeof t!="function")throw Error(se(191,t));t.call(e)}function f_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)d_(a[t],e)}var Co=yi(null),Jd=yi(0);function _S(t,e){t=Zi,Yt(Jd,t),Yt(Co,e),Zi=t|e.baseLanes}function ug(){Yt(Jd,Zi),Yt(Co,Co.current)}function t0(){Zi=Jd.current,La(Co),La(Jd)}var bn=yi(null),Fn=null;function vs(t){var e=t.alternate;Yt(oa,oa.current&1),Yt(bn,t),Fn===null&&(e===null||Co.current!==null||e.memoizedState!==null)&&(Fn=t)}function cg(t){Yt(oa,oa.current),Yt(bn,t),Fn===null&&(Fn=t)}function h_(t){t.tag===22?(Yt(oa,oa.current),Yt(bn,t),Fn===null&&(Fn=t)):_s(t)}function _s(){Yt(oa,oa.current),Yt(bn,bn.current)}function mn(t){La(bn),Fn===t&&(Fn=null),La(oa)}var oa=yi(0);function Qd(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wg(a)||Eg(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Wi=0,ut=null,zt=null,ua=null,jd=!1,So=!1,br=!1,$d=0,hu=0,vo=null,YT=0;function sa(){throw Error(se(321))}function a0(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Mn(t[a],e[a]))return!1;return!0}function n0(t,e,a,n,i,s){return Wi=s,ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Je.H=t===null||t.memoizedState===null?q_:p0,br=!1,s=a(n,i),br=!1,So&&(s=m_(e,a,n,i)),p_(t),s}function p_(t){Je.H=pu;var e=zt!==null&&zt.next!==null;if(Wi=0,ua=zt=ut=null,jd=!1,hu=0,vo=null,e)throw Error(se(300));t===null||fa||(t=t.dependencies,t!==null&&Zd(t)&&(fa=!0))}function m_(t,e,a,n){ut=t;var i=0;do{if(So&&(vo=null),hu=0,So=!1,25<=i)throw Error(se(301));if(i+=1,ua=zt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Je.H=W_,s=e(a,n)}while(So);return s}function ZT(){var t=Je.H,e=t.useState()[0];return e=typeof e.then=="function"?Au(e):e,t=t.useState()[0],(zt!==null?zt.memoizedState:null)!==t&&(ut.flags|=1024),e}function i0(){var t=$d!==0;return $d=0,t}function s0(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function r0(t){if(jd){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}jd=!1}Wi=0,ua=zt=ut=null,So=!1,hu=$d=0,vo=null}function Za(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ua===null?ut.memoizedState=ua=t:ua=ua.next=t,ua}function la(){if(zt===null){var t=ut.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var e=ua===null?ut.memoizedState:ua.next;if(e!==null)ua=e,zt=t;else{if(t===null)throw ut.alternate===null?Error(se(467)):Error(se(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},ua===null?ut.memoizedState=ua=t:ua=ua.next=t}return ua}function bf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Au(t){var e=hu;return hu+=1,vo===null&&(vo=[]),t=l_(vo,t,e),e=ut,(ua===null?e.memoizedState:ua.next)===null&&(e=e.alternate,Je.H=e===null||e.memoizedState===null?q_:p0),t}function Lf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Au(t);if(t.$$typeof===Fi)return Ua(t)}throw Error(se(438,String(t)))}function o0(t){var e=null,a=ut.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=ut.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=bf(),ut.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=P1;return e.index++,a}function Xi(t,e){return typeof e=="function"?e(t):e}function Rd(t){var e=la();return l0(e,zt,t)}function l0(t,e,a){var n=t.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(vt&p)===p:(Wi&p)===p){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Lo&&(f=!0);else if((Wi&d)===d){u=u.next,d===Lo&&(f=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,ut.lanes|=d,zs|=d;p=u.action,br&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,ut.lanes|=p,zs|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Mn(s,t.memoizedState)&&(fa=!0,f&&(a=xo,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function _m(t){var e=la(),a=e.queue;if(a===null)throw Error(se(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Mn(s,e.memoizedState)||(fa=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function g_(t,e,a){var n=ut,i=la(),s=Lt;if(s){if(a===void 0)throw Error(se(407));a=a()}else a=e();var r=!Mn((zt||i).memoizedState,a);if(r&&(i.memoizedState=a,fa=!0),i=i.queue,u0(S_.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||ua!==null&&ua.memoizedState.tag&1){if(n.flags|=2048,To(9,{destroy:void 0},y_.bind(null,n,i,a,e),null),Vt===null)throw Error(se(349));s||(Wi&127)!==0||x_(n,e,a)}return a}function x_(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=ut.updateQueue,e===null?(e=bf(),ut.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function y_(t,e,a,n){e.value=a,e.getSnapshot=n,v_(e)&&__(t)}function S_(t,e,a){return a(function(){v_(e)&&__(t)})}function v_(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Mn(t,a)}catch{return!0}}function __(t){var e=Ir(t,2);e!==null&&un(e,t,2)}function dg(t){var e=Za();if(typeof t=="function"){var a=t;if(t=a(),br){bs(!0);try{a()}finally{bs(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:t},e}function M_(t,e,a,n){return t.baseState=a,l0(t,zt,typeof n=="function"?n:Xi)}function KT(t,e,a,n,i){if(Tf(t))throw Error(se(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Je.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,b_(e,s)):(s.next=a.next,e.pending=a.next=s)}}function b_(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Je.T,r={};Je.T=r;try{var o=a(i,n),l=Je.S;l!==null&&l(r,o),MS(t,e,o)}catch(u){fg(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Je.T=s}}else try{s=a(i,n),MS(t,e,s)}catch(u){fg(t,e,u)}}function MS(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){bS(t,e,n)},function(n){return fg(t,e,n)}):bS(t,e,a)}function bS(t,e,a){e.status="fulfilled",e.value=a,L_(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,b_(t,a)))}function fg(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,L_(e),e=e.next;while(e!==n)}t.action=null}function L_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function C_(t,e){return e}function LS(t,e){if(Lt){var a=Vt.formState;if(a!==null){e:{var n=ut;if(Lt){if(Jt){t:{for(var i=Jt,s=Bn;i.nodeType!==8;){if(!s){i=null;break t}if(i=kn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Jt=kn(i.nextSibling),n=i.data==="F!";break e}}Fs(n)}n=!1}n&&(e=a[0])}}return a=Za(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:C_,lastRenderedState:e},a.queue=n,a=H_.bind(null,ut,n),n.dispatch=a,n=dg(!1),s=h0.bind(null,ut,!1,n.queue),n=Za(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=KT.bind(null,ut,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function CS(t){var e=la();return T_(e,zt,t)}function T_(t,e,a){if(e=l0(t,e,C_)[0],t=Rd(Xi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Au(e)}catch(r){throw r===Uo?Mf:r}else n=e;e=la();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(ut.flags|=2048,To(9,{destroy:void 0},JT.bind(null,i,a),null)),[n,s,t]}function JT(t,e){t.action=e}function TS(t){var e=la(),a=zt;if(a!==null)return T_(e,a,t);la(),e=e.memoizedState,a=la();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function To(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=ut.updateQueue,e===null&&(e=bf(),ut.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function A_(){return la().memoizedState}function Dd(t,e,a,n){var i=Za();ut.flags|=t,i.memoizedState=To(1|e,{destroy:void 0},a,n===void 0?null:n)}function Cf(t,e,a,n){var i=la();n=n===void 0?null:n;var s=i.memoizedState.inst;zt!==null&&n!==null&&a0(n,zt.memoizedState.deps)?i.memoizedState=To(e,s,a,n):(ut.flags|=t,i.memoizedState=To(1|e,s,a,n))}function AS(t,e){Dd(8390656,8,t,e)}function u0(t,e){Cf(2048,8,t,e)}function QT(t){ut.flags|=4;var e=ut.updateQueue;if(e===null)e=bf(),ut.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function I_(t){var e=la().memoizedState;return QT({ref:e,nextImpl:t}),function(){if((wt&2)!==0)throw Error(se(440));return e.impl.apply(void 0,arguments)}}function w_(t,e){return Cf(4,2,t,e)}function E_(t,e){return Cf(4,4,t,e)}function R_(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function D_(t,e,a){a=a!=null?a.concat([t]):null,Cf(4,4,R_.bind(null,e,t),a)}function c0(){}function P_(t,e){var a=la();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&a0(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function N_(t,e){var a=la();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&a0(e,n[1]))return n[0];if(n=t(),br){bs(!0);try{t()}finally{bs(!1)}}return a.memoizedState=[n,e],n}function d0(t,e,a){return a===void 0||(Wi&1073741824)!==0&&(vt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=MM(),ut.lanes|=t,zs|=t,a)}function U_(t,e,a,n){return Mn(a,e)?a:Co.current!==null?(t=d0(t,a,n),Mn(t,e)||(fa=!0),t):(Wi&42)===0||(Wi&1073741824)!==0&&(vt&261930)===0?(fa=!0,t.memoizedState=a):(t=MM(),ut.lanes|=t,zs|=t,e)}function O_(t,e,a,n,i){var s=Et.p;Et.p=s!==0&&8>s?s:8;var r=Je.T,o={};Je.T=o,h0(t,!1,e,a);try{var l=i(),u=Je.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=XT(l,n);eu(t,e,f,_n(t))}else eu(t,e,n,_n(t))}catch(p){eu(t,e,{then:function(){},status:"rejected",reason:p},_n())}finally{Et.p=s,r!==null&&o.types!==null&&(r.types=o.types),Je.T=r}}function jT(){}function hg(t,e,a,n){if(t.tag!==5)throw Error(se(476));var i=B_(t).queue;O_(t,i,e,mr,a===null?jT:function(){return F_(t),a(n)})}function B_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:mr,baseState:mr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:mr},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function F_(t){var e=B_(t);e.next===null&&(e=t.alternate.memoizedState),eu(t,e.next.queue,{},_n())}function f0(){return Ua(xu)}function k_(){return la().memoizedState}function z_(){return la().memoizedState}function $T(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=_n();t=Es(a);var n=Rs(e,t,a);n!==null&&(un(n,e,a),Ql(n,e,a)),e={cache:Qg()},t.payload=e;return}e=e.return}}function eA(t,e,a){var n=_n();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Tf(t)?G_(e,a):(a=Yg(t,e,a,n),a!==null&&(un(a,t,n),V_(a,e,n)))}function H_(t,e,a){var n=_n();eu(t,e,a,n)}function eu(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Tf(t))G_(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Mn(o,r))return _f(t,e,i,0),Vt===null&&vf(),!1}catch{}if(a=Yg(t,e,i,n),a!==null)return un(a,t,n),V_(a,e,n),!0}return!1}function h0(t,e,a,n){if(n={lane:2,revertLane:M0(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Tf(t)){if(e)throw Error(se(479))}else e=Yg(t,a,n,2),e!==null&&un(e,t,2)}function Tf(t){var e=t.alternate;return t===ut||e!==null&&e===ut}function G_(t,e){So=jd=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function V_(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Iv(t,a)}}var pu={readContext:Ua,use:Lf,useCallback:sa,useContext:sa,useEffect:sa,useImperativeHandle:sa,useLayoutEffect:sa,useInsertionEffect:sa,useMemo:sa,useReducer:sa,useRef:sa,useState:sa,useDebugValue:sa,useDeferredValue:sa,useTransition:sa,useSyncExternalStore:sa,useId:sa,useHostTransitionStatus:sa,useFormState:sa,useActionState:sa,useOptimistic:sa,useMemoCache:sa,useCacheRefresh:sa};pu.useEffectEvent=sa;var q_={readContext:Ua,use:Lf,useCallback:function(t,e){return Za().memoizedState=[t,e===void 0?null:e],t},useContext:Ua,useEffect:AS,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Dd(4194308,4,R_.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Dd(4194308,4,t,e)},useInsertionEffect:function(t,e){Dd(4,2,t,e)},useMemo:function(t,e){var a=Za();e=e===void 0?null:e;var n=t();if(br){bs(!0);try{t()}finally{bs(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Za();if(a!==void 0){var i=a(e);if(br){bs(!0);try{a(e)}finally{bs(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=eA.bind(null,ut,t),[n.memoizedState,t]},useRef:function(t){var e=Za();return t={current:t},e.memoizedState=t},useState:function(t){t=dg(t);var e=t.queue,a=H_.bind(null,ut,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:c0,useDeferredValue:function(t,e){var a=Za();return d0(a,t,e)},useTransition:function(){var t=dg(!1);return t=O_.bind(null,ut,t.queue,!0,!1),Za().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=ut,i=Za();if(Lt){if(a===void 0)throw Error(se(407));a=a()}else{if(a=e(),Vt===null)throw Error(se(349));(vt&127)!==0||x_(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,AS(S_.bind(null,n,s,t),[t]),n.flags|=2048,To(9,{destroy:void 0},y_.bind(null,n,s,a,e),null),a},useId:function(){var t=Za(),e=Vt.identifierPrefix;if(Lt){var a=mi,n=pi;a=(n&~(1<<32-vn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=$d++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=YT++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:f0,useFormState:LS,useActionState:LS,useOptimistic:function(t){var e=Za();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=h0.bind(null,ut,!0,a),a.dispatch=e,[t,e]},useMemoCache:o0,useCacheRefresh:function(){return Za().memoizedState=$T.bind(null,ut)},useEffectEvent:function(t){var e=Za(),a={impl:t};return e.memoizedState=a,function(){if((wt&2)!==0)throw Error(se(440));return a.impl.apply(void 0,arguments)}}},p0={readContext:Ua,use:Lf,useCallback:P_,useContext:Ua,useEffect:u0,useImperativeHandle:D_,useInsertionEffect:w_,useLayoutEffect:E_,useMemo:N_,useReducer:Rd,useRef:A_,useState:function(){return Rd(Xi)},useDebugValue:c0,useDeferredValue:function(t,e){var a=la();return U_(a,zt.memoizedState,t,e)},useTransition:function(){var t=Rd(Xi)[0],e=la().memoizedState;return[typeof t=="boolean"?t:Au(t),e]},useSyncExternalStore:g_,useId:k_,useHostTransitionStatus:f0,useFormState:CS,useActionState:CS,useOptimistic:function(t,e){var a=la();return M_(a,zt,t,e)},useMemoCache:o0,useCacheRefresh:z_};p0.useEffectEvent=I_;var W_={readContext:Ua,use:Lf,useCallback:P_,useContext:Ua,useEffect:u0,useImperativeHandle:D_,useInsertionEffect:w_,useLayoutEffect:E_,useMemo:N_,useReducer:_m,useRef:A_,useState:function(){return _m(Xi)},useDebugValue:c0,useDeferredValue:function(t,e){var a=la();return zt===null?d0(a,t,e):U_(a,zt.memoizedState,t,e)},useTransition:function(){var t=_m(Xi)[0],e=la().memoizedState;return[typeof t=="boolean"?t:Au(t),e]},useSyncExternalStore:g_,useId:k_,useHostTransitionStatus:f0,useFormState:TS,useActionState:TS,useOptimistic:function(t,e){var a=la();return zt!==null?M_(a,zt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:o0,useCacheRefresh:z_};W_.useEffectEvent=I_;function Mm(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Qt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var pg={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=_n(),i=Es(n);i.payload=e,a!=null&&(i.callback=a),e=Rs(t,i,n),e!==null&&(un(e,t,n),Ql(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=_n(),i=Es(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Rs(t,i,n),e!==null&&(un(e,t,n),Ql(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=_n(),n=Es(a);n.tag=2,e!=null&&(n.callback=e),e=Rs(t,n,a),e!==null&&(un(e,t,a),Ql(e,t,a))}};function IS(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!uu(a,n)||!uu(i,s):!0}function wS(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&pg.enqueueReplaceState(e,e.state,null)}function Lr(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Qt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function X_(t){Wd(t)}function Y_(t){console.error(t)}function Z_(t){Wd(t)}function ef(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function ES(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function mg(t,e,a){return a=Es(a),a.tag=3,a.payload={element:null},a.callback=function(){ef(t,e)},a}function K_(t){return t=Es(t),t.tag=3,t}function J_(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){ES(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){ES(e,a,n),typeof i!="function"&&(Ds===null?Ds=new Set([this]):Ds.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function tA(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&No(e,a,i,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:return Fn===null?rf():a.alternate===null&&ra===0&&(ra=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Kd?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Pm(t,n,i)),!1;case 22:return a.flags|=65536,n===Kd?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Pm(t,n,i)),!1}throw Error(se(435,a.tag))}return Pm(t,n,i),rf(),!1}if(Lt)return e=bn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==ag&&(t=Error(se(422),{cause:n}),du(On(t,a)))):(n!==ag&&(e=Error(se(423),{cause:n}),du(On(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=On(n,a),i=mg(t.stateNode,n,i),vm(t,i),ra!==4&&(ra=2)),!1;var s=Error(se(520),{cause:n});if(s=On(s,a),nu===null?nu=[s]:nu.push(s),ra!==4&&(ra=2),e===null)return!0;n=On(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=mg(a.stateNode,n,t),vm(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ds===null||!Ds.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=K_(i),J_(i,t,a,n),vm(a,i),!1}a=a.return}while(a!==null);return!1}var m0=Error(se(461)),fa=!1;function Da(t,e,a,n){e.child=t===null?c_(e,null,a,n):Mr(e,t.child,a,n)}function RS(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return _r(e),n=n0(t,e,a,r,s,i),o=i0(),t!==null&&!fa?(s0(t,e,i),Yi(t,e,i)):(Lt&&o&&Kg(e),e.flags|=1,Da(t,e,n,i),e.child)}function DS(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Zg(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,Q_(t,e,s,n,i)):(t=wd(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!g0(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:uu,a(r,n)&&t.ref===e.ref)return Yi(t,e,i)}return e.flags|=1,t=Hi(s,n),t.ref=e.ref,t.return=e,e.child=t}function Q_(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(uu(s,n)&&t.ref===e.ref)if(fa=!1,e.pendingProps=n=s,g0(t,i))(t.flags&131072)!==0&&(fa=!0);else return e.lanes=t.lanes,Yi(t,e,i)}return gg(t,e,a,n,i)}function j_(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return PS(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ed(e,s!==null?s.cachePool:null),s!==null?_S(e,s):ug(),h_(e);else return n=e.lanes=536870912,PS(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(Ed(e,s.cachePool),_S(e,s),_s(e),e.memoizedState=null):(t!==null&&Ed(e,null),ug(),_s(e));return Da(t,e,i,a),e.child}function Wl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function PS(t,e,a,n,i){var s=jg();return s=s===null?null:{parent:da._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&Ed(e,null),ug(),h_(e),t!==null&&No(t,e,n,!0),e.childLanes=i,null}function Pd(t,e){return e=tf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function NS(t,e,a){return Mr(e,t.child,null,a),t=Pd(e,e.pendingProps),t.flags|=2,mn(e),e.memoizedState=null,t}function aA(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Lt){if(n.mode==="hidden")return t=Pd(e,n),e.lanes=536870912,Wl(null,t);if(cg(e),(t=Jt)?(t=qM(t,Bn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Bs!==null?{id:pi,overflow:mi}:null,retryLane:536870912,hydrationErrors:null},a=n_(t),a.return=e,e.child=a,Na=e,Jt=null)):t=null,t===null)throw Fs(e);return e.lanes=536870912,null}return Pd(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(cg(e),i)if(e.flags&256)e.flags&=-257,e=NS(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(se(558));else if(fa||No(t,e,a,!1),i=(a&t.childLanes)!==0,fa||i){if(n=Vt,n!==null&&(r=wv(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,Ir(t,r),un(n,t,r),m0;rf(),e=NS(t,e,a)}else t=s.treeContext,Jt=kn(r.nextSibling),Na=e,Lt=!0,ws=null,Bn=!1,t!==null&&s_(e,t),e=Pd(e,n),e.flags|=4096;return e}return t=Hi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Nd(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(se(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function gg(t,e,a,n,i){return _r(e),a=n0(t,e,a,n,void 0,i),n=i0(),t!==null&&!fa?(s0(t,e,i),Yi(t,e,i)):(Lt&&n&&Kg(e),e.flags|=1,Da(t,e,a,i),e.child)}function US(t,e,a,n,i,s){return _r(e),e.updateQueue=null,a=m_(e,n,a,i),p_(t),n=i0(),t!==null&&!fa?(s0(t,e,s),Yi(t,e,s)):(Lt&&n&&Kg(e),e.flags|=1,Da(t,e,a,s),e.child)}function OS(t,e,a,n,i){if(_r(e),e.stateNode===null){var s=uo,r=a.contextType;typeof r=="object"&&r!==null&&(s=Ua(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=pg,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},e0(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?Ua(r):uo,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Mm(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&pg.enqueueReplaceState(s,s.state,null),$l(e,n,s,i),jl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Lr(a,o);s.props=l;var u=s.context,f=a.contextType;r=uo,typeof f=="object"&&f!==null&&(r=Ua(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&wS(e,s,n,r),ys=!1;var d=e.memoizedState;s.state=d,$l(e,n,s,i),jl(),u=e.memoizedState,o||d!==u||ys?(typeof p=="function"&&(Mm(e,a,p,n),u=e.memoizedState),(l=ys||IS(e,a,l,n,d,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,og(t,e),r=e.memoizedProps,f=Lr(a,r),s.props=f,p=e.pendingProps,d=s.context,u=a.contextType,l=uo,typeof u=="object"&&u!==null&&(l=Ua(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||d!==l)&&wS(e,s,n,l),ys=!1,d=e.memoizedState,s.state=d,$l(e,n,s,i),jl();var h=e.memoizedState;r!==p||d!==h||ys||t!==null&&t.dependencies!==null&&Zd(t.dependencies)?(typeof o=="function"&&(Mm(e,a,o,n),h=e.memoizedState),(f=ys||IS(e,a,f,n,d,h,l)||t!==null&&t.dependencies!==null&&Zd(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Nd(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Mr(e,t.child,null,i),e.child=Mr(e,null,a,i)):Da(t,e,a,i),e.memoizedState=s.state,t=e.child):t=Yi(t,e,i),t}function BS(t,e,a,n){return vr(),e.flags|=256,Da(t,e,a,n),e.child}var bm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Lm(t){return{baseLanes:t,cachePool:o_()}}function Cm(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=xn),t}function $_(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(oa.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Lt){if(i?vs(e):_s(e),(t=Jt)?(t=qM(t,Bn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Bs!==null?{id:pi,overflow:mi}:null,retryLane:536870912,hydrationErrors:null},a=n_(t),a.return=e,e.child=a,Na=e,Jt=null)):t=null,t===null)throw Fs(e);return Eg(t)?e.lanes=32:e.lanes=536870912,null}var o=n.children;return n=n.fallback,i?(_s(e),i=e.mode,o=tf({mode:"hidden",children:o},i),n=gr(n,i,a,null),o.return=e,n.return=e,o.sibling=n,e.child=o,n=e.child,n.memoizedState=Lm(a),n.childLanes=Cm(t,r,a),e.memoizedState=bm,Wl(null,n)):(vs(e),xg(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(vs(e),e.flags&=-257,e=Tm(t,e,a)):e.memoizedState!==null?(_s(e),e.child=t.child,e.flags|=128,e=null):(_s(e),o=n.fallback,i=e.mode,n=tf({mode:"visible",children:n.children},i),o=gr(o,i,a,null),o.flags|=2,n.return=e,o.return=e,n.sibling=o,e.child=n,Mr(e,t.child,null,a),n=e.child,n.memoizedState=Lm(a),n.childLanes=Cm(t,r,a),e.memoizedState=bm,e=Wl(null,n));else if(vs(e),Eg(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,n=Error(se(419)),n.stack="",n.digest=r,du({value:n,source:null,stack:null}),e=Tm(t,e,a)}else if(fa||No(t,e,a,!1),r=(a&t.childLanes)!==0,fa||r){if(r=Vt,r!==null&&(n=wv(r,a),n!==0&&n!==l.retryLane))throw l.retryLane=n,Ir(t,n),un(r,t,n),m0;wg(o)||rf(),e=Tm(t,e,a)}else wg(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,Jt=kn(o.nextSibling),Na=e,Lt=!0,ws=null,Bn=!1,t!==null&&s_(e,t),e=xg(e,n.children),e.flags|=4096);return e}return i?(_s(e),o=n.fallback,i=e.mode,l=t.child,u=l.sibling,n=Hi(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,u!==null?o=Hi(u,o):(o=gr(o,i,a,null),o.flags|=2),o.return=e,n.return=e,n.sibling=o,e.child=n,Wl(null,n),n=e.child,o=t.child.memoizedState,o===null?o=Lm(a):(i=o.cachePool,i!==null?(l=da._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=o_(),o={baseLanes:o.baseLanes|a,cachePool:i}),n.memoizedState=o,n.childLanes=Cm(t,r,a),e.memoizedState=bm,Wl(t.child,n)):(vs(e),a=t.child,t=a.sibling,a=Hi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function xg(t,e){return e=tf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function tf(t,e){return t=gn(22,t,null,e),t.lanes=0,t}function Tm(t,e,a){return Mr(e,t.child,null,a),t=xg(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function FS(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),ig(t.return,e,a)}function Am(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function eM(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=oa.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Yt(oa,r),Da(t,e,n,a),n=Lt?cu:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&FS(t,a,e);else if(t.tag===19)FS(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(a=e.child,i=null;a!==null;)t=a.alternate,t!==null&&Qd(t)===null&&(i=a),a=a.sibling;a=i,a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Am(e,!1,i,a,s,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Qd(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Am(e,!0,a,null,s,n);break;case"together":Am(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function Yi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),zs|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(No(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,a=Hi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Hi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function g0(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Zd(t)))}function nA(t,e,a){switch(e.tag){case 3:Hd(e,e.stateNode.containerInfo),Ss(e,da,t.memoizedState.cache),vr();break;case 27:case 5:Wm(e);break;case 4:Hd(e,e.stateNode.containerInfo);break;case 10:Ss(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,cg(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(vs(e),e.flags|=128,null):(a&e.child.childLanes)!==0?$_(t,e,a):(vs(e),t=Yi(t,e,a),t!==null?t.sibling:null);vs(e);break;case 19:var i=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(No(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return eM(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Yt(oa,oa.current),n)break;return null;case 22:return e.lanes=0,j_(t,e,a,e.pendingProps);case 24:Ss(e,da,t.memoizedState.cache)}return Yi(t,e,a)}function tM(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)fa=!0;else{if(!g0(t,a)&&(e.flags&128)===0)return fa=!1,nA(t,e,a);fa=(t.flags&131072)!==0}else fa=!1,Lt&&(e.flags&1048576)!==0&&i_(e,cu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=hr(e.elementType),e.type=t,typeof t=="function")Zg(t)?(n=Lr(t,n),e.tag=1,e=OS(null,e,t,n,a)):(e.tag=0,e=gg(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===Ng){e.tag=11,e=RS(null,e,t,n,a);break e}else if(i===Ug){e.tag=14,e=DS(null,e,t,n,a);break e}}throw e=Vm(t)||t,Error(se(306,e,""))}}return e;case 0:return gg(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Lr(n,e.pendingProps),OS(t,e,n,i,a);case 3:e:{if(Hd(e,e.stateNode.containerInfo),t===null)throw Error(se(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,og(t,e),$l(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Ss(e,da,n),n!==s.cache&&sg(e,[da],a,!0),jl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=BS(t,e,n,a);break e}else if(n!==i){i=On(Error(se(424)),e),du(i),e=BS(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Jt=kn(t.firstChild),Na=e,Lt=!0,ws=null,Bn=!0,a=c_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(vr(),n===i){e=Yi(t,e,a);break e}Da(t,e,n,a)}e=e.child}return e;case 26:return Nd(t,e),t===null?(a=rv(e.type,null,e.pendingProps,null))?e.memoizedState=a:Lt||(a=e.type,t=e.pendingProps,n=cf(Is.current).createElement(a),n[Pa]=e,n[cn]=t,Oa(n,a,t),ba(n),e.stateNode=n):e.memoizedState=rv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Wm(e),t===null&&Lt&&(n=e.stateNode=WM(e.type,e.pendingProps,Is.current),Na=e,Bn=!0,i=Jt,Gs(e.type)?(Rg=i,Jt=kn(n.firstChild)):Jt=i),Da(t,e,e.pendingProps.children,a),Nd(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Lt&&((i=n=Jt)&&(n=RA(n,e.type,e.pendingProps,Bn),n!==null?(e.stateNode=n,Na=e,Jt=kn(n.firstChild),Bn=!1,i=!0):i=!1),i||Fs(e)),Wm(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,Ag(i,s)?n=null:r!==null&&Ag(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=n0(t,e,ZT,null,null,a),xu._currentValue=i),Nd(t,e),Da(t,e,n,a),e.child;case 6:return t===null&&Lt&&((t=a=Jt)&&(a=DA(a,e.pendingProps,Bn),a!==null?(e.stateNode=a,Na=e,Jt=null,t=!0):t=!1),t||Fs(e)),null;case 13:return $_(t,e,a);case 4:return Hd(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Mr(e,null,n,a):Da(t,e,n,a),e.child;case 11:return RS(t,e,e.type,e.pendingProps,a);case 7:return Da(t,e,e.pendingProps,a),e.child;case 8:return Da(t,e,e.pendingProps.children,a),e.child;case 12:return Da(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Ss(e,e.type,n.value),Da(t,e,n.children,a),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,_r(e),i=Ua(i),n=n(i),e.flags|=1,Da(t,e,n,a),e.child;case 14:return DS(t,e,e.type,e.pendingProps,a);case 15:return Q_(t,e,e.type,e.pendingProps,a);case 19:return eM(t,e,a);case 31:return aA(t,e,a);case 22:return j_(t,e,a,e.pendingProps);case 24:return _r(e),n=Ua(da),t===null?(i=jg(),i===null&&(i=Vt,s=Qg(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},e0(e),Ss(e,da,i)):((t.lanes&a)!==0&&(og(t,e),$l(e,null,null,a),jl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Ss(e,da,n)):(n=s.cache,Ss(e,da,n),n!==i.cache&&sg(e,[da],a,!0))),Da(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(se(156,e.tag))}function Di(t){t.flags|=4}function Im(t,e,a,n,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(CM())t.flags|=8192;else throw yr=Kd,$g}else t.flags&=-16777217}function kS(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ZM(e))if(CM())t.flags|=8192;else throw yr=Kd,$g}function yd(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Tv():536870912,t.lanes|=e,Ao|=e)}function Fl(t,e){if(!Lt)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function Kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function iA(t,e,a){var n=e.pendingProps;switch(Jg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(e),null;case 1:return Kt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Gi(da),_o(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Qr(e)?Di(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Sm())),Kt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(Di(e),s!==null?(Kt(e),kS(e,s)):(Kt(e),Im(e,i,null,n,a))):s?s!==t.memoizedState?(Di(e),Kt(e),kS(e,s)):(Kt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Di(e),Kt(e),Im(e,i,t,n,a)),null;case 27:if(Gd(e),a=Is.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Di(e);else{if(!n){if(e.stateNode===null)throw Error(se(166));return Kt(e),null}t=xi.current,Qr(e)?pS(e,t):(t=WM(i,n,a),e.stateNode=t,Di(e))}return Kt(e),null;case 5:if(Gd(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Di(e);else{if(!n){if(e.stateNode===null)throw Error(se(166));return Kt(e),null}if(s=xi.current,Qr(e))pS(e,s);else{var r=cf(Is.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[Pa]=e,s[cn]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Oa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Di(e)}}return Kt(e),Im(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Di(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(se(166));if(t=Is.current,Qr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=Na,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[Pa]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||HM(t.nodeValue,a)),t||Fs(e,!0)}else t=cf(t).createTextNode(n),t[Pa]=e,e.stateNode=t}return Kt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Qr(e),a!==null){if(t===null){if(!n)throw Error(se(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(557));t[Pa]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Kt(e),t=!1}else a=Sm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(mn(e),e):(mn(e),null);if((e.flags&128)!==0)throw Error(se(558))}return Kt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Qr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(se(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(se(317));i[Pa]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Kt(e),i=!1}else i=Sm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(mn(e),e):(mn(e),null)}return mn(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),yd(e,e.updateQueue),Kt(e),null);case 4:return _o(),t===null&&b0(e.stateNode.containerInfo),Kt(e),null;case 10:return Gi(e.type),Kt(e),null;case 19:if(La(oa),n=e.memoizedState,n===null)return Kt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)Fl(n,!1);else{if(ra!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Qd(t),s!==null){for(e.flags|=128,Fl(n,!1),t=s.updateQueue,e.updateQueue=t,yd(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)a_(a,t),a=a.sibling;return Yt(oa,oa.current&1|2),Lt&&Oi(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&yn()>nf&&(e.flags|=128,i=!0,Fl(n,!1),e.lanes=4194304)}else{if(!i)if(t=Qd(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,yd(e,t),Fl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!Lt)return Kt(e),null}else 2*yn()-n.renderingStartTime>nf&&a!==536870912&&(e.flags|=128,i=!0,Fl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=yn(),t.sibling=null,a=oa.current,Yt(oa,i?a&1|2:a&1),Lt&&Oi(e,n.treeForkCount),t):(Kt(e),null);case 22:case 23:return mn(e),t0(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Kt(e),e.subtreeFlags&6&&(e.flags|=8192)):Kt(e),a=e.updateQueue,a!==null&&yd(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&La(xr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Gi(da),Kt(e),null;case 25:return null;case 30:return null}throw Error(se(156,e.tag))}function sA(t,e){switch(Jg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Gi(da),_o(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Gd(e),null;case 31:if(e.memoizedState!==null){if(mn(e),e.alternate===null)throw Error(se(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(mn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return La(oa),null;case 4:return _o(),null;case 10:return Gi(e.type),null;case 22:case 23:return mn(e),t0(),t!==null&&La(xr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Gi(da),null;case 25:return null;default:return null}}function aM(t,e){switch(Jg(e),e.tag){case 3:Gi(da),_o();break;case 26:case 27:case 5:Gd(e);break;case 4:_o();break;case 31:e.memoizedState!==null&&mn(e);break;case 13:mn(e);break;case 19:La(oa);break;case 10:Gi(e.type);break;case 22:case 23:mn(e),t0(),t!==null&&La(xr);break;case 24:Gi(da)}}function Iu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){Bt(e,e.return,o)}}function ks(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){Bt(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){Bt(e,e.return,f)}}function nM(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{f_(e,a)}catch(n){Bt(t,t.return,n)}}}function iM(t,e,a){a.props=Lr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){Bt(t,e,n)}}function tu(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(i){Bt(t,e,i)}}function gi(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){Bt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Bt(t,e,i)}else a.current=null}function sM(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){Bt(t,t.return,i)}}function wm(t,e,a){try{var n=t.stateNode;CA(n,t.type,a,e),n[cn]=e}catch(i){Bt(t,t.return,i)}}function rM(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Gs(t.type)||t.tag===4}function Em(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rM(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Gs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function yg(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ki));else if(n!==4&&(n===27&&Gs(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(yg(t,e,a),t=t.sibling;t!==null;)yg(t,e,a),t=t.sibling}function af(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&Gs(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(af(t,e,a),t=t.sibling;t!==null;)af(t,e,a),t=t.sibling}function oM(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Oa(e,n,a),e[Pa]=t,e[cn]=a}catch(s){Bt(t,t.return,s)}}var Bi=!1,ca=!1,Rm=!1,zS=typeof WeakSet=="function"?WeakSet:Set,Ma=null;function rA(t,e){if(t=t.containerInfo,Cg=pf,t=Zv(t),Wg(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var r=0,o=-1,l=-1,u=0,f=0,p=t,d=null;t:for(;;){for(var h;p!==a||i!==0&&p.nodeType!==3||(o=r+i),p!==s||n!==0&&p.nodeType!==3||(l=r+n),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)d=p,p=h;for(;;){if(p===t)break t;if(d===a&&++u===i&&(o=r),d===s&&++f===n&&(l=r),(h=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=h}a=o===-1||l===-1?null:{start:o,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(Tg={focusedElem:t,selectionRange:a},pf=!1,Ma=e;Ma!==null;)if(e=Ma,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ma=t;else for(;Ma!==null;){switch(e=Ma,s=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)i=t[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&s!==null){t=void 0,a=e,i=s.memoizedProps,s=s.memoizedState,n=a.stateNode;try{var y=Lr(a.type,i);t=n.getSnapshotBeforeUpdate(y,s),n.__reactInternalSnapshotBeforeUpdate=t}catch(v){Bt(a,a.return,v)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Ig(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ig(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(se(163))}if(t=e.sibling,t!==null){t.return=e.return,Ma=t;break}Ma=e.return}}function lM(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ni(t,a),n&4&&Iu(5,a);break;case 1:if(Ni(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){Bt(a,a.return,r)}else{var i=Lr(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Bt(a,a.return,r)}}n&64&&nM(a),n&512&&tu(a,a.return);break;case 3:if(Ni(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{f_(t,e)}catch(r){Bt(a,a.return,r)}}break;case 27:e===null&&n&4&&oM(a);case 26:case 5:Ni(t,a),e===null&&n&4&&sM(a),n&512&&tu(a,a.return);break;case 12:Ni(t,a);break;case 31:Ni(t,a),n&4&&dM(t,a);break;case 13:Ni(t,a),n&4&&fM(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=mA.bind(null,a),PA(t,a))));break;case 22:if(n=a.memoizedState!==null||Bi,!n){e=e!==null&&e.memoizedState!==null||ca,i=Bi;var s=ca;Bi=n,(ca=e)&&!s?Ui(t,a,(a.subtreeFlags&8772)!==0):Ni(t,a),Bi=i,ca=s}break;case 30:break;default:Ni(t,a)}}function uM(t){var e=t.alternate;e!==null&&(t.alternate=null,uM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&kg(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ea=null,on=!1;function Pi(t,e,a){for(a=a.child;a!==null;)cM(t,e,a),a=a.sibling}function cM(t,e,a){if(Sn&&typeof Sn.onCommitFiberUnmount=="function")try{Sn.onCommitFiberUnmount(_u,a)}catch{}switch(a.tag){case 26:ca||gi(a,e),Pi(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ca||gi(a,e);var n=ea,i=on;Gs(a.type)&&(ea=a.stateNode,on=!1),Pi(t,e,a),su(a.stateNode),ea=n,on=i;break;case 5:ca||gi(a,e);case 6:if(n=ea,i=on,ea=null,Pi(t,e,a),ea=n,on=i,ea!==null)if(on)try{(ea.nodeType===9?ea.body:ea.nodeName==="HTML"?ea.ownerDocument.body:ea).removeChild(a.stateNode)}catch(s){Bt(a,e,s)}else try{ea.removeChild(a.stateNode)}catch(s){Bt(a,e,s)}break;case 18:ea!==null&&(on?(t=ea,tv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ro(t)):tv(ea,a.stateNode));break;case 4:n=ea,i=on,ea=a.stateNode.containerInfo,on=!0,Pi(t,e,a),ea=n,on=i;break;case 0:case 11:case 14:case 15:ks(2,a,e),ca||ks(4,a,e),Pi(t,e,a);break;case 1:ca||(gi(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&iM(a,e,n)),Pi(t,e,a);break;case 21:Pi(t,e,a);break;case 22:ca=(n=ca)||a.memoizedState!==null,Pi(t,e,a),ca=n;break;default:Pi(t,e,a)}}function dM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ro(t)}catch(a){Bt(e,e.return,a)}}}function fM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ro(t)}catch(a){Bt(e,e.return,a)}}function oA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new zS),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new zS),e;default:throw Error(se(435,t.tag))}}function Sd(t,e){var a=oA(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=gA.bind(null,t,n);n.then(i,i)}})}function sn(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(Gs(o.type)){ea=o.stateNode,on=!1;break e}break;case 5:ea=o.stateNode,on=!1;break e;case 3:case 4:ea=o.stateNode.containerInfo,on=!0;break e}o=o.return}if(ea===null)throw Error(se(160));cM(s,r,i),ea=null,on=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)hM(e,t),e=e.sibling}var Qn=null;function hM(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:sn(e,t),rn(t),n&4&&(ks(3,t,t.return),Iu(3,t),ks(5,t,t.return));break;case 1:sn(e,t),rn(t),n&512&&(ca||a===null||gi(a,a.return)),n&64&&Bi&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=Qn;if(sn(e,t),rn(t),n&512&&(ca||a===null||gi(a,a.return)),n&4){var s=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){e:{n=t.type,a=t.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[Lu]||s[Pa]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),Oa(s,n,a),s[Pa]=t,ba(s),n=s;break e;case"link":var r=lv("link","href",i).get(n+(a.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(o,1);break t}}s=i.createElement(n),Oa(s,n,a),i.head.appendChild(s);break;case"meta":if(r=lv("meta","content",i).get(n+(a.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(o,1);break t}}s=i.createElement(n),Oa(s,n,a),i.head.appendChild(s);break;default:throw Error(se(468,n))}s[Pa]=t,ba(s),n=s}t.stateNode=n}else uv(i,t.type,t.stateNode);else t.stateNode=ov(i,n,t.memoizedProps);else s!==n?(s===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):s.count--,n===null?uv(i,t.type,t.stateNode):ov(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&wm(t,t.memoizedProps,a.memoizedProps)}break;case 27:sn(e,t),rn(t),n&512&&(ca||a===null||gi(a,a.return)),a!==null&&n&4&&wm(t,t.memoizedProps,a.memoizedProps);break;case 5:if(sn(e,t),rn(t),n&512&&(ca||a===null||gi(a,a.return)),t.flags&32){i=t.stateNode;try{bo(i,"")}catch(y){Bt(t,t.return,y)}}n&4&&t.stateNode!=null&&(i=t.memoizedProps,wm(t,i,a!==null?a.memoizedProps:i)),n&1024&&(Rm=!0);break;case 6:if(sn(e,t),rn(t),n&4){if(t.stateNode===null)throw Error(se(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(y){Bt(t,t.return,y)}}break;case 3:if(Bd=null,i=Qn,Qn=df(e.containerInfo),sn(e,t),Qn=i,rn(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Ro(e.containerInfo)}catch(y){Bt(t,t.return,y)}Rm&&(Rm=!1,pM(t));break;case 4:n=Qn,Qn=df(t.stateNode.containerInfo),sn(e,t),rn(t),Qn=n;break;case 12:sn(e,t),rn(t);break;case 31:sn(e,t),rn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sd(t,n)));break;case 13:sn(e,t),rn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Af=yn()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sd(t,n)));break;case 22:i=t.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=Bi,f=ca;if(Bi=u||i,ca=f||l,sn(e,t),ca=f,Bi=u,rn(t),n&8192)e:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(a===null||l||Bi||ca||pr(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){l=a=e;try{if(s=l.stateNode,i)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,d=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(y){Bt(l,l.return,y)}}}else if(e.tag===6){if(a===null){l=e;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(y){Bt(l,l.return,y)}}}else if(e.tag===18){if(a===null){l=e;try{var h=l.stateNode;i?av(h,!0):av(l.stateNode,!1)}catch(y){Bt(l,l.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Sd(t,a))));break;case 19:sn(e,t),rn(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sd(t,n)));break;case 30:break;case 21:break;default:sn(e,t),rn(t)}}function rn(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(rM(n)){a=n;break}n=n.return}if(a==null)throw Error(se(160));switch(a.tag){case 27:var i=a.stateNode,s=Em(t);af(t,s,i);break;case 5:var r=a.stateNode;a.flags&32&&(bo(r,""),a.flags&=-33);var o=Em(t);af(t,o,r);break;case 3:case 4:var l=a.stateNode.containerInfo,u=Em(t);yg(t,u,l);break;default:throw Error(se(161))}}catch(f){Bt(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function pM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;pM(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ni(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)lM(t,e.alternate,e),e=e.sibling}function pr(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ks(4,e,e.return),pr(e);break;case 1:gi(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&iM(e,e.return,a),pr(e);break;case 27:su(e.stateNode);case 26:case 5:gi(e,e.return),pr(e);break;case 22:e.memoizedState===null&&pr(e);break;case 30:pr(e);break;default:pr(e)}t=t.sibling}}function Ui(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Ui(i,s,a),Iu(4,s);break;case 1:if(Ui(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){Bt(n,n.return,u)}if(n=s,i=n.updateQueue,i!==null){var o=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)d_(l[i],o)}catch(u){Bt(n,n.return,u)}}a&&r&64&&nM(s),tu(s,s.return);break;case 27:oM(s);case 26:case 5:Ui(i,s,a),a&&n===null&&r&4&&sM(s),tu(s,s.return);break;case 12:Ui(i,s,a);break;case 31:Ui(i,s,a),a&&r&4&&dM(i,s);break;case 13:Ui(i,s,a),a&&r&4&&fM(i,s);break;case 22:s.memoizedState===null&&Ui(i,s,a),tu(s,s.return);break;case 30:break;default:Ui(i,s,a)}e=e.sibling}}function x0(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Tu(a))}function y0(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Tu(t))}function Jn(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)mM(t,e,a,n),e=e.sibling}function mM(t,e,a,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:Jn(t,e,a,n),i&2048&&Iu(9,e);break;case 1:Jn(t,e,a,n);break;case 3:Jn(t,e,a,n),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Tu(t)));break;case 12:if(i&2048){Jn(t,e,a,n),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){Bt(e,e.return,l)}}else Jn(t,e,a,n);break;case 31:Jn(t,e,a,n);break;case 13:Jn(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?Jn(t,e,a,n):au(t,e):s._visibility&2?Jn(t,e,a,n):(s._visibility|=2,$r(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&x0(r,e);break;case 24:Jn(t,e,a,n),i&2048&&y0(e.alternate,e);break;default:Jn(t,e,a,n)}}function $r(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:$r(s,r,o,l,i),Iu(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?$r(s,r,o,l,i):au(s,r):(f._visibility|=2,$r(s,r,o,l,i)),i&&u&2048&&x0(r.alternate,r);break;case 24:$r(s,r,o,l,i),i&&u&2048&&y0(r.alternate,r);break;default:$r(s,r,o,l,i)}e=e.sibling}}function au(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:au(a,n),i&2048&&x0(n.alternate,n);break;case 24:au(a,n),i&2048&&y0(n.alternate,n);break;default:au(a,n)}e=e.sibling}}var Xl=8192;function jr(t,e,a){if(t.subtreeFlags&Xl)for(t=t.child;t!==null;)gM(t,e,a),t=t.sibling}function gM(t,e,a){switch(t.tag){case 26:jr(t,e,a),t.flags&Xl&&t.memoizedState!==null&&WA(a,Qn,t.memoizedState,t.memoizedProps);break;case 5:jr(t,e,a);break;case 3:case 4:var n=Qn;Qn=df(t.stateNode.containerInfo),jr(t,e,a),Qn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Xl,Xl=16777216,jr(t,e,a),Xl=n):jr(t,e,a));break;default:jr(t,e,a)}}function xM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function kl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ma=n,SM(n,t)}xM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)yM(t),t=t.sibling}function yM(t){switch(t.tag){case 0:case 11:case 15:kl(t),t.flags&2048&&ks(9,t,t.return);break;case 3:kl(t);break;case 12:kl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ud(t)):kl(t);break;default:kl(t)}}function Ud(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Ma=n,SM(n,t)}xM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ks(8,e,e.return),Ud(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Ud(e));break;default:Ud(e)}t=t.sibling}}function SM(t,e){for(;Ma!==null;){var a=Ma;switch(a.tag){case 0:case 11:case 15:ks(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Tu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ma=n;else e:for(a=t;Ma!==null;){n=Ma;var i=n.sibling,s=n.return;if(uM(n),n===a){Ma=null;break e}if(i!==null){i.return=s,Ma=i;break e}Ma=s}}}var lA={getCacheForType:function(t){var e=Ua(da),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Ua(da).controller.signal}},uA=typeof WeakMap=="function"?WeakMap:Map,wt=0,Vt=null,St=null,vt=0,Ot=0,pn=null,Cs=!1,Oo=!1,S0=!1,Zi=0,ra=0,zs=0,Sr=0,v0=0,xn=0,Ao=0,nu=null,ln=null,Sg=!1,Af=0,vM=0,nf=1/0,sf=null,Ds=null,ma=0,Ps=null,Io=null,Vi=0,vg=0,_g=null,_M=null,iu=0,Mg=null;function _n(){return(wt&2)!==0&&vt!==0?vt&-vt:Je.T!==null?M0():Ev()}function MM(){if(xn===0)if((vt&536870912)===0||Lt){var t=ud;ud<<=1,(ud&3932160)===0&&(ud=262144),xn=t}else xn=536870912;return t=bn.current,t!==null&&(t.flags|=32),xn}function un(t,e,a){(t===Vt&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)&&(wo(t,0),Ts(t,vt,xn,!1)),bu(t,a),((wt&2)===0||t!==Vt)&&(t===Vt&&((wt&2)===0&&(Sr|=a),ra===4&&Ts(t,vt,xn,!1)),Si(t))}function bM(t,e,a){if((wt&6)!==0)throw Error(se(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Mu(t,e),i=n?fA(t,e):Dm(t,e,!0),s=n;do{if(i===0){Oo&&!n&&Ts(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!cA(a)){i=Dm(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=nu;var l=o.current.memoizedState.isDehydrated;if(l&&(wo(o,r).flags|=256),r=Dm(o,r,!1),r!==2){if(S0&&!l){o.errorRecoveryDisabledLanes|=s,Sr|=s,i=4;break e}s=ln,ln=i,s!==null&&(ln===null?ln=s:ln.push.apply(ln,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){wo(t,0),Ts(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(se(345));case 4:if((e&4194048)!==e)break;case 6:Ts(n,e,xn,!Cs);break e;case 2:ln=null;break;case 3:case 5:break;default:throw Error(se(329))}if((e&62914560)===e&&(i=Af+300-yn(),10<i)){if(Ts(n,e,xn,!Cs),gf(n,0,!0)!==0)break e;Vi=e,n.timeoutHandle=VM(HS.bind(null,n,a,ln,sf,Sg,e,xn,Sr,Ao,Cs,s,"Throttled",-0,0),i);break e}HS(n,a,ln,sf,Sg,e,xn,Sr,Ao,Cs,s,null,-0,0)}}break}while(!0);Si(t)}function HS(t,e,a,n,i,s,r,o,l,u,f,p,d,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},gM(e,s,p);var y=(s&62914560)===s?Af-yn():(s&4194048)===s?vM-yn():0;if(y=XA(p,y),y!==null){Vi=s,t.cancelPendingCommit=y(VS.bind(null,t,e,s,a,n,i,r,o,l,f,p,null,d,h)),Ts(t,s,r,!u);return}}VS(t,e,s,a,n,i,r,o,l)}function cA(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Mn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ts(t,e,a,n){e&=~v0,e&=~Sr,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-vn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&Av(t,a,e)}function If(){return(wt&6)===0?(wu(0,!1),!1):!0}function _0(){if(St!==null){if(Ot===0)var t=St.return;else t=St,zi=wr=null,r0(t),yo=null,fu=0,t=St;for(;t!==null;)aM(t.alternate,t),t=t.return;St=null}}function wo(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,IA(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Vi=0,_0(),Vt=t,St=a=Hi(t.current,null),vt=e,Ot=0,pn=null,Cs=!1,Oo=Mu(t,e),S0=!1,Ao=xn=v0=Sr=zs=ra=0,ln=nu=null,Sg=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-vn(n),s=1<<i;e|=t[i],n&=~s}return Zi=e,vf(),a}function LM(t,e){ut=null,Je.H=pu,e===Uo||e===Mf?(e=SS(),Ot=3):e===$g?(e=SS(),Ot=4):Ot=e===m0?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,pn=e,St===null&&(ra=1,ef(t,On(e,t.current)))}function CM(){var t=bn.current;return t===null?!0:(vt&4194048)===vt?Fn===null:(vt&62914560)===vt||(vt&536870912)!==0?t===Fn:!1}function TM(){var t=Je.H;return Je.H=pu,t===null?pu:t}function AM(){var t=Je.A;return Je.A=lA,t}function rf(){ra=4,Cs||(vt&4194048)!==vt&&bn.current!==null||(Oo=!0),(zs&134217727)===0&&(Sr&134217727)===0||Vt===null||Ts(Vt,vt,xn,!1)}function Dm(t,e,a){var n=wt;wt|=2;var i=TM(),s=AM();(Vt!==t||vt!==e)&&(sf=null,wo(t,e)),e=!1;var r=ra;e:do try{if(Ot!==0&&St!==null){var o=St,l=pn;switch(Ot){case 8:_0(),r=6;break e;case 3:case 2:case 9:case 6:bn.current===null&&(e=!0);var u=Ot;if(Ot=0,pn=null,ho(t,o,l,u),a&&Oo){r=0;break e}break;default:u=Ot,Ot=0,pn=null,ho(t,o,l,u)}}dA(),r=ra;break}catch(f){LM(t,f)}while(!0);return e&&t.shellSuspendCounter++,zi=wr=null,wt=n,Je.H=i,Je.A=s,St===null&&(Vt=null,vt=0,vf()),r}function dA(){for(;St!==null;)IM(St)}function fA(t,e){var a=wt;wt|=2;var n=TM(),i=AM();Vt!==t||vt!==e?(sf=null,nf=yn()+500,wo(t,e)):Oo=Mu(t,e);e:do try{if(Ot!==0&&St!==null){e=St;var s=pn;t:switch(Ot){case 1:Ot=0,pn=null,ho(t,e,s,1);break;case 2:case 9:if(yS(s)){Ot=0,pn=null,GS(e);break}e=function(){Ot!==2&&Ot!==9||Vt!==t||(Ot=7),Si(t)},s.then(e,e);break e;case 3:Ot=7;break e;case 4:Ot=5;break e;case 7:yS(s)?(Ot=0,pn=null,GS(e)):(Ot=0,pn=null,ho(t,e,s,7));break;case 5:var r=null;switch(St.tag){case 26:r=St.memoizedState;case 5:case 27:var o=St;if(r?ZM(r):o.stateNode.complete){Ot=0,pn=null;var l=o.sibling;if(l!==null)St=l;else{var u=o.return;u!==null?(St=u,wf(u)):St=null}break t}}Ot=0,pn=null,ho(t,e,s,5);break;case 6:Ot=0,pn=null,ho(t,e,s,6);break;case 8:_0(),ra=6;break e;default:throw Error(se(462))}}hA();break}catch(f){LM(t,f)}while(!0);return zi=wr=null,Je.H=n,Je.A=i,wt=a,St!==null?0:(Vt=null,vt=0,vf(),ra)}function hA(){for(;St!==null&&!O1();)IM(St)}function IM(t){var e=tM(t.alternate,t,Zi);t.memoizedProps=t.pendingProps,e===null?wf(t):St=e}function GS(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=US(a,e,e.pendingProps,e.type,void 0,vt);break;case 11:e=US(a,e,e.pendingProps,e.type.render,e.ref,vt);break;case 5:r0(e);default:aM(a,e),e=St=a_(e,Zi),e=tM(a,e,Zi)}t.memoizedProps=t.pendingProps,e===null?wf(t):St=e}function ho(t,e,a,n){zi=wr=null,r0(e),yo=null,fu=0;var i=e.return;try{if(tA(t,i,e,a,vt)){ra=1,ef(t,On(a,t.current)),St=null;return}}catch(s){if(i!==null)throw St=i,s;ra=1,ef(t,On(a,t.current)),St=null;return}e.flags&32768?(Lt||n===1?t=!0:Oo||(vt&536870912)!==0?t=!1:(Cs=t=!0,(n===2||n===9||n===3||n===6)&&(n=bn.current,n!==null&&n.tag===13&&(n.flags|=16384))),wM(e,t)):wf(e)}function wf(t){var e=t;do{if((e.flags&32768)!==0){wM(e,Cs);return}t=e.return;var a=iA(e.alternate,e,Zi);if(a!==null){St=a;return}if(e=e.sibling,e!==null){St=e;return}St=e=t}while(e!==null);ra===0&&(ra=5)}function wM(t,e){do{var a=sA(t.alternate,t);if(a!==null){a.flags&=32767,St=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){St=t;return}St=t=a}while(t!==null);ra=6,St=null}function VS(t,e,a,n,i,s,r,o,l){t.cancelPendingCommit=null;do Ef();while(ma!==0);if((wt&6)!==0)throw Error(se(327));if(e!==null){if(e===t.current)throw Error(se(177));if(s=e.lanes|e.childLanes,s|=Xg,X1(t,a,s,r,o,l),t===Vt&&(St=Vt=null,vt=0),Io=e,Ps=t,Vi=a,vg=s,_g=i,_M=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,xA(Vd,function(){return NM(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Je.T,Je.T=null,i=Et.p,Et.p=2,r=wt,wt|=4;try{rA(t,e,a)}finally{wt=r,Et.p=i,Je.T=n}}ma=1,EM(),RM(),DM()}}function EM(){if(ma===1){ma=0;var t=Ps,e=Io,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=Je.T,Je.T=null;var n=Et.p;Et.p=2;var i=wt;wt|=4;try{hM(e,t);var s=Tg,r=Zv(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&Yv(o.ownerDocument.documentElement,o)){if(l!==null&&Wg(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),y=o.textContent.length,v=Math.min(l.start,y),m=l.end===void 0?v:Math.min(l.end,y);!h.extend&&v>m&&(r=m,m=v,v=r);var c=dS(o,v),g=dS(o,m);if(c&&g&&(h.rangeCount!==1||h.anchorNode!==c.node||h.anchorOffset!==c.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var S=p.createRange();S.setStart(c.node,c.offset),h.removeAllRanges(),v>m?(h.addRange(S),h.extend(g.node,g.offset)):(S.setEnd(g.node,g.offset),h.addRange(S))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var _=p[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}pf=!!Cg,Tg=Cg=null}finally{wt=i,Et.p=n,Je.T=a}}t.current=e,ma=2}}function RM(){if(ma===2){ma=0;var t=Ps,e=Io,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Je.T,Je.T=null;var n=Et.p;Et.p=2;var i=wt;wt|=4;try{lM(t,e.alternate,e)}finally{wt=i,Et.p=n,Je.T=a}}ma=3}}function DM(){if(ma===4||ma===3){ma=0,B1();var t=Ps,e=Io,a=Vi,n=_M;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ma=5:(ma=0,Io=Ps=null,PM(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(Ds=null),Fg(a),e=e.stateNode,Sn&&typeof Sn.onCommitFiberRoot=="function")try{Sn.onCommitFiberRoot(_u,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=Je.T,i=Et.p,Et.p=2,Je.T=null;try{for(var s=t.onRecoverableError,r=0;r<n.length;r++){var o=n[r];s(o.value,{componentStack:o.stack})}}finally{Je.T=e,Et.p=i}}(Vi&3)!==0&&Ef(),Si(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===Mg?iu++:(iu=0,Mg=t):iu=0,wu(0,!1)}}function PM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Tu(e)))}function Ef(){return EM(),RM(),DM(),NM()}function NM(){if(ma!==5)return!1;var t=Ps,e=vg;vg=0;var a=Fg(Vi),n=Je.T,i=Et.p;try{Et.p=32>a?32:a,Je.T=null,a=_g,_g=null;var s=Ps,r=Vi;if(ma=0,Io=Ps=null,Vi=0,(wt&6)!==0)throw Error(se(331));var o=wt;if(wt|=4,yM(s.current),mM(s,s.current,r,a),wt=o,wu(0,!1),Sn&&typeof Sn.onPostCommitFiberRoot=="function")try{Sn.onPostCommitFiberRoot(_u,s)}catch{}return!0}finally{Et.p=i,Je.T=n,PM(t,e)}}function qS(t,e,a){e=On(a,e),e=mg(t.stateNode,e,2),t=Rs(t,e,2),t!==null&&(bu(t,2),Si(t))}function Bt(t,e,a){if(t.tag===3)qS(t,t,a);else for(;e!==null;){if(e.tag===3){qS(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ds===null||!Ds.has(n))){t=On(a,t),a=K_(2),n=Rs(e,a,2),n!==null&&(J_(a,n,e,t),bu(n,2),Si(n));break}}e=e.return}}function Pm(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new uA;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(S0=!0,i.add(a),t=pA.bind(null,t,e,a),e.then(t,t))}function pA(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Vt===t&&(vt&a)===a&&(ra===4||ra===3&&(vt&62914560)===vt&&300>yn()-Af?(wt&2)===0&&wo(t,0):v0|=a,Ao===vt&&(Ao=0)),Si(t)}function UM(t,e){e===0&&(e=Tv()),t=Ir(t,e),t!==null&&(bu(t,e),Si(t))}function mA(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),UM(t,a)}function gA(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(se(314))}n!==null&&n.delete(e),UM(t,a)}function xA(t,e){return Og(t,e)}var of=null,eo=null,bg=!1,lf=!1,Nm=!1,As=0;function Si(t){t!==eo&&t.next===null&&(eo===null?of=eo=t:eo=eo.next=t),lf=!0,bg||(bg=!0,SA())}function wu(t,e){if(!Nm&&lf){Nm=!0;do for(var a=!1,n=of;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-vn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,WS(n,s))}else s=vt,s=gf(n,n===Vt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||Mu(n,s)||(a=!0,WS(n,s));n=n.next}while(a);Nm=!1}}function yA(){OM()}function OM(){lf=bg=!1;var t=0;As!==0&&AA()&&(t=As);for(var e=yn(),a=null,n=of;n!==null;){var i=n.next,s=BM(n,e);s===0?(n.next=null,a===null?of=i:a.next=i,i===null&&(eo=a)):(a=n,(t!==0||(s&3)!==0)&&(lf=!0)),n=i}ma!==0&&ma!==5||wu(t,!1),As!==0&&(As=0)}function BM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-vn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=W1(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Vt,a=vt,a=gf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&um(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Mu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&um(n),Fg(a)){case 2:case 8:a=Lv;break;case 32:a=Vd;break;case 268435456:a=Cv;break;default:a=Vd}return n=FM.bind(null,t),a=Og(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&um(n),t.callbackPriority=2,t.callbackNode=null,2}function FM(t,e){if(ma!==0&&ma!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ef()&&t.callbackNode!==a)return null;var n=vt;return n=gf(t,t===Vt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(bM(t,n,e),BM(t,yn()),t.callbackNode!=null&&t.callbackNode===a?FM.bind(null,t):null)}function WS(t,e){if(Ef())return null;bM(t,e,!0)}function SA(){wA(function(){(wt&6)!==0?Og(bv,yA):OM()})}function M0(){if(As===0){var t=Lo;t===0&&(t=ld,ld<<=1,(ld&261888)===0&&(ld=256)),As=t}return As}function XS(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Td(""+t)}function YS(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function vA(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=XS((i[cn]||null).action),r=n.submitter;r&&(e=(e=r[cn]||null)?XS(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new xf("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(As!==0){var l=r?YS(i,r):new FormData(i);hg(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?YS(i,r):new FormData(i),hg(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(vd=0;vd<tg.length;vd++)_d=tg[vd],ZS=_d.toLowerCase(),KS=_d[0].toUpperCase()+_d.slice(1),jn(ZS,"on"+KS);var _d,ZS,KS,vd;jn(Jv,"onAnimationEnd");jn(Qv,"onAnimationIteration");jn(jv,"onAnimationStart");jn("dblclick","onDoubleClick");jn("focusin","onFocus");jn("focusout","onBlur");jn(FT,"onTransitionRun");jn(kT,"onTransitionStart");jn(zT,"onTransitionCancel");jn($v,"onTransitionEnd");Mo("onMouseEnter",["mouseout","mouseover"]);Mo("onMouseLeave",["mouseout","mouseover"]);Mo("onPointerEnter",["pointerout","pointerover"]);Mo("onPointerLeave",["pointerout","pointerover"]);Cr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_A=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mu));function kM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Wd(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){Wd(f)}i.currentTarget=null,s=l}}}}function yt(t,e){var a=e[Ym];a===void 0&&(a=e[Ym]=new Set);var n=t+"__bubble";a.has(n)||(zM(e,t,2,!1),a.add(n))}function Um(t,e,a){var n=0;e&&(n|=4),zM(a,t,n,e)}var Md="_reactListening"+Math.random().toString(36).slice(2);function b0(t){if(!t[Md]){t[Md]=!0,Rv.forEach(function(a){a!=="selectionchange"&&(_A.has(a)||Um(a,!1,t),Um(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Md]||(e[Md]=!0,Um("selectionchange",!1,e))}}function zM(t,e,a,n){switch($M(e)){case 2:var i=KA;break;case 8:i=JA;break;default:i=A0}a=i.bind(null,e,a,t),i=void 0,!jm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Om(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=no(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}kv(function(){var u=s,f=Hg(a),p=[];e:{var d=e_.get(t);if(d!==void 0){var h=xf,y=t;switch(t){case"keypress":if(Id(a)===0)break e;case"keydown":case"keyup":h=gT;break;case"focusin":y="focus",h=pm;break;case"focusout":y="blur",h=pm;break;case"beforeblur":case"afterblur":h=pm;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=aS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=iT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ST;break;case Jv:case Qv:case jv:h=oT;break;case $v:h=_T;break;case"scroll":case"scrollend":h=aT;break;case"wheel":h=bT;break;case"copy":case"cut":case"paste":h=uT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=iS;break;case"toggle":case"beforetoggle":h=CT}var v=(e&4)!==0,m=!v&&(t==="scroll"||t==="scrollend"),c=v?d!==null?d+"Capture":null:d;v=[];for(var g=u,S;g!==null;){var _=g;if(S=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||S===null||c===null||(_=ou(g,c),_!=null&&v.push(gu(g,_,S))),m)break;g=g.return}0<v.length&&(d=new h(d,y,null,a,f),p.push({event:d,listeners:v}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&a!==Qm&&(y=a.relatedTarget||a.fromElement)&&(no(y)||y[Do]))break e;if((h||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(y=a.relatedTarget||a.toElement,h=u,y=y?no(y):null,y!==null&&(m=vu(y),v=y.tag,y!==m||v!==5&&v!==27&&v!==6)&&(y=null)):(h=null,y=u),h!==y)){if(v=aS,_="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=iS,_="onPointerLeave",c="onPointerEnter",g="pointer"),m=h==null?d:ql(h),S=y==null?d:ql(y),d=new v(_,g+"leave",h,a,f),d.target=m,d.relatedTarget=S,_=null,no(f)===u&&(v=new v(c,g+"enter",y,a,f),v.target=S,v.relatedTarget=m,_=v),m=_,h&&y)t:{for(v=MA,c=h,g=y,S=0,_=c;_;_=v(_))S++;_=0;for(var T=g;T;T=v(T))_++;for(;0<S-_;)c=v(c),S--;for(;0<_-S;)g=v(g),_--;for(;S--;){if(c===g||g!==null&&c===g.alternate){v=c;break t}c=v(c),g=v(g)}v=null}else v=null;h!==null&&JS(p,d,h,v,!1),y!==null&&m!==null&&JS(p,m,y,v,!0)}}e:{if(d=u?ql(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var C=lS;else if(oS(d))if(Wv)C=UT;else{C=PT;var x=DT}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&zg(u.elementType)&&(C=lS):C=NT;if(C&&(C=C(t,u))){qv(p,C,a,f);break e}x&&x(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&Jm(d,"number",d.value)}switch(x=u?ql(u):window,t){case"focusin":(oS(x)||x.contentEditable==="true")&&(ro=x,$m=u,Kl=null);break;case"focusout":Kl=$m=ro=null;break;case"mousedown":eg=!0;break;case"contextmenu":case"mouseup":case"dragend":eg=!1,fS(p,a,f);break;case"selectionchange":if(BT)break;case"keydown":case"keyup":fS(p,a,f)}var b;if(qg)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else so?Gv(t,a)&&(N="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(N="onCompositionStart");N&&(Hv&&a.locale!=="ko"&&(so||N!=="onCompositionStart"?N==="onCompositionEnd"&&so&&(b=zv()):(Ls=f,Gg="value"in Ls?Ls.value:Ls.textContent,so=!0)),x=uf(u,N),0<x.length&&(N=new nS(N,t,null,a,f),p.push({event:N,listeners:x}),b?N.data=b:(b=Vv(a),b!==null&&(N.data=b)))),(b=AT?IT(t,a):wT(t,a))&&(N=uf(u,"onBeforeInput"),0<N.length&&(x=new nS("onBeforeInput","beforeinput",null,a,f),p.push({event:x,listeners:N}),x.data=b)),vA(p,t,u,a,f)}kM(p,e)})}function gu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function uf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=ou(t,a),i!=null&&n.unshift(gu(t,i,s)),i=ou(t,e),i!=null&&n.push(gu(t,i,s))),t.tag===3)return n;t=t.return}return[]}function MA(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function JS(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=ou(a,s),u!=null&&r.unshift(gu(a,u,l))):i||(u=ou(a,s),u!=null&&r.push(gu(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var bA=/\r\n?/g,LA=/\u0000|\uFFFD/g;function QS(t){return(typeof t=="string"?t:""+t).replace(bA,`
`).replace(LA,"")}function HM(t,e){return e=QS(e),QS(t)===e}function kt(t,e,a,n,i,s){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||bo(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&bo(t,""+n);break;case"className":dd(t,"class",n);break;case"tabIndex":dd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":dd(t,a,n);break;case"style":Fv(t,n,s);break;case"data":if(e!=="object"){dd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Td(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&kt(t,e,"name",i.name,i,null),kt(t,e,"formEncType",i.formEncType,i,null),kt(t,e,"formMethod",i.formMethod,i,null),kt(t,e,"formTarget",i.formTarget,i,null)):(kt(t,e,"encType",i.encType,i,null),kt(t,e,"method",i.method,i,null),kt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Td(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ki);break;case"onScroll":n!=null&&yt("scroll",t);break;case"onScrollEnd":n!=null&&yt("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(se(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(se(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Td(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":yt("beforetoggle",t),yt("toggle",t),Cd(t,"popover",n);break;case"xlinkActuate":Ri(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ri(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ri(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ri(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ri(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ri(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ri(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ri(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ri(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Cd(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=eT.get(a)||a,Cd(t,a,n))}}function Lg(t,e,a,n,i,s){switch(a){case"style":Fv(t,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(se(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(se(60));t.innerHTML=a}}break;case"children":typeof n=="string"?bo(t,n):(typeof n=="number"||typeof n=="bigint")&&bo(t,""+n);break;case"onScroll":n!=null&&yt("scroll",t);break;case"onScrollEnd":n!=null&&yt("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ki);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Dv.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),e=a.slice(2,i?a.length-7:void 0),s=t[cn]||null,s=s!=null?s[a]:null,typeof s=="function"&&t.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,i);break e}a in t?t[a]=n:n===!0?t.setAttribute(a,""):Cd(t,a,n)}}}function Oa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":yt("error",t),yt("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(se(137,e));default:kt(t,e,s,r,a,null)}}i&&kt(t,e,"srcSet",a.srcSet,a,null),n&&kt(t,e,"src",a.src,a,null);return;case"input":yt("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(se(137,e));break;default:kt(t,e,n,f,a,null)}}Uv(t,s,o,l,u,r,i,!1);return;case"select":yt("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:kt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?mo(t,!!n,e,!1):a!=null&&mo(t,!!n,a,!0);return;case"textarea":yt("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(se(91));break;default:kt(t,e,r,o,a,null)}Bv(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":kt(t,e,l,n,a,null));return;case"dialog":yt("beforetoggle",t),yt("toggle",t),yt("cancel",t),yt("close",t);break;case"iframe":case"object":yt("load",t);break;case"video":case"audio":for(n=0;n<mu.length;n++)yt(mu[n],t);break;case"image":yt("error",t),yt("load",t);break;case"details":yt("toggle",t);break;case"embed":case"source":case"link":yt("error",t),yt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(se(137,e));default:kt(t,e,u,n,a,null)}return;default:if(zg(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&Lg(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&kt(t,e,o,n,a,null))}function CA(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||kt(t,e,h,null,n,p)}}for(var d in n){var h=n[d];if(p=a[d],n.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":s=h;break;case"name":i=h;break;case"checked":u=h;break;case"defaultChecked":f=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(se(137,e));break;default:h!==p&&kt(t,e,d,h,n,p)}}Km(t,r,o,l,u,f,s,i);return;case"select":h=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||kt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":d=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&kt(t,e,i,s,n,l)}e=o,a=r,n=h,d!=null?mo(t,!!a,d,!1):!!n!=!!a&&(e!=null?mo(t,!!a,e,!0):mo(t,!!a,a?[]:"",!1));return;case"textarea":h=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:kt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":d=i;break;case"defaultValue":h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(se(91));break;default:i!==s&&kt(t,e,r,i,n,s)}Ov(t,d,h);return;case"option":for(var y in a)d=a[y],a.hasOwnProperty(y)&&d!=null&&!n.hasOwnProperty(y)&&(y==="selected"?t.selected=!1:kt(t,e,y,null,n,d));for(l in n)d=n[l],h=a[l],n.hasOwnProperty(l)&&d!==h&&(d!=null||h!=null)&&(l==="selected"?t.selected=d&&typeof d!="function"&&typeof d!="symbol":kt(t,e,l,d,n,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in a)d=a[v],a.hasOwnProperty(v)&&d!=null&&!n.hasOwnProperty(v)&&kt(t,e,v,null,n,d);for(u in n)if(d=n[u],h=a[u],n.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(se(137,e));break;default:kt(t,e,u,d,n,h)}return;default:if(zg(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&Lg(t,e,m,void 0,n,d);for(f in n)d=n[f],h=a[f],!n.hasOwnProperty(f)||d===h||d===void 0&&h===void 0||Lg(t,e,f,d,n,h);return}}for(var c in a)d=a[c],a.hasOwnProperty(c)&&d!=null&&!n.hasOwnProperty(c)&&kt(t,e,c,null,n,d);for(p in n)d=n[p],h=a[p],!n.hasOwnProperty(p)||d===h||d==null&&h==null||kt(t,e,p,d,n,h)}function jS(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function TA(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&jS(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,p=l.initiatorType;f&&jS(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Cg=null,Tg=null;function cf(t){return t.nodeType===9?t:t.ownerDocument}function $S(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function GM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Ag(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bm=null;function AA(){var t=window.event;return t&&t.type==="popstate"?t===Bm?!1:(Bm=t,!0):(Bm=null,!1)}var VM=typeof setTimeout=="function"?setTimeout:void 0,IA=typeof clearTimeout=="function"?clearTimeout:void 0,ev=typeof Promise=="function"?Promise:void 0,wA=typeof queueMicrotask=="function"?queueMicrotask:typeof ev<"u"?function(t){return ev.resolve(null).then(t).catch(EA)}:VM;function EA(t){setTimeout(function(){throw t})}function Gs(t){return t==="head"}function tv(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Ro(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")su(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,su(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Lu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&su(t.ownerDocument.body);a=i}while(a);Ro(e)}function av(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function Ig(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ig(a),kg(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function RA(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[Lu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=kn(t.nextSibling),t===null)break}return null}function DA(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=kn(t.nextSibling),t===null))return null;return t}function qM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=kn(t.nextSibling),t===null))return null;return t}function wg(t){return t.data==="$?"||t.data==="$~"}function Eg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function PA(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function kn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Rg=null;function nv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return kn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function iv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function WM(t,e,a){switch(e=cf(a),t){case"html":if(t=e.documentElement,!t)throw Error(se(452));return t;case"head":if(t=e.head,!t)throw Error(se(453));return t;case"body":if(t=e.body,!t)throw Error(se(454));return t;default:throw Error(se(451))}}function su(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);kg(t)}var zn=new Map,sv=new Set;function df(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ki=Et.d;Et.d={f:NA,r:UA,D:OA,C:BA,L:FA,m:kA,X:HA,S:zA,M:GA};function NA(){var t=Ki.f(),e=If();return t||e}function UA(t){var e=Po(t);e!==null&&e.tag===5&&e.type==="form"?F_(e):Ki.r(t)}var Bo=typeof document>"u"?null:document;function XM(t,e,a){var n=Bo;if(n&&typeof e=="string"&&e){var i=Un(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),sv.has(i)||(sv.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Oa(e,"link",t),ba(e),n.head.appendChild(e)))}}function OA(t){Ki.D(t),XM("dns-prefetch",t,null)}function BA(t,e){Ki.C(t,e),XM("preconnect",t,e)}function FA(t,e,a){Ki.L(t,e,a);var n=Bo;if(n&&t&&e){var i='link[rel="preload"][as="'+Un(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Un(a.imageSizes)+'"]')):i+='[href="'+Un(t)+'"]';var s=i;switch(e){case"style":s=Eo(t);break;case"script":s=Fo(t)}zn.has(s)||(t=Qt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),zn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(Eu(s))||e==="script"&&n.querySelector(Ru(s))||(e=n.createElement("link"),Oa(e,"link",t),ba(e),n.head.appendChild(e)))}}function kA(t,e){Ki.m(t,e);var a=Bo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Un(n)+'"][href="'+Un(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Fo(t)}if(!zn.has(s)&&(t=Qt({rel:"modulepreload",href:t},e),zn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ru(s)))return}n=a.createElement("link"),Oa(n,"link",t),ba(n),a.head.appendChild(n)}}}function zA(t,e,a){Ki.S(t,e,a);var n=Bo;if(n&&t){var i=po(n).hoistableStyles,s=Eo(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(Eu(s)))o.loading=5;else{t=Qt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=zn.get(s))&&L0(t,a);var l=r=n.createElement("link");ba(l),Oa(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Od(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function HA(t,e){Ki.X(t,e);var a=Bo;if(a&&t){var n=po(a).hoistableScripts,i=Fo(t),s=n.get(i);s||(s=a.querySelector(Ru(i)),s||(t=Qt({src:t,async:!0},e),(e=zn.get(i))&&C0(t,e),s=a.createElement("script"),ba(s),Oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function GA(t,e){Ki.M(t,e);var a=Bo;if(a&&t){var n=po(a).hoistableScripts,i=Fo(t),s=n.get(i);s||(s=a.querySelector(Ru(i)),s||(t=Qt({src:t,async:!0,type:"module"},e),(e=zn.get(i))&&C0(t,e),s=a.createElement("script"),ba(s),Oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function rv(t,e,a,n){var i=(i=Is.current)?df(i):null;if(!i)throw Error(se(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Eo(a.href),a=po(i).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Eo(a.href);var s=po(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Eu(t)))&&!s._p&&(r.instance=s,r.state.loading=5),zn.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zn.set(t,a),s||VA(i,t,a,r.state))),e&&n===null)throw Error(se(528,""));return r}if(e&&n!==null)throw Error(se(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Fo(a),a=po(i).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(se(444,t))}}function Eo(t){return'href="'+Un(t)+'"'}function Eu(t){return'link[rel="stylesheet"]['+t+"]"}function YM(t){return Qt({},t,{"data-precedence":t.precedence,precedence:null})}function VA(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),Oa(e,"link",a),ba(e),t.head.appendChild(e))}function Fo(t){return'[src="'+Un(t)+'"]'}function Ru(t){return"script[async]"+t}function ov(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Un(a.href)+'"]');if(n)return e.instance=n,ba(n),n;var i=Qt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),ba(n),Oa(n,"style",i),Od(n,a.precedence,t),e.instance=n;case"stylesheet":i=Eo(a.href);var s=t.querySelector(Eu(i));if(s)return e.state.loading|=4,e.instance=s,ba(s),s;n=YM(a),(i=zn.get(i))&&L0(n,i),s=(t.ownerDocument||t).createElement("link"),ba(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Oa(s,"link",n),e.state.loading|=4,Od(s,a.precedence,t),e.instance=s;case"script":return s=Fo(a.src),(i=t.querySelector(Ru(s)))?(e.instance=i,ba(i),i):(n=a,(i=zn.get(s))&&(n=Qt({},a),C0(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),ba(i),Oa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(se(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Od(n,a.precedence,t));return e.instance}function Od(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function L0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function C0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Bd=null;function lv(t,e,a){if(Bd===null){var n=new Map,i=Bd=new Map;i.set(a,n)}else i=Bd,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[Lu]||s[Pa]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function uv(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function qA(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function ZM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function WA(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Eo(n.href),s=e.querySelector(Eu(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ff.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,ba(s);return}s=e.ownerDocument||e,n=YM(n),(i=zn.get(i))&&L0(n,i),s=s.createElement("link"),ba(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Oa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ff.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Fm=0;function XA(t,e){return t.stylesheets&&t.count===0&&Fd(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Fd(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Fm===0&&(Fm=62500*TA());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Fd(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Fm?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function ff(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Fd(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var hf=null;function Fd(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,hf=new Map,e.forEach(YA,t),hf=null,ff.call(t))}function YA(t,e){if(!(e.state.loading&4)){var a=hf.get(t);if(a)var n=a.get(null);else{a=new Map,hf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=ff.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var xu={$$typeof:Fi,Provider:null,Consumer:null,_currentValue:mr,_currentValue2:mr,_threadCount:0};function ZA(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cm(0),this.hiddenUpdates=cm(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function KM(t,e,a,n,i,s,r,o,l,u,f,p){return t=new ZA(t,e,a,r,l,u,f,p,o),e=1,s===!0&&(e|=24),s=gn(3,null,null,e),t.current=s,s.stateNode=t,e=Qg(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},e0(s),t}function JM(t){return t?(t=uo,t):uo}function QM(t,e,a,n,i,s){i=JM(i),n.context===null?n.context=i:n.pendingContext=i,n=Es(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Rs(t,n,e),a!==null&&(un(a,t,e),Ql(a,t,e))}function cv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function T0(t,e){cv(t,e),(t=t.alternate)&&cv(t,e)}function jM(t){if(t.tag===13||t.tag===31){var e=Ir(t,67108864);e!==null&&un(e,t,67108864),T0(t,67108864)}}function dv(t){if(t.tag===13||t.tag===31){var e=_n();e=Bg(e);var a=Ir(t,e);a!==null&&un(a,t,e),T0(t,e)}}var pf=!0;function KA(t,e,a,n){var i=Je.T;Je.T=null;var s=Et.p;try{Et.p=2,A0(t,e,a,n)}finally{Et.p=s,Je.T=i}}function JA(t,e,a,n){var i=Je.T;Je.T=null;var s=Et.p;try{Et.p=8,A0(t,e,a,n)}finally{Et.p=s,Je.T=i}}function A0(t,e,a,n){if(pf){var i=Dg(n);if(i===null)Om(t,e,n,mf,a),fv(t,n);else if(jA(i,t,e,a,n))n.stopPropagation();else if(fv(t,n),e&4&&-1<QA.indexOf(t)){for(;i!==null;){var s=Po(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=fr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-vn(r);o.entanglements[1]|=l,r&=~l}Si(s),(wt&6)===0&&(nf=yn()+500,wu(0,!1))}}break;case 31:case 13:o=Ir(s,2),o!==null&&un(o,s,2),If(),T0(s,2)}if(s=Dg(n),s===null&&Om(t,e,n,mf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Om(t,e,n,null,a)}}function Dg(t){return t=Hg(t),I0(t)}var mf=null;function I0(t){if(mf=null,t=no(t),t!==null){var e=vu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=yv(e),t!==null)return t;t=null}else if(a===31){if(t=Sv(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return mf=t,null}function $M(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(F1()){case bv:return 2;case Lv:return 8;case Vd:case k1:return 32;case Cv:return 268435456;default:return 32}default:return 32}}var Pg=!1,Ns=null,Us=null,Os=null,yu=new Map,Su=new Map,Ms=[],QA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fv(t,e){switch(t){case"focusin":case"focusout":Ns=null;break;case"dragenter":case"dragleave":Us=null;break;case"mouseover":case"mouseout":Os=null;break;case"pointerover":case"pointerout":yu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Su.delete(e.pointerId)}}function zl(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Po(e),e!==null&&jM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function jA(t,e,a,n,i){switch(e){case"focusin":return Ns=zl(Ns,t,e,a,n,i),!0;case"dragenter":return Us=zl(Us,t,e,a,n,i),!0;case"mouseover":return Os=zl(Os,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return yu.set(s,zl(yu.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Su.set(s,zl(Su.get(s)||null,t,e,a,n,i)),!0}return!1}function eb(t){var e=no(t.target);if(e!==null){var a=vu(e);if(a!==null){if(e=a.tag,e===13){if(e=yv(a),e!==null){t.blockedOn=e,Ky(t.priority,function(){dv(a)});return}}else if(e===31){if(e=Sv(a),e!==null){t.blockedOn=e,Ky(t.priority,function(){dv(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Dg(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Qm=n,a.target.dispatchEvent(n),Qm=null}else return e=Po(a),e!==null&&jM(e),t.blockedOn=a,!1;e.shift()}return!0}function hv(t,e,a){kd(t)&&a.delete(e)}function $A(){Pg=!1,Ns!==null&&kd(Ns)&&(Ns=null),Us!==null&&kd(Us)&&(Us=null),Os!==null&&kd(Os)&&(Os=null),yu.forEach(hv),Su.forEach(hv)}function bd(t,e){t.blockedOn===e&&(t.blockedOn=null,Pg||(Pg=!0,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,$A)))}var Ld=null;function pv(t){Ld!==t&&(Ld=t,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,function(){Ld===t&&(Ld=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(I0(n||a)===null)continue;break}var s=Po(a);s!==null&&(t.splice(e,3),e-=3,hg(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Ro(t){function e(l){return bd(l,t)}Ns!==null&&bd(Ns,t),Us!==null&&bd(Us,t),Os!==null&&bd(Os,t),yu.forEach(e),Su.forEach(e);for(var a=0;a<Ms.length;a++){var n=Ms[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ms.length&&(a=Ms[0],a.blockedOn===null);)eb(a),a.blockedOn===null&&Ms.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[cn]||null;if(typeof s=="function")r||pv(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[cn]||null)o=r.formAction;else if(I0(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),pv(a)}}}function tb(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function w0(t){this._internalRoot=t}Rf.prototype.render=w0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));var a=e.current,n=_n();QM(a,n,t,e,null,null)};Rf.prototype.unmount=w0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;QM(t.current,2,null,t,null,null),If(),e[Do]=null}};function Rf(t){this._internalRoot=t}Rf.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ev();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ms.length&&e!==0&&e<Ms[a].priority;a++);Ms.splice(a,0,t),a===0&&eb(t)}};var mv=gv.version;if(mv!=="19.2.6")throw Error(se(527,mv,"19.2.6"));Et.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=R1(e),t=t!==null?vv(t):null,t=t===null?null:t.stateNode,t};var eI={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:Je,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Hl.isDisabled&&Hl.supportsFiber))try{_u=Hl.inject(eI),Sn=Hl}catch{}var Hl;Df.createRoot=function(t,e){if(!xv(t))throw Error(se(299));var a=!1,n="",i=X_,s=Y_,r=Z_;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=KM(t,1,!1,null,null,a,n,null,i,s,r,tb),t[Do]=e.current,b0(t),new w0(e)};Df.hydrateRoot=function(t,e,a){if(!xv(t))throw Error(se(299));var n=!1,i="",s=X_,r=Y_,o=Z_,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=KM(t,1,!0,e,a??null,n,i,l,s,r,o,tb),e.context=JM(null),a=e.current,n=_n(),n=Bg(n),i=Es(n),i.callback=null,Rs(a,i,n),a=n,e.current.lanes=a,bu(e,a),Si(e),t[Do]=e.current,b0(t),new Rf(e)};Df.version="19.2.6"});var sb=di((eP,ib)=>{"use strict";function nb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nb)}catch(t){console.error(t)}}nb(),ib.exports=ab()});var OC=di(Np=>{"use strict";var FD=Symbol.for("react.transitional.element"),kD=Symbol.for("react.fragment");function UC(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:FD,type:t,key:n,ref:e!==void 0?e:null,props:a}}Np.Fragment=kD;Np.jsx=UC;Np.jsxs=UC});var tn=di((fB,BC)=>{"use strict";BC.exports=OC()});var a1=ia(sb(),1);var at=ia(hi(),1);var Bb=0,ox=1,Fb=2;var yc=1,kh=2,ml=3,$s=0,$a=1,Vn=2,Or=0,gl=1,lx=2,ux=3,cx=4,kb=5;var Br=100,zb=101,Hb=102,Gb=103,Vb=104,qb=200,Wb=201,Xb=202,Yb=203,dx=204,fx=205,Zb=206,Kb=207,Jb=208,Qb=209,jb=210,$b=211,eL=212,tL=213,aL=214,rh=0,oh=1,lh=2,nl=3,uh=4,ch=5,dh=6,fh=7,hx=0,nL=1,iL=2,Ti=0,px=1,mx=2,gx=3,Sc=4,xx=5,yx=6,Sx=7;var vx=300,Fr=301,xl=302,zh=303,Hh=304,hh=1e3,_i=1001,ph=1002,Ta=1003,sL=1004;var vc=1005;var Qa=1006,Gh=1007;var os=1008;var hn=1009,_x=1010,Mx=1011,yl=1012,Vh=1013,ii=1014,si=1015,ri=1016,qh=1017,Wh=1018,kr=1020,bx=35902,Lx=35899,Cx=1021,Tx=1022,oi=1023,ns=1026,ls=1027,Ax=1028,Xh=1029,er=1030,Yh=1031;var Zh=1033,_c=33776,Mc=33777,bc=33778,Lc=33779,Kh=35840,Jh=35841,Qh=35842,jh=35843,$h=36196,ep=37492,tp=37496,ap=37488,np=37489,Cc=37490,ip=37491,sp=37808,rp=37809,op=37810,lp=37811,up=37812,cp=37813,dp=37814,fp=37815,hp=37816,pp=37817,mp=37818,gp=37819,xp=37820,yp=37821,Sp=36492,vp=36494,_p=36495,Mp=36283,bp=36284,Tc=36285,Lp=36286;var Vu=2300,mh=2301,ih=2302,j0=2303,$0=2400,ex=2401,tx=2402;var rL=3200;var Cp=0,oL=1,us="",Ha="srgb",qu="srgb-linear",Wu="linear",Pt="srgb";var sh=7680;var lL=519,uL=512,cL=513,dL=514,Ix=515,fL=516,hL=517,wx=518,Ex=519,Rx=35044;var Dx="300 es",Gn=2e3,il=2001;function tI(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function aI(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Xu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function pL(){let t=Xu("canvas");return t.style.display="block",t}var rb={},sl=null;function Yu(...t){let e="THREE."+t.shift();sl?sl("log",e,...t):console.log(e,...t)}function mL(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let a=t[1];a&&a.isStackTrace?t[0]+=" "+a.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=mL(t);let e="THREE."+t.shift();if(sl)sl("warn",e,...t);else{let a=t[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...t)}}function Ze(...t){t=mL(t);let e="THREE."+t.shift();if(sl)sl("error",e,...t);else{let a=t[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...t)}}function zu(...t){let e=t.join(" ");e in rb||(rb[e]=!0,qe(...t))}function gL(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var xL={[rh]:rh,[lh]:dh,[uh]:uh,[nl]:ch,[oh]:oh,[dh]:lh,[fh]:fh,[ch]:nl},Mi=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ka=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ob=1234567,Hu=Math.PI/180,rl=180/Math.PI;function tr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ka[t&255]+ka[t>>8&255]+ka[t>>16&255]+ka[t>>24&255]+"-"+ka[e&255]+ka[e>>8&255]+"-"+ka[e>>16&15|64]+ka[e>>24&255]+"-"+ka[a&63|128]+ka[a>>8&255]+"-"+ka[a>>16&255]+ka[a>>24&255]+ka[n&255]+ka[n>>8&255]+ka[n>>16&255]+ka[n>>24&255]).toLowerCase()}function Mt(t,e,a){return Math.max(e,Math.min(a,t))}function Px(t,e){return(t%e+e)%e}function nI(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function iI(t,e,a){return t!==e?(a-t)/(e-t):0}function Gu(t,e,a){return(1-a)*t+a*e}function sI(t,e,a,n){return Gu(t,e,1-Math.exp(-a*n))}function rI(t,e=1){return e-Math.abs(Px(t,e*2)-e)}function oI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function lI(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function uI(t,e){return t+Math.floor(Math.random()*(e-t+1))}function cI(t,e){return t+Math.random()*(e-t)}function dI(t){return t*(.5-Math.random())}function fI(t){t!==void 0&&(ob=t);let e=ob+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hI(t){return t*Hu}function pI(t){return t*rl}function mI(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function gI(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Nx(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function xI(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),f=r((e+n)/2),p=s((e-n)/2),d=r((e-n)/2),h=s((n-e)/2),y=r((n-e)/2);switch(i){case"XYX":t.set(o*f,l*p,l*d,o*u);break;case"YZY":t.set(l*d,o*f,l*p,o*u);break;case"ZXZ":t.set(l*p,l*d,o*f,o*u);break;case"XZX":t.set(o*f,l*y,l*h,o*u);break;case"YXY":t.set(l*h,o*f,l*y,o*u);break;case"ZYZ":t.set(l*y,l*h,o*f,o*u);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ux(t,e){if(e.constructor===Float32Array)return t;let a=Tp(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/a,-1)}function Ox(t,e){if(e.constructor===Float32Array)return t;let a=Tp(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*a)}var en={DEG2RAD:Hu,RAD2DEG:rl,generateUUID:tr,clamp:Mt,euclideanModulo:Px,mapLinear:nI,inverseLerp:iI,lerp:Gu,damp:sI,pingpong:rI,smoothstep:oI,smootherstep:lI,randInt:uI,randFloat:cI,randFloatSpread:dI,seededRandom:fI,degToRad:hI,radToDeg:pI,isPowerOfTwo:mI,ceilPowerOfTwo:gI,floorPowerOfTwo:Nx,setQuaternionFromProperEuler:xI,normalize:Ox,denormalize:Ux},Hx=class Hx{constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Mt(this.x,e.x,a.x),this.y=Mt(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Mt(this.x,e,a),this.y=Mt(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hx.prototype.isVector2=!0;var lt=Hx,bi=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],p=n[i+3],d=s[r+0],h=s[r+1],y=s[r+2],v=s[r+3];if(p!==v||l!==d||u!==h||f!==y){let m=l*d+u*h+f*y+p*v;m<0&&(d=-d,h=-h,y=-y,v=-v,m=-m);let c=1-o;if(m<.9995){let g=Math.acos(m),S=Math.sin(g);c=Math.sin(c*g)/S,o=Math.sin(o*g)/S,l=l*c+d*o,u=u*c+h*o,f=f*c+y*o,p=p*c+v*o}else{l=l*c+d*o,u=u*c+h*o,f=f*c+y*o,p=p*c+v*o;let g=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=g,u*=g,f*=g,p*=g}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],p=s[r],d=s[r+1],h=s[r+2],y=s[r+3];return e[a]=o*y+f*p+l*h-u*d,e[a+1]=l*y+f*d+u*p-o*h,e[a+2]=u*y+f*h+o*d-l*p,e[a+3]=f*y-o*p-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),p=o(s/2),d=l(n/2),h=l(i/2),y=l(s/2);switch(r){case"XYZ":this._x=d*f*p+u*h*y,this._y=u*h*p-d*f*y,this._z=u*f*y+d*h*p,this._w=u*f*p-d*h*y;break;case"YXZ":this._x=d*f*p+u*h*y,this._y=u*h*p-d*f*y,this._z=u*f*y-d*h*p,this._w=u*f*p+d*h*y;break;case"ZXY":this._x=d*f*p-u*h*y,this._y=u*h*p+d*f*y,this._z=u*f*y+d*h*p,this._w=u*f*p-d*h*y;break;case"ZYX":this._x=d*f*p-u*h*y,this._y=u*h*p+d*f*y,this._z=u*f*y-d*h*p,this._w=u*f*p+d*h*y;break;case"YZX":this._x=d*f*p+u*h*y,this._y=u*h*p+d*f*y,this._z=u*f*y-d*h*p,this._w=u*f*p-d*h*y;break;case"XZY":this._x=d*f*p-u*h*y,this._y=u*h*p-d*f*y,this._z=u*f*y+d*h*p,this._w=u*f*p+d*h*y;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],p=a[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let l=1-a;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,a=Math.sin(a*u)/f,this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this._onChangeCallback()}else this._x=this._x*l+n*a,this._y=this._y*l+i*a,this._z=this._z*l+s*a,this._w=this._w*l+r*a,this.normalize();return this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gx=class Gx{constructor(e=0,a=0,n=0){this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(lb.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(lb.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*f,this.y=n+l*f+o*u-s*p,this.z=i+l*p+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Mt(this.x,e.x,a.x),this.y=Mt(this.y,e.y,a.y),this.z=Mt(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Mt(this.x,e,a),this.y=Mt(this.y,e,a),this.z=Mt(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return E0.copy(this).projectOnVector(e),this.sub(E0)}reflect(e){return this.sub(E0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gx.prototype.isVector3=!0;var k=Gx,E0=new k,lb=new bi,Vx=class Vx{constructor(e,a,n,i,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],p=n[7],d=n[2],h=n[5],y=n[8],v=i[0],m=i[3],c=i[6],g=i[1],S=i[4],_=i[7],T=i[2],C=i[5],x=i[8];return s[0]=r*v+o*g+l*T,s[3]=r*m+o*S+l*C,s[6]=r*c+o*_+l*x,s[1]=u*v+f*g+p*T,s[4]=u*m+f*S+p*C,s[7]=u*c+f*_+p*x,s[2]=d*v+h*g+y*T,s[5]=d*m+h*S+y*C,s[8]=d*c+h*_+y*x,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*r-o*u,d=o*l-f*s,h=u*s-r*l,y=a*p+n*d+i*h;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return e[0]=p*v,e[1]=(i*u-f*n)*v,e[2]=(o*n-i*r)*v,e[3]=d*v,e[4]=(f*a-i*l)*v,e[5]=(i*s-o*a)*v,e[6]=h*v,e[7]=(n*l-u*a)*v,e[8]=(r*a-n*s)*v,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return zu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(R0.makeScale(e,a)),this}rotate(e){return zu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(R0.makeRotation(-e)),this}translate(e,a){return zu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(R0.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vx.prototype.isMatrix3=!0;var $e=Vx,R0=new $e,ub=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cb=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yI(){let t={enabled:!0,workingColorSpace:qu,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Pt&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Pt&&(i.r=al(i.r),i.g=al(i.g),i.b=al(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Wu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[qu]:{primaries:e,whitePoint:n,transfer:Wu,toXYZ:ub,fromXYZ:cb,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ha},outputColorSpaceConfig:{drawingBufferColorSpace:Ha}},[Ha]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:ub,fromXYZ:cb,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ha}}}),t}var _t=yI();function as(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function al(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ko,gh=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ko===void 0&&(ko=Xu("canvas")),ko.width=e.width,ko.height=e.height;let i=ko.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ko}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Xu("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=as(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(as(a[n]/255)*255):a[n]=as(a[n]);return{data:a,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},SI=0,ol=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:SI++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(D0(i[r].image)):s.push(D0(i[r]))}else s=D0(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function D0(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?gh.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var vI=0,P0=new k,ja=class t extends Mi{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=_i,i=_i,s=Qa,r=os,o=oi,l=hn,u=t.DEFAULT_ANISOTROPY,f=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vI++}),this.uuid=tr(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(P0).x}get height(){return this.source.getSize(P0).y}get depth(){return this.source.getSize(P0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){qe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){qe(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hh:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hh:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ja.DEFAULT_IMAGE=null;ja.DEFAULT_MAPPING=vx;ja.DEFAULT_ANISOTROPY=1;var qx=class qx{constructor(e=0,a=0,n=0,i=1){this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],p=l[8],d=l[1],h=l[5],y=l[9],v=l[2],m=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-v)<.01&&Math.abs(y-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+v)<.1&&Math.abs(y+m)<.1&&Math.abs(u+h+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let S=(u+1)/2,_=(h+1)/2,T=(c+1)/2,C=(f+d)/4,x=(p+v)/4,b=(y+m)/4;return S>_&&S>T?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=C/n,s=x/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=C/i,s=b/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=x/s,i=b/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-y)*(m-y)+(p-v)*(p-v)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(m-y)/g,this.y=(p-v)/g,this.z=(d-f)/g,this.w=Math.acos((u+h+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Mt(this.x,e.x,a.x),this.y=Mt(this.y,e.y,a.y),this.z=Mt(this.z,e.z,a.z),this.w=Mt(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Mt(this.x,e,a),this.y=Mt(this.y,e,a),this.z=Mt(this.z,e,a),this.w=Mt(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qx.prototype.isVector4=!0;var ta=qx,xh=class extends Mi{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qa,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new ta(0,0,e,a),this.scissorTest=!1,this.viewport=new ta(0,0,e,a),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ja({width:e,height:a,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let a={minFilter:Qa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new ol(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends xh{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Zu=class extends ja{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Ta,this.minFilter=Ta,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yh=class extends ja{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=Ta,this.minFilter=Ta,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fh=class Fh{constructor(e,a,n,i,s,r,o,l,u,f,p,d,h,y,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,p,d,h,y,v,m)}set(e,a,n,i,s,r,o,l,u,f,p,d,h,y,v,m){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=p,c[14]=d,c[3]=h,c[7]=y,c[11]=v,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fh().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let a=this.elements,n=e.elements,i=1/zo.setFromMatrixColumn(e,0).length(),s=1/zo.setFromMatrixColumn(e,1).length(),r=1/zo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=r*f,h=r*p,y=o*f,v=o*p;a[0]=l*f,a[4]=-l*p,a[8]=u,a[1]=h+y*u,a[5]=d-v*u,a[9]=-o*l,a[2]=v-d*u,a[6]=y+h*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,y=u*f,v=u*p;a[0]=d+v*o,a[4]=y*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*f,a[9]=-o,a[2]=h*o-y,a[6]=v+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,y=u*f,v=u*p;a[0]=d-v*o,a[4]=-r*p,a[8]=y+h*o,a[1]=h+y*o,a[5]=r*f,a[9]=v-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*f,h=r*p,y=o*f,v=o*p;a[0]=l*f,a[4]=y*u-h,a[8]=d*u+v,a[1]=l*p,a[5]=v*u+d,a[9]=h*u-y,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,h=r*u,y=o*l,v=o*u;a[0]=l*f,a[4]=v-d*p,a[8]=y*p+h,a[1]=p,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=h*p+y,a[10]=d-v*p}else if(e.order==="XZY"){let d=r*l,h=r*u,y=o*l,v=o*u;a[0]=l*f,a[4]=-p,a[8]=u*f,a[1]=d*p+v,a[5]=r*f,a[9]=h*p-y,a[2]=y*p-h,a[6]=o*f,a[10]=v*p+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_I,e,MI)}lookAt(e,a,n){let i=this.elements;return Ln.subVectors(e,a),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Vs.crossVectors(n,Ln),Vs.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Vs.crossVectors(n,Ln)),Vs.normalize(),Pf.crossVectors(Ln,Vs),i[0]=Vs.x,i[4]=Pf.x,i[8]=Ln.x,i[1]=Vs.y,i[5]=Pf.y,i[9]=Ln.y,i[2]=Vs.z,i[6]=Pf.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],p=n[5],d=n[9],h=n[13],y=n[2],v=n[6],m=n[10],c=n[14],g=n[3],S=n[7],_=n[11],T=n[15],C=i[0],x=i[4],b=i[8],N=i[12],w=i[1],D=i[5],O=i[9],V=i[13],P=i[2],X=i[6],te=i[10],W=i[14],ue=i[3],K=i[7],ne=i[11],re=i[15];return s[0]=r*C+o*w+l*P+u*ue,s[4]=r*x+o*D+l*X+u*K,s[8]=r*b+o*O+l*te+u*ne,s[12]=r*N+o*V+l*W+u*re,s[1]=f*C+p*w+d*P+h*ue,s[5]=f*x+p*D+d*X+h*K,s[9]=f*b+p*O+d*te+h*ne,s[13]=f*N+p*V+d*W+h*re,s[2]=y*C+v*w+m*P+c*ue,s[6]=y*x+v*D+m*X+c*K,s[10]=y*b+v*O+m*te+c*ne,s[14]=y*N+v*V+m*W+c*re,s[3]=g*C+S*w+_*P+T*ue,s[7]=g*x+S*D+_*X+T*K,s[11]=g*b+S*O+_*te+T*ne,s[15]=g*N+S*V+_*W+T*re,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],d=e[10],h=e[14],y=e[3],v=e[7],m=e[11],c=e[15],g=l*h-u*d,S=o*h-u*p,_=o*d-l*p,T=r*h-u*f,C=r*d-l*f,x=r*p-o*f;return a*(v*g-m*S+c*_)-n*(y*g-m*T+c*C)+i*(y*S-v*T+c*x)-s*(y*_-v*C+m*x)}determinantAffine(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return a*(r*f-o*u)-n*(s*f-o*l)+i*(s*u-r*l)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],d=e[10],h=e[11],y=e[12],v=e[13],m=e[14],c=e[15],g=a*o-n*r,S=a*l-i*r,_=a*u-s*r,T=n*l-i*o,C=n*u-s*o,x=i*u-s*l,b=f*v-p*y,N=f*m-d*y,w=f*c-h*y,D=p*m-d*v,O=p*c-h*v,V=d*c-h*m,P=g*V-S*O+_*D+T*w-C*N+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/P;return e[0]=(o*V-l*O+u*D)*X,e[1]=(i*O-n*V-s*D)*X,e[2]=(v*x-m*C+c*T)*X,e[3]=(d*C-p*x-h*T)*X,e[4]=(l*w-r*V-u*N)*X,e[5]=(a*V-i*w+s*N)*X,e[6]=(m*_-y*x-c*S)*X,e[7]=(f*x-d*_+h*S)*X,e[8]=(r*O-o*w+u*b)*X,e[9]=(n*w-a*O-s*b)*X,e[10]=(y*C-v*_+c*g)*X,e[11]=(p*_-f*C-h*g)*X,e[12]=(o*N-r*D-l*b)*X,e[13]=(a*D-n*N+i*b)*X,e[14]=(v*S-y*T-m*g)*X,e[15]=(f*T-p*S+d*g)*X,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,p=o+o,d=s*u,h=s*f,y=s*p,v=r*f,m=r*p,c=o*p,g=l*u,S=l*f,_=l*p,T=n.x,C=n.y,x=n.z;return i[0]=(1-(v+c))*T,i[1]=(h+_)*T,i[2]=(y-S)*T,i[3]=0,i[4]=(h-_)*C,i[5]=(1-(d+c))*C,i[6]=(m+g)*C,i[7]=0,i[8]=(y+S)*x,i[9]=(m-g)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),a.identity(),this;let r=zo.set(i[0],i[1],i[2]).length(),o=zo.set(i[4],i[5],i[6]).length(),l=zo.set(i[8],i[9],i[10]).length();s<0&&(r=-r),$n.copy(this);let u=1/r,f=1/o,p=1/l;return $n.elements[0]*=u,$n.elements[1]*=u,$n.elements[2]*=u,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=p,$n.elements[9]*=p,$n.elements[10]*=p,a.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=l,this}makePerspective(e,a,n,i,s,r,o=Gn,l=!1){let u=this.elements,f=2*s/(a-e),p=2*s/(n-i),d=(a+e)/(a-e),h=(n+i)/(n-i),y,v;if(l)y=s/(r-s),v=r*s/(r-s);else if(o===Gn)y=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===il)y=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Gn,l=!1){let u=this.elements,f=2/(a-e),p=2/(n-i),d=-(a+e)/(a-e),h=-(n+i)/(n-i),y,v;if(l)y=1/(r-s),v=r/(r-s);else if(o===Gn)y=-2/(r-s),v=-(r+s)/(r-s);else if(o===il)y=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=y,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}};Fh.prototype.isMatrix4=!0;var qt=Fh,zo=new k,$n=new qt,_I=new k(0,0,0),MI=new k(1,1,1),Vs=new k,Pf=new k,Ln=new k,db=new qt,fb=new bi,is=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],p=i[2],d=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Mt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return db.makeRotationFromQuaternion(e),this.setFromRotationMatrix(db,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return fb.setFromEuler(this),this.setFromQuaternion(fb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bI=0,hb=new k,Ho=new bi,Ji=new qt,Nf=new k,Du=new k,LI=new k,CI=new bi,pb=new k(1,0,0),mb=new k(0,1,0),gb=new k(0,0,1),xb={type:"added"},TI={type:"removed"},Go={type:"childadded",child:null},N0={type:"childremoved",child:null},Aa=class t extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bI++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new k,a=new is,n=new bi,i=new k(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new $e}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Ho.setFromAxisAngle(e,a),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(e,a){return Ho.setFromAxisAngle(e,a),this.quaternion.premultiply(Ho),this}rotateX(e){return this.rotateOnAxis(pb,e)}rotateY(e){return this.rotateOnAxis(mb,e)}rotateZ(e){return this.rotateOnAxis(gb,e)}translateOnAxis(e,a){return hb.copy(e).applyQuaternion(this.quaternion),this.position.add(hb.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(pb,e)}translateY(e){return this.translateOnAxis(mb,e)}translateZ(e){return this.translateOnAxis(gb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Nf.copy(e):Nf.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Du.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Du,Nf,this.up):Ji.lookAt(Nf,Du,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),Ho.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ho.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xb),Go.child=e,this.dispatchEvent(Go),Go.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(TI),N0.child=e,this.dispatchEvent(N0),N0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xb),Go.child=e,this.dispatchEvent(Go),Go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Du,e,LI),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Du,CI,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let a=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*n-s[8]*i,s[13]+=n-s[1]*a-s[5]*n-s[9]*i,s[14]+=i-s[2]*a-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),a===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),p=r(e.shapes),d=r(e.skeletons),h=r(e.animations),y=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),y.length>0&&(n.nodes=y)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Aa.DEFAULT_UP=new k(0,1,0);Aa.DEFAULT_MATRIX_AUTO_UPDATE=!0;Aa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ja=class extends Aa{constructor(){super(),this.isGroup=!0,this.type="Group"}},AI={type:"move"},ul=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ja,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ja,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ja,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let v of e.hand.values()){let m=a.getJointPose(v,n),c=this._getHandJoint(u,v);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,y=.005;u.inputState.pinching&&d>h+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(AI)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Ja;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},yL={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},Uf={h:0,s:0,l:0};function U0(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var ct=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Ha){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=_t.workingColorSpace){return this.r=e,this.g=a,this.b=n,_t.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=_t.workingColorSpace){if(e=Px(e,1),a=Mt(a,0,1),n=Mt(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=U0(r,s,e+1/3),this.g=U0(r,s,e),this.b=U0(r,s,e-1/3)}return _t.colorSpaceToWorking(this,i),this}setStyle(e,a=Ha){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,a);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Ha){let n=yL[e.toLowerCase()];return n!==void 0?this.setHex(n,a):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=al(e.r),this.g=al(e.g),this.b=al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ha){return _t.workingToColorSpace(za.copy(this),e),Math.round(Mt(za.r*255,0,255))*65536+Math.round(Mt(za.g*255,0,255))*256+Math.round(Mt(za.b*255,0,255))}getHexString(e=Ha){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=_t.workingColorSpace){_t.workingToColorSpace(za.copy(this),a);let n=za.r,i=za.g,s=za.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=_t.workingColorSpace){return _t.workingToColorSpace(za.copy(this),a),e.r=za.r,e.g=za.g,e.b=za.b,e}getStyle(e=Ha){_t.workingToColorSpace(za.copy(this),e);let a=za.r,n=za.g,i=za.b;return e!==Ha?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+a,qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(qs),e.getHSL(Uf);let n=Gu(qs.h,Uf.h,a),i=Gu(qs.s,Uf.s,a),s=Gu(qs.l,Uf.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},za=new ct;ct.NAMES=yL;var Ku=class t{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=a}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ju=class extends Aa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}},ei=new k,Qi=new k,O0=new k,ji=new k,Vo=new k,qo=new k,yb=new k,B0=new k,F0=new k,k0=new k,z0=new ta,H0=new ta,G0=new ta,ts=class t{constructor(e=new k,a=new k,n=new k){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),ei.subVectors(e,a),i.cross(ei);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){ei.subVectors(i,a),Qi.subVectors(n,a),O0.subVectors(e,a);let r=ei.dot(ei),o=ei.dot(Qi),l=ei.dot(O0),u=Qi.dot(Qi),f=Qi.dot(O0),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,h=(u*l-o*f)*d,y=(r*f-o*l)*d;return s.set(1-h-y,y,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(r,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return z0.setScalar(0),H0.setScalar(0),G0.setScalar(0),z0.fromBufferAttribute(e,a),H0.fromBufferAttribute(e,n),G0.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(z0,s.x),r.addScaledVector(H0,s.y),r.addScaledVector(G0,s.z),r}static isFrontFacing(e,a,n,i){return ei.subVectors(n,a),Qi.subVectors(e,a),ei.cross(Qi).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),ei.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;Vo.subVectors(i,n),qo.subVectors(s,n),B0.subVectors(e,n);let l=Vo.dot(B0),u=qo.dot(B0);if(l<=0&&u<=0)return a.copy(n);F0.subVectors(e,i);let f=Vo.dot(F0),p=qo.dot(F0);if(f>=0&&p<=f)return a.copy(i);let d=l*p-f*u;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),a.copy(n).addScaledVector(Vo,r);k0.subVectors(e,s);let h=Vo.dot(k0),y=qo.dot(k0);if(y>=0&&h<=y)return a.copy(s);let v=h*u-l*y;if(v<=0&&u>=0&&y<=0)return o=u/(u-y),a.copy(n).addScaledVector(qo,o);let m=f*y-h*p;if(m<=0&&p-f>=0&&h-y>=0)return yb.subVectors(s,i),o=(p-f)/(p-f+(h-y)),a.copy(i).addScaledVector(yb,o);let c=1/(m+v+d);return r=v*c,o=d*c,a.copy(n).addScaledVector(Vo,r).addScaledVector(qo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zs=class{constructor(e=new k(1/0,1/0,1/0),a=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(ti.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(ti.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=ti.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ti):ti.fromBufferAttribute(s,r),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Of.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Of.copy(n.boundingBox)),Of.applyMatrix4(e.matrixWorld),this.union(Of)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pu),Bf.subVectors(this.max,Pu),Wo.subVectors(e.a,Pu),Xo.subVectors(e.b,Pu),Yo.subVectors(e.c,Pu),Ws.subVectors(Xo,Wo),Xs.subVectors(Yo,Xo),Er.subVectors(Wo,Yo);let a=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-Er.z,Er.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,Er.z,0,-Er.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-Er.y,Er.x,0];return!V0(a,Wo,Xo,Yo,Bf)||(a=[1,0,0,0,1,0,0,0,1],!V0(a,Wo,Xo,Yo,Bf))?!1:(Ff.crossVectors(Ws,Xs),a=[Ff.x,Ff.y,Ff.z],V0(a,Wo,Xo,Yo,Bf))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new k,new k,new k,new k,new k,new k,new k,new k],ti=new k,Of=new Zs,Wo=new k,Xo=new k,Yo=new k,Ws=new k,Xs=new k,Er=new k,Pu=new k,Bf=new k,Ff=new k,Rr=new k;function V0(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){Rr.fromArray(t,s);let o=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),l=e.dot(Rr),u=a.dot(Rr),f=n.dot(Rr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var ha=new k,kf=new lt,II=0,ni=class extends Mi{constructor(e,a,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:II++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Rx,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Tp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)kf.fromBufferAttribute(this,a),kf.applyMatrix3(e),this.setXY(a,kf.x,kf.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix3(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix4(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyNormalMatrix(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.transformDirection(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Ux(e,this.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):Ox(e,this.array)}};var Qu=class extends ni{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var ju=class extends ni{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var Va=class extends ni{constructor(e,a,n){super(new Float32Array(e),a,n)}},wI=new Zs,Nu=new k,q0=new k,Nr=class{constructor(e=new k,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):wI.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nu.subVectors(e,this.center);let a=Nu.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Nu,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(q0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nu.copy(e.center).add(q0)),this.expandByPoint(Nu.copy(e.center).sub(q0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},EI=0,Hn=new qt,W0=new Aa,Zo=new k,Cn=new Zs,Uu=new Zs,Ca=new k,An=class t extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EI++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tI(e)?ju:Qu)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,a,n){return Hn.makeTranslation(e,a,n),this.applyMatrix4(Hn),this}scale(e,a,n){return Hn.makeScale(e,a,n),this.applyMatrix4(Hn),this}lookAt(e){return W0.lookAt(e),W0.updateMatrix(),this.applyMatrix4(W0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Va(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ca),Ca.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Uu.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(Cn.min,Uu.min),Cn.expandByPoint(Ca),Ca.addVectors(Cn.max,Uu.max),Cn.expandByPoint(Ca)):(Cn.expandByPoint(Uu.min),Cn.expandByPoint(Uu.max))}Cn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ca.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ca));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Ca.fromBufferAttribute(o,u),l&&(Zo.fromBufferAttribute(e,u),Ca.add(Zo)),i=Math.max(i,n.distanceToSquared(Ca))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new k,l[N]=new k;let f=new k,p=new k,d=new k,h=new lt,y=new lt,v=new lt,m=new k,c=new k;function g(N,w,D){u[N]=u[w]=u[D]=1,f.fromBufferAttribute(n,N),p.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),h.fromBufferAttribute(s,N),y.fromBufferAttribute(s,w),v.fromBufferAttribute(s,D),p.sub(f),d.sub(f),y.sub(h),v.sub(h);let O=1/(y.x*v.y-v.x*y.y);isFinite(O)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(d,-y.y).multiplyScalar(O),c.copy(d).multiplyScalar(y.x).addScaledVector(p,-v.x).multiplyScalar(O),o[N].add(m),o[w].add(m),o[D].add(m),l[N].add(c),l[w].add(c),l[D].add(c))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,w=S.length;N<w;++N){let D=S[N],O=D.start,V=D.count;for(let P=O,X=O+V;P<X;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new k,T=new k,C=new k,x=new k;function b(N){C.fromBufferAttribute(i,N),x.copy(C);let w=o[N];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),T.crossVectors(x,w);let O=T.dot(l[N])<0?-1:1;r.setXYZW(N,_.x,_.y,_.z,O)}for(let N=0,w=n.count;N<w;++N)u[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==a.count)n=new ni(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,r=new k,o=new k,l=new k,u=new k,f=new k,p=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){let y=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,y),s.fromBufferAttribute(a,v),r.fromBufferAttribute(a,m),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),o.add(f),l.add(f),u.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,h=a.count;d<h;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Ca.fromBufferAttribute(e,a),Ca.normalize(),e.setXYZ(a,Ca.x,Ca.y,Ca.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,p=o.normalized,d=new u.constructor(l.length*f),h=0,y=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*f;for(let c=0;c<f;c++)d[y++]=u[h++]}return new ni(d,f,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,p=u.length;f<p;f++){let d=u[f],h=e(d,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,d=u.length;p<d;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],p=s[u];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=class{constructor(e,a){this.isInterleavedBuffer=!0,this.array=e,this.stride=a,this.count=e!==void 0?e.length/a:0,this.usage=Rx,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,a,n){e*=this.stride,n*=a.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=a.array[n+i];return this}set(e,a=0){return this.array.set(e,a),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=Sb(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[a]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let a=Sb(this.array);e.arrayBuffers[a]===void 0&&(e.arrayBuffers[a]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:a,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sb(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=tr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Ka=new k,$u=class t{constructor(e,a,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=a,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Tp(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let a=0,n=this.data.count;a<n;a++)Ka.fromBufferAttribute(this,a),Ka.applyMatrix4(e),this.setXYZ(a,Ka.x,Ka.y,Ka.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Ka.fromBufferAttribute(this,a),Ka.applyNormalMatrix(e),this.setXYZ(a,Ka.x,Ka.y,Ka.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Ka.fromBufferAttribute(this,a),Ka.transformDirection(e),this.setXYZ(a,Ka.x,Ka.y,Ka.z);return this}getComponent(e,a){let n=this.array[e*this.data.stride+this.offset+a];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,a,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+a]=n,this}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset]=a,this}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+1]=a,this}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+2]=a,this}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+3]=a,this}getX(e){let a=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(a=this._denormalize(a)),a}getY(e){let a=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(a=this._denormalize(a)),a}getZ(e){let a=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(a=this._denormalize(a)),a}getW(e){let a=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(a=this._denormalize(a)),a}setXY(e,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n)),this.data.array[e+0]=a,this.data.array[e+1]=n,this}setXYZ(e,a,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=a,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Yu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return new ni(new this.array.constructor(a),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Ux(e,this.data.array)}_normalize(e){let a=this._normalizationScale;return a!==void 0?Math.round(e*a):Ox(e,this.data.array)}},X0=new k,RI=new k,DI=new $e,ai=class{constructor(e=new k(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=X0.subVectors(n,a).cross(RI.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,n=!0){let i=e.delta(X0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:a.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||DI.getNormalMatrix(e),i=this.coplanarPoint(X0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},PI=0,Li=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PI++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=gl,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dx,this.blendDst=fx,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lL,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sh,this.stencilZFail=sh,this.stencilZPass=sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){qe(`Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){qe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cl=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko,Ou=new k,Jo=new k,Qo=new k,jo=new lt,Bu=new lt,SL=new qt,zf=new k,Fu=new k,Hf=new k,vb=new lt,Y0=new lt,_b=new lt,ec=class extends Aa{constructor(e=new cl){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new An;let a=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sh(a,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new $u(n,3,0,!1)),Ko.setAttribute("uv",new $u(n,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,a){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jo.setFromMatrixScale(this.matrixWorld),SL.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jo.multiplyScalar(-Qo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let r=this.center;Gf(zf.set(-.5,-.5,0),Qo,r,Jo,i,s),Gf(Fu.set(.5,-.5,0),Qo,r,Jo,i,s),Gf(Hf.set(.5,.5,0),Qo,r,Jo,i,s),vb.set(0,0),Y0.set(1,0),_b.set(1,1);let o=e.ray.intersectTriangle(zf,Fu,Hf,!1,Ou);if(o===null&&(Gf(Fu.set(-.5,.5,0),Qo,r,Jo,i,s),Y0.set(0,1),o=e.ray.intersectTriangle(zf,Hf,Fu,!1,Ou),o===null))return;let l=e.ray.origin.distanceTo(Ou);l<e.near||l>e.far||a.push({distance:l,point:Ou.clone(),uv:ts.getInterpolation(Ou,zf,Fu,Hf,vb,Y0,_b,new lt),face:null,object:this})}copy(e,a){return super.copy(e,a),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let a=super.toJSON(e);return a.object.center=this.center.toArray(),a}};function Gf(t,e,a,n,i,s){jo.subVectors(t,a).addScalar(.5).multiply(n),i!==void 0?(Bu.x=s*jo.x-i*jo.y,Bu.y=i*jo.x+s*jo.y):Bu.copy(jo),t.copy(e),t.x+=Bu.x,t.y+=Bu.y,t.applyMatrix4(SL)}var es=new k,Z0=new k,Vf=new k,qf=new k,dl=class{constructor(e=new k,a=new k(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=es.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,a),es.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Z0.copy(e).add(a).multiplyScalar(.5),Vf.copy(a).sub(e).normalize(),qf.copy(this.origin).sub(Z0);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Vf),o=qf.dot(this.direction),l=-qf.dot(Vf),u=qf.lengthSq(),f=Math.abs(1-r*r),p,d,h,y;if(f>0)if(p=r*l-o,d=r*o-l,y=s*f,p>=0)if(d>=-y)if(d<=y){let v=1/f;p*=v,d*=v,h=p*(p+r*d+2*o)+d*(r*p+d+2*l)+u}else d=s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d=-s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d<=-y?(p=Math.max(0,-(-r*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u):d<=y?(p=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+u):(p=Math.max(0,-(r*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u);else d=r>0?-s:s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Z0).addScaledVector(Vf,d),h}intersectSphere(e,a){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),i=es.dot(es)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,a,n,i,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,p=e.x-r.x,d=e.y-r.y,h=e.z-r.z,y=a.x-r.x,v=a.y-r.y,m=a.z-r.z,c=n.x-r.x,g=n.y-r.y,S=n.z-r.z,_=Math.abs(l),T=Math.abs(u),C=Math.abs(f),x,b,N,w,D,O,V,P,X,te,W,ue;if(_>=T&&_>=C?(N=l,O=p,X=y,ue=c,l>=0?(x=u,b=f,w=d,D=h,V=v,P=m,te=g,W=S):(x=f,b=u,w=h,D=d,V=m,P=v,te=S,W=g)):T>=C?(N=u,O=d,X=v,ue=g,u>=0?(x=f,b=l,w=h,D=p,V=m,P=y,te=S,W=c):(x=l,b=f,w=p,D=h,V=y,P=m,te=c,W=S)):(N=f,O=h,X=m,ue=S,f>=0?(x=l,b=u,w=p,D=d,V=y,P=v,te=c,W=g):(x=u,b=l,w=d,D=p,V=v,P=y,te=g,W=c)),N===0)return null;let K=x/N,ne=b/N,re=1/N,Pe=w-K*O,Ye=D-ne*O,Q=V-K*X,xe=P-ne*X,Ae=te-K*ue,Fe=W-ne*ue,Ce=Ae*xe-Fe*Q,Qe=Pe*Fe-Ye*Ae,Ft=Q*Ye-xe*Pe;if(i){if(Ce<0||Qe<0||Ft<0)return null}else if((Ce<0||Qe<0||Ft<0)&&(Ce>0||Qe>0||Ft>0))return null;let ke=Ce+Qe+Ft;if(ke===0)return null;let ht=re*(Ce*O+Qe*X+Ft*ue);return(ke>0?ht<0:ht>0)?null:this.at(ht/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mb=new qt,Dr=new dl,Wf=new Nr,bb=new k,Xf=new k,Yf=new k,Zf=new k,K0=new k,Kf=new k,Lb=new k,Jf=new k,fn=class extends Aa{constructor(e=new An,a=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Kf.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],p=s[l];f!==0&&(K0.fromBufferAttribute(p,e),r?Kf.addScaledVector(K0,f):Kf.addScaledVector(K0.sub(a),f))}a.add(Kf)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wf.copy(n.boundingSphere),Wf.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(Wf.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Wf,bb)===null||Dr.origin.distanceToSquared(bb)>(e.far-e.near)**2))&&(Mb.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Mb),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,Dr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,v=d.length;y<v;y++){let m=d[y],c=r[m.materialIndex],g=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=g,T=S;_<T;_+=3){let C=o.getX(_),x=o.getX(_+1),b=o.getX(_+2);i=Qf(this,c,e,n,u,f,p,C,x,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let y=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=y,c=v;m<c;m+=3){let g=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);i=Qf(this,r,e,n,u,f,p,g,S,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,v=d.length;y<v;y++){let m=d[y],c=r[m.materialIndex],g=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let _=g,T=S;_<T;_+=3){let C=_,x=_+1,b=_+2;i=Qf(this,c,e,n,u,f,p,C,x,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let y=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=y,c=v;m<c;m+=3){let g=m,S=m+1,_=m+2;i=Qf(this,r,e,n,u,f,p,g,S,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function NI(t,e,a,n,i,s,r,o){let l;if(e.side===$a?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===$s,o),l===null)return null;Jf.copy(o),Jf.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Jf);return u<a.near||u>a.far?null:{distance:u,point:Jf.clone(),object:t}}function Qf(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Xf),t.getVertexPosition(l,Yf),t.getVertexPosition(u,Zf);let f=NI(t,e,a,n,Xf,Yf,Zf,Lb);if(f){let p=new k;ts.getBarycoord(Lb,Xf,Yf,Zf,p),i&&(f.uv=ts.getInterpolatedAttribute(i,o,l,u,p,new lt)),s&&(f.uv1=ts.getInterpolatedAttribute(s,o,l,u,p,new lt)),r&&(f.normal=ts.getInterpolatedAttribute(r,o,l,u,p,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new k,materialIndex:0};ts.getNormal(Xf,Yf,Zf,d.normal),f.face=d,f.barycoord=p}return f}var vh=class extends ja{constructor(e=null,a=1,n=1,i,s,r,o,l,u=Ta,f=Ta,p,d){super(null,r,o,l,u,f,i,s,p,d),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=new Nr,UI=new lt(.5,.5),jf=new k,Ks=class{constructor(e=new ai,a=new ai,n=new ai,i=new ai,s=new ai,r=new ai){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Gn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],p=s[5],d=s[6],h=s[7],y=s[8],v=s[9],m=s[10],c=s[11],g=s[12],S=s[13],_=s[14],T=s[15];if(i[0].setComponents(u-r,h-f,c-y,T-g).normalize(),i[1].setComponents(u+r,h+f,c+y,T+g).normalize(),i[2].setComponents(u+o,h+p,c+v,T+S).normalize(),i[3].setComponents(u-o,h-p,c-v,T-S).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(u-l,h-d,c-m,T-_).normalize();else if(i[4].setComponents(u-l,h-d,c-m,T-_).normalize(),a===Gn)i[5].setComponents(u+l,h+d,c+m,T+_).normalize();else if(a===il)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Pr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let a=UI.distanceTo(e.center);return Pr.radius=.7071067811865476+a,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(jf.x=i.normal.x>0?e.max.x:e.min.x,jf.y=i.normal.y>0?e.max.y:e.min.y,jf.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jf)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cb=new qt,_h=class t{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let a=e.cameras,n=this._frustums;for(let i=0;i<a.length;i++){let s=a[i];Cb.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ks),n[i].setFromProjectionMatrix(Cb,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].intersectsBox(e))return!0;return!1}containsPoint(e){let a=this._frustums;for(let n=0;n<this._count;n++)if(a[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let a=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)a[i]===void 0&&(a[i]=new Ks),a[i].copy(n[i]);return this._count=e._count,this}clone(){return new t().copy(this)}};var fl=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new k,bh=new k,Tb=new qt,ku=new dl,$f=new Nr,J0=new k,Ab=new k,tc=class extends Aa{constructor(e=new An,a=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)Mh.fromBufferAttribute(a,i-1),bh.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=Mh.distanceTo(bh);e.setAttribute("lineDistance",new Va(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$f.copy(n.boundingSphere),$f.applyMatrix4(i),$f.radius+=s,e.ray.intersectsSphere($f)===!1)return;Tb.copy(i).invert(),ku.copy(e.ray).applyMatrix4(Tb);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let h=Math.max(0,r.start),y=Math.min(f.count,r.start+r.count);for(let v=h,m=y-1;v<m;v+=u){let c=f.getX(v),g=f.getX(v+1),S=eh(this,e,ku,l,c,g,v);S&&a.push(S)}if(this.isLineLoop){let v=f.getX(y-1),m=f.getX(h),c=eh(this,e,ku,l,v,m,y-1);c&&a.push(c)}}else{let h=Math.max(0,r.start),y=Math.min(d.count,r.start+r.count);for(let v=h,m=y-1;v<m;v+=u){let c=eh(this,e,ku,l,v,v+1,v);c&&a.push(c)}if(this.isLineLoop){let v=eh(this,e,ku,l,y-1,h,y-1);v&&a.push(v)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function eh(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(Mh.fromBufferAttribute(o,i),bh.fromBufferAttribute(o,s),a.distanceSqToSegment(Mh,bh,J0,Ab)>n)return;J0.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(J0);if(!(u<e.near||u>e.far))return{distance:u,point:Ab.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var ac=class extends ja{constructor(e=[],a=Fr,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends ja{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends ja{constructor(e,a,n=ii,i,s,r,o=Ta,l=Ta,u,f=ns,p=1){if(f!==ns&&f!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:p};super(d,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}},ic=class extends ss{constructor(e,a=ii,n=Fr,i,s,r=Ta,o=Ta,l,u=ns){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,a,n,i,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sc=class extends ja{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class t extends An{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],d=0,h=0;y("z","y","x",-1,-1,n,a,e,r,s,0),y("z","y","x",1,-1,n,a,-e,r,s,1),y("x","z","y",1,1,e,n,a,i,r,2),y("x","z","y",1,-1,e,n,-a,i,r,3),y("x","y","z",1,-1,e,a,n,i,s,4),y("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Va(u,3)),this.setAttribute("normal",new Va(f,3)),this.setAttribute("uv",new Va(p,2));function y(v,m,c,g,S,_,T,C,x,b,N){let w=_/x,D=T/b,O=_/2,V=T/2,P=C/2,X=x+1,te=b+1,W=0,ue=0,K=new k;for(let ne=0;ne<te;ne++){let re=ne*D-V;for(let Pe=0;Pe<X;Pe++){let Ye=Pe*w-O;K[v]=Ye*g,K[m]=re*S,K[c]=P,u.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[c]=C>0?1:-1,f.push(K.x,K.y,K.z),p.push(Pe/x),p.push(1-ne/b),W+=1}}for(let ne=0;ne<b;ne++)for(let re=0;re<x;re++){let Pe=d+re+X*ne,Ye=d+re+X*(ne+1),Q=d+(re+1)+X*(ne+1),xe=d+(re+1)+X*ne;l.push(Pe,Ye,xe),l.push(Ye,Q,xe),ue+=6}o.addGroup(h,ue,N),h+=ue,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rc=class t extends An{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,p=e/o,d=a/l,h=[],y=[],v=[],m=[];for(let c=0;c<f;c++){let g=c*d-r;for(let S=0;S<u;S++){let _=S*p-s;y.push(_,-g,0),v.push(0,0,1),m.push(S/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let S=g+u*c,_=g+u*(c+1),T=g+1+u*(c+1),C=g+1+u*c;h.push(S,_,C),h.push(_,T,C)}this.setIndex(h),this.setAttribute("position",new Va(y,3)),this.setAttribute("normal",new Va(v,3)),this.setAttribute("uv",new Va(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},oc=class t extends An{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],f=[],p=e,d=(a-e)/i,h=new k,y=new lt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let c=s+m/n*r;h.x=p*Math.cos(c),h.y=p*Math.sin(c),l.push(h.x,h.y,h.z),u.push(0,0,1),y.x=(h.x/a+1)/2,y.y=(h.y/a+1)/2,f.push(y.x,y.y)}p+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let c=0;c<n;c++){let g=c+m,S=g,_=g+n+1,T=g+n+2,C=g+1;o.push(S,_,C),o.push(_,T,C)}}this.setIndex(o),this.setAttribute("position",new Va(l,3)),this.setAttribute("normal",new Va(u,3)),this.setAttribute("uv",new Va(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function zr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];if(Ib(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone();else if(Array.isArray(i))if(Ib(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[a][n]=s}else e[a][n]=i.slice();else e[a][n]=i}}return e}function qa(t){let e={};for(let a=0;a<t.length;a++){let n=zr(t[a]);for(let i in n)e[i]=n[i]}return e}function Ib(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function OI(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function Bx(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var vL={clone:zr,merge:qa},BI=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FI=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BI,this.fragmentShader=FI,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=OI(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=a[i.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ta().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lh=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lc=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ch=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rL,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function th(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Js=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ah=class extends Js{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$0,endingEnd:$0}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case ex:s=e,o=2*a-n;break;case tx:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ex:r=e,l=2*n-a;break;case tx:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,y=(n-a)/(i-a),v=y*y,m=v*y,c=-d*m+2*d*v-d*y,g=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*y+1,S=(-1-h)*m+(1.5+h)*v+.5*y,_=h*m-h*v;for(let T=0;T!==o;++T)s[T]=c*r[f+T]+g*r[u+T]+S*r[l+T]+_*r[p+T];return s}},Ih=class extends Js{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),p=1-f;for(let d=0;d!==o;++d)s[d]=r[u+d]*p+r[l+d]*f;return s}},wh=class extends Js{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Eh=class extends Js{interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-a)/(i-a),v=1-y;for(let m=0;m!==o;++m)s[m]=r[u+m]*v+r[l+m]*y;return s}let d=o*2,h=e-1;for(let y=0;y!==o;++y){let v=r[u+y],m=r[l+y],c=h*d+y*2,g=p[c],S=p[c+1],_=e*d+y*2,T=f[_],C=f[_+1],x=zI(n,a,g,T,i);s[y]=_L(x,v,S,C,m)}return s}};function _L(t,e,a,n,i){let s=1-t;return s*s*s*e+3*s*s*t*a+3*s*t*t*n+t*t*t*i}function kI(t,e,a,n,i){let s=1-t;return 3*s*s*(a-e)+6*s*t*(n-a)+3*t*t*(i-n)}function zI(t,e,a,n,i){let s=(t-e)/(i-e);for(let r=0;r<8;r++){let o=_L(s,e,a,n,i)-t;if(Math.abs(o)<1e-10)break;let l=kI(s,e,a,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var In=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(a,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),th(e.settings)&&(n.settings={inTangents:$o(e.settings.inTangents,Array),outTangents:$o(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let a=new Eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(a.inTangents=this.settings.inTangents,a.outTangents=this.settings.outTangents),a}setInterpolation(e){let a;switch(e){case Vu:a=this.InterpolantFactoryMethodDiscrete;break;case mh:a=this.InterpolantFactoryMethodLinear;break;case ih:a=this.InterpolantFactoryMethodSmooth;break;case j0:a=this.InterpolantFactoryMethodBezier;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vu;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return ih;case this.InterpolantFactoryMethodBezier:return j0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e;th(this.settings)&&(wb(this.settings.inTangents,e),wb(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e;th(this.settings)&&(Eb(this.settings.inTangents,e),Eb(this.settings.outTangents,e))}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&aI(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Ze("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ih,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let y=0;y!==n;++y){let v=a[p+y];if(v!==a[d+y]||v!==a[h+y]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,d=r*n;for(let h=0;h!==n;++h)a[d+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,th(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wb(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]+=e}function Eb(t,e){for(let a=0,n=t.length;a!==n;a+=2)t[a]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=mh;var Qs=class extends In{constructor(e,a,n){super(e,a,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Vu;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Rh.prototype.ValueTypeName="color";var Dh=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Dh.prototype.ValueTypeName="number";var Ph=class extends Js{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)bi.slerpFlat(s,0,r,u-o,r,u,l);return s}},uc=class extends In{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};uc.prototype.ValueTypeName="quaternion";uc.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends In{constructor(e,a,n){super(e,a,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Vu;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Nh.prototype.ValueTypeName="vector";var Uh=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=u.length;p<d;p+=2){let h=u[p],y=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ML=new Uh,Oh=class{constructor(e){this.manager=e!==void 0?e:ML,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var hl=class extends Aa{static registerNode(e){this.prototype._lightNode=e}constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=a}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,a}},cc=class extends hl{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Aa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}toJSON(e){let a=super.toJSON(e);return a.object.groundColor=this.groundColor.getHex(),a}},Q0=new qt,Rb=new k,Db=new k,dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ta(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera;Rb.setFromMatrixPosition(e.matrixWorld),a.position.copy(Rb),Db.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Db),a.updateMatrixWorld(),this._updateMatrix(a,this.matrix,this._frustum)}_updateMatrix(e,a,n,i){Q0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Q0,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,u=i?i.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):a.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),a.multiply(Q0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new k,nh=new bi,vi=new k,fc=class extends Aa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,nh,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,nh,vi.set(1,1,1)).invert()}updateWorldMatrix(e,a,n=!1){super.updateWorldMatrix(e,a,n),this.matrixWorld.decompose(ah,nh,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,nh,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ys=new k,Pb=new lt,Nb=new lt,Ga=class extends fc{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=rl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,a){return this.getViewBounds(e,Pb,Nb),a.subVectors(Nb,Pb)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Hu*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}};var ax=class extends dc{constructor(){super(new Ga(90,1,.5,500)),this.isPointLightShadow=!0}},hc=class extends hl{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ax}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.distance=this.distance,a.object.decay=this.decay,a.object.shadow=this.shadow.toJSON(),a}},pc=class extends fc{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},nx=class extends dc{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mc=class extends hl{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Aa.DEFAULT_UP),this.updateMatrix(),this.target=new Aa,this.shadow=new nx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let a=super.toJSON(e);return a.object.shadow=this.shadow.toJSON(),a.object.target=this.target.uuid,a}};var el=-90,tl=1,pl=class extends Aa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ga(el,tl,e,a);i.layers=this.layers,this.add(i);let s=new Ga(el,tl,e,a);s.layers=this.layers,this.add(s);let r=new Ga(el,tl,e,a);r.layers=this.layers,this.add(r);let o=new Ga(el,tl,e,a);o.layers=this.layers,this.add(o);let l=new Ga(el,tl,e,a);l.layers=this.layers,this.add(l);let u=new Ga(el,tl,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,r),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,u),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(a,f),e.setRenderTarget(p,d,h),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Bh=class extends Ga{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fx="\\[\\]\\.:\\/",HI=new RegExp("["+Fx+"]","g"),kx="[^"+Fx+"]",GI="[^"+Fx.replace("\\.","")+"]",VI=/((?:WC+[\/:])*)/.source.replace("WC",kx),qI=/(WCOD+)?/.source.replace("WCOD",GI),WI=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kx),XI=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kx),YI=new RegExp("^"+VI+qI+WI+XI+"$"),ZI=["material","materials","bones","map"],ix=class{constructor(e,a,n){let i=n||jt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},jt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HI,"")}static parseTrackName(e){let a=YI.exec(e);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ZI.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;Ze("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=ix;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tP=new Float32Array(1);var Ub=new qt,gc=class{constructor(e,a,n=0,i=1/0){this.ray=new dl(e,a),this.near=n,this.far=i,this.camera=null,this.layers=new ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,a){this.ray.set(e,a)}setFromCamera(e,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,a.projectionMatrix.elements[14]).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):Ze("Raycaster: Unsupported camera type: "+a.type)}setFromXRController(e){return Ub.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ub),this}intersectObject(e,a=!0,n=[]){return sx(e,this,n,a),n.sort(Ob),n}intersectObjects(e,a=!0,n=[]){for(let i=0,s=e.length;i<s;i++)sx(e[i],this,n,a);return n.sort(Ob),n}};function Ob(t,e){return t.distance-e.distance}function sx(t,e,a,n){let i=!0;if(t.layers.test(e.layers)&&t.raycast(e,a)===!1&&(i=!1),i===!0&&n===!0){let s=t.children;for(let r=0,o=s.length;r<o;r++)sx(s[r],e,a,!0)}}var xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let a=performance.now();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}};var Wx=class Wx{constructor(e,a,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,a,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,a=0){for(let n=0;n<4;n++)this.elements[n]=e[n+a];return this}set(e,a,n,i){let s=this.elements;return s[0]=e,s[2]=a,s[1]=n,s[3]=i,this}};Wx.prototype.isMatrix2=!0;var rx=Wx;function zx(t,e,a,n){let i=KI(n);switch(a){case Cx:return t*e;case Ax:return t*e/i.components*i.byteLength;case Xh:return t*e/i.components*i.byteLength;case er:return t*e*2/i.components*i.byteLength;case Yh:return t*e*2/i.components*i.byteLength;case Tx:return t*e*3/i.components*i.byteLength;case oi:return t*e*4/i.components*i.byteLength;case Zh:return t*e*4/i.components*i.byteLength;case _c:case Mc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case bc:case Lc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Jh:case jh:return Math.max(t,16)*Math.max(e,8)/4;case Kh:case Qh:return Math.max(t,8)*Math.max(e,8)/2;case $h:case ep:case ap:case np:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case tp:case Cc:case ip:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case up:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case cp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case dp:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case fp:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case gp:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case xp:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case yp:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Sp:case vp:case _p:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Mp:case bp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Tc:case Lp:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function KI(t){switch(t){case hn:case _x:return{byteLength:1,components:1};case yl:case Mx:case ri:return{byteLength:2,components:1};case qh:case Wh:return{byteLength:2,components:4};case ii:case Vh:case si:return{byteLength:4,components:1};case bx:case Lx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qL(){let t=null,e=!1,a=null,n=null;function i(s,r){n=t.requestAnimationFrame(i),a(s,r)}return{start:function(){e!==!0&&a!==null&&t!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function QI(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,p=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let f=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,f);else{p.sort((h,y)=>h.start-y.start);let d=0;for(let h=1;h<p.length;h++){let y=p[d],v=p[h];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++d,p[d]=v)}p.length=d+1;for(let h=0,y=p.length;h<y;h++){let v=p[h];t.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var jI=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$I=`#ifdef USE_ALPHAHASH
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
#endif`,ew=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iw=`#ifdef USE_AOMAP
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
#endif`,sw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rw=`#ifdef USE_BATCHING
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
#endif`,ow=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dw=`#ifdef USE_IRIDESCENCE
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
#endif`,fw=`#ifdef USE_BUMPMAP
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
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_w=`#define PI 3.141592653589793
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
} // validated`,Mw=`vec3 transformedNormal = objectNormal;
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
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Aw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ww=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ow=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fw=`#ifdef USE_GRADIENTMAP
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
}`,kw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vw=`#ifdef USE_ENVMAP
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
#endif`,qw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zw=`PhysicalMaterial material;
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
#endif`,Kw=`uniform sampler2D dfgLUT;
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
}`,Jw=`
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
#endif`,Qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,jw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$w=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oE=`#if defined( USE_POINTS_UV )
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
#endif`,lE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dE=`#if defined( USE_MORPHCOLORS )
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
#endif`,fE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`#ifdef USE_MORPHTARGETS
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
#endif`,pE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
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
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ME=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OE=`float getShadowMask() {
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
}`,BE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FE=`#ifdef USE_SKINNING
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
#endif`,kE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zE=`#ifdef USE_SKINNING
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
#endif`,HE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WE=`#ifdef USE_TRANSMISSION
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
#endif`,XE=`#ifdef USE_TRANSMISSION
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jE=`uniform sampler2D t2D;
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
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eR=`uniform float backgroundBlurriness;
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
}`,tR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nR=`#include <common>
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
}`,iR=`#if DEPTH_PACKING == 3200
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
}`,sR=`#define DISTANCE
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
}`,rR=`#define DISTANCE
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
}`,oR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uR=`uniform float scale;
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
}`,cR=`uniform vec3 diffuse;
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
}`,dR=`#include <common>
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
}`,fR=`uniform vec3 diffuse;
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
}`,hR=`#define LAMBERT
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
}`,pR=`#define LAMBERT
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
}`,mR=`#define MATCAP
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
}`,gR=`#define MATCAP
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
}`,xR=`#define NORMAL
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
}`,yR=`#define NORMAL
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
}`,SR=`#define PHONG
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
}`,vR=`#define PHONG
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
}`,_R=`#define STANDARD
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
}`,MR=`#define STANDARD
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
}`,bR=`#define TOON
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
}`,LR=`#define TOON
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
}`,CR=`uniform float size;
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
}`,TR=`uniform vec3 diffuse;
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
}`,AR=`#include <common>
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
}`,IR=`uniform vec3 color;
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
}`,wR=`uniform float rotation;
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
}`,ER=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:jI,alphahash_pars_fragment:$I,alphamap_fragment:ew,alphamap_pars_fragment:tw,alphatest_fragment:aw,alphatest_pars_fragment:nw,aomap_fragment:iw,aomap_pars_fragment:sw,batching_pars_vertex:rw,batching_vertex:ow,begin_vertex:lw,beginnormal_vertex:uw,bsdfs:cw,iridescence_fragment:dw,bumpmap_pars_fragment:fw,clipping_planes_fragment:hw,clipping_planes_pars_fragment:pw,clipping_planes_pars_vertex:mw,clipping_planes_vertex:gw,color_fragment:xw,color_pars_fragment:yw,color_pars_vertex:Sw,color_vertex:vw,common:_w,defaultnormal_vertex:Mw,displacementmap_pars_vertex:bw,displacementmap_vertex:Lw,emissivemap_fragment:Cw,emissivemap_pars_fragment:Tw,colorspace_fragment:Aw,colorspace_pars_fragment:Iw,envmap_fragment:ww,envmap_common_pars_fragment:Ew,envmap_pars_fragment:Rw,envmap_pars_vertex:Dw,envmap_physical_pars_fragment:Vw,envmap_vertex:Pw,fog_vertex:Nw,fog_pars_vertex:Uw,fog_fragment:Ow,fog_pars_fragment:Bw,gradientmap_pars_fragment:Fw,lightmap_pars_fragment:kw,lights_lambert_fragment:zw,lights_lambert_pars_fragment:Hw,lights_pars_begin:Gw,lights_toon_fragment:qw,lights_toon_pars_fragment:Ww,lights_phong_fragment:Xw,lights_phong_pars_fragment:Yw,lights_physical_fragment:Zw,lights_physical_pars_fragment:Kw,lights_fragment_begin:Jw,lights_fragment_maps:Qw,lights_fragment_end:jw,lightprobes_pars_fragment:$w,logdepthbuf_fragment:eE,logdepthbuf_pars_fragment:tE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:nE,map_fragment:iE,map_pars_fragment:sE,map_particle_fragment:rE,map_particle_pars_fragment:oE,metalnessmap_fragment:lE,metalnessmap_pars_fragment:uE,morphinstance_vertex:cE,morphcolor_vertex:dE,morphnormal_vertex:fE,morphtarget_pars_vertex:hE,morphtarget_vertex:pE,normal_fragment_begin:mE,normal_fragment_maps:gE,normal_pars_fragment:xE,normal_pars_vertex:yE,normal_vertex:SE,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:ME,clearcoat_pars_fragment:bE,iridescence_pars_fragment:LE,opaque_fragment:CE,packing:TE,premultiplied_alpha_fragment:AE,project_vertex:IE,dithering_fragment:wE,dithering_pars_fragment:EE,roughnessmap_fragment:RE,roughnessmap_pars_fragment:DE,shadowmap_pars_fragment:PE,shadowmap_pars_vertex:NE,shadowmap_vertex:UE,shadowmask_pars_fragment:OE,skinbase_vertex:BE,skinning_pars_vertex:FE,skinning_vertex:kE,skinnormal_vertex:zE,specularmap_fragment:HE,specularmap_pars_fragment:GE,tonemapping_fragment:VE,tonemapping_pars_fragment:qE,transmission_fragment:WE,transmission_pars_fragment:XE,uv_pars_fragment:YE,uv_pars_vertex:ZE,uv_vertex:KE,worldpos_vertex:JE,background_vert:QE,background_frag:jE,backgroundCube_vert:$E,backgroundCube_frag:eR,cube_vert:tR,cube_frag:aR,depth_vert:nR,depth_frag:iR,distance_vert:sR,distance_frag:rR,equirect_vert:oR,equirect_frag:lR,linedashed_vert:uR,linedashed_frag:cR,meshbasic_vert:dR,meshbasic_frag:fR,meshlambert_vert:hR,meshlambert_frag:pR,meshmatcap_vert:mR,meshmatcap_frag:gR,meshnormal_vert:xR,meshnormal_frag:yR,meshphong_vert:SR,meshphong_frag:vR,meshphysical_vert:_R,meshphysical_frag:MR,meshtoon_vert:bR,meshtoon_frag:LR,points_vert:CR,points_frag:TR,shadow_vert:AR,shadow_frag:IR,sprite_vert:wR,sprite_frag:ER},Ie={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ii={basic:{uniforms:qa([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:qa([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:qa([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:qa([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:qa([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:qa([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:qa([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:qa([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:qa([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:qa([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:qa([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:qa([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:qa([Ie.lights,Ie.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ii.physical={uniforms:qa([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Ap={r:0,b:0,g:0},RR=new qt,WL=new $e;WL.set(-1,0,0,0,1,0,0,0,1);function DR(t,e,a,n,i,s){let r=new ct(0),o=i===!0?0:1,l,u,f=null,p=0,d=null;function h(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){let _=g.backgroundBlurriness>0;S=e.get(S,_)}return S}function y(g){let S=!1,_=h(g);_===null?m(r,o):_&&_.isColor&&(m(_,1),S=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?a.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(g,S){let _=h(S);_&&_.isCubeTexture?(u===void 0&&(u=new fn(new rs(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:zr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:$a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(RR.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(WL),u.material.toneMapped=_t.getTransfer(_.colorSpace)!==Pt,(f!==_||p!==_.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,f=_,p=_.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fn(new rc(2,2),new Ci({name:"BackgroundMaterial",uniforms:zr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=_,p=_.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function m(g,S){g.getRGB(Ap,Bx(t)),a.buffers.color.setClear(Ap.r,Ap.g,Ap.b,S,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,S=1){r.set(g),o=S,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(r,o)},render:y,addToRenderList:v,dispose:c}}function PR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(D,O,V,P,X){let te=!1,W=p(D,P,V,O);s!==W&&(s=W,u(s.object)),te=h(D,P,V,X),te&&y(D,P,V,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(te||r)&&(r=!1,_(D,O,V,P),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function u(D){return t.bindVertexArray(D)}function f(D){return t.deleteVertexArray(D)}function p(D,O,V,P){let X=P.wireframe===!0,te=n[O.id];te===void 0&&(te={},n[O.id]=te);let W=D.isInstancedMesh===!0?D.id:0,ue=te[W];ue===void 0&&(ue={},te[W]=ue);let K=ue[V.id];K===void 0&&(K={},ue[V.id]=K);let ne=K[X];return ne===void 0&&(ne=d(l()),K[X]=ne),ne}function d(D){let O=[],V=[],P=[];for(let X=0;X<a;X++)O[X]=0,V[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:P,object:D,attributes:{},index:null}}function h(D,O,V,P){let X=s.attributes,te=O.attributes,W=0,ue=V.getAttributes();for(let K in ue)if(ue[K].location>=0){let re=X[K],Pe=te[K];if(Pe===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Pe=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Pe=D.instanceColor)),re===void 0||re.attribute!==Pe||Pe&&re.data!==Pe.data)return!0;W++}return s.attributesNum!==W||s.index!==P}function y(D,O,V,P){let X={},te=O.attributes,W=0,ue=V.getAttributes();for(let K in ue)if(ue[K].location>=0){let re=te[K];re===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let Pe={};Pe.attribute=re,re&&re.data&&(Pe.data=re.data),X[K]=Pe,W++}s.attributes=X,s.attributesNum=W,s.index=P}function v(){let D=s.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function m(D){c(D,0)}function c(D,O){let V=s.newAttributes,P=s.enabledAttributes,X=s.attributeDivisors;V[D]=1,P[D]===0&&(t.enableVertexAttribArray(D),P[D]=1),X[D]!==O&&(t.vertexAttribDivisor(D,O),X[D]=O)}function g(){let D=s.newAttributes,O=s.enabledAttributes;for(let V=0,P=O.length;V<P;V++)O[V]!==D[V]&&(t.disableVertexAttribArray(V),O[V]=0)}function S(D,O,V,P,X,te,W){W===!0?t.vertexAttribIPointer(D,O,V,X,te):t.vertexAttribPointer(D,O,V,P,X,te)}function _(D,O,V,P){v();let X=P.attributes,te=V.getAttributes(),W=O.defaultAttributeValues;for(let ue in te){let K=te[ue];if(K.location>=0){let ne=X[ue];if(ne===void 0&&(ue==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ue==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let re=ne.normalized,Pe=ne.itemSize,Ye=e.get(ne);if(Ye===void 0)continue;let Q=Ye.buffer,xe=Ye.type,Ae=Ye.bytesPerElement,Fe=xe===t.INT||xe===t.UNSIGNED_INT||ne.gpuType===Vh;if(ne.isInterleavedBufferAttribute){let Ce=ne.data,Qe=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Ft=ne.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let ke=0;ke<K.locationSize;ke++)c(K.location+ke,Ce.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ke=0;ke<K.locationSize;ke++)m(K.location+ke);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let ke=0;ke<K.locationSize;ke++)S(K.location+ke,Pe/K.locationSize,xe,re,Qe*Ae,(Ft+Pe/K.locationSize*ke)*Ae,Fe)}else{if(ne.isInstancedBufferAttribute){for(let Ce=0;Ce<K.locationSize;Ce++)c(K.location+Ce,ne.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ce=0;Ce<K.locationSize;Ce++)m(K.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Ce=0;Ce<K.locationSize;Ce++)S(K.location+Ce,Pe/K.locationSize,xe,re,Pe*Ae,Pe/K.locationSize*Ce*Ae,Fe)}}else if(W!==void 0){let re=W[ue];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(K.location,re);break;case 3:t.vertexAttrib3fv(K.location,re);break;case 4:t.vertexAttrib4fv(K.location,re);break;default:t.vertexAttrib1fv(K.location,re)}}}}g()}function T(){N();for(let D in n){let O=n[D];for(let V in O){let P=O[V];for(let X in P){let te=P[X];for(let W in te)f(te[W].object),delete te[W];delete P[X]}}delete n[D]}}function C(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let P=O[V];for(let X in P){let te=P[X];for(let W in te)f(te[W].object),delete te[W];delete P[X]}}delete n[D.id]}function x(D){for(let O in n){let V=n[O];for(let P in V){let X=V[P];if(X[D.id]===void 0)continue;let te=X[D.id];for(let W in te)f(te[W].object),delete te[W];delete X[D.id]}}}function b(D){for(let O in n){let V=n[O],P=D.isInstancedMesh===!0?D.id:0,X=V[P];if(X!==void 0){for(let te in X){let W=X[te];for(let ue in W)f(W[ue].object),delete W[ue];delete X[te]}delete V[P],Object.keys(V).length===0&&delete n[O]}}}function N(){w(),r=!0,s!==i&&(s=i,u(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function NR(t,e,a){let n;function i(l){n=l}function s(l,u){t.drawArrays(n,l,u),a.update(u,n,1)}function r(l,u,f){f!==0&&(t.drawArraysInstanced(n,l,u,f),a.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];a.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function UR(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(x){return!(x!==oi&&n.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hn&&x!==si&&!b&&n.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(qe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=a.logarithmicDepthBuffer===!0&&p===!1;a.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&p===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:C}}function OR(t){let e=this,a=null,n=0,i=!1,s=!1,r=new ai,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||i;return i=d,n=p.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){a=f(p,d,0)},this.setState=function(p,d,h){let y=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,c=t.get(p);if(!i||y===null||y.length===0||s&&!m)s?f(null):u();else{let g=s?0:n,S=g*4,_=c.clippingState||null;l.value=_,_=f(y,d,S,h);for(let T=0;T!==S;++T)_[T]=a[T];c.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,h,y){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,y!==!0||m===null){let c=h+v*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let S=0,_=h;S!==v;++S,_+=4)r.copy(p[S]).applyMatrix4(g,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var wc=class extends Tn{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ac(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rs(5,5,5),s=new Ci({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$a,blending:Or});s.uniforms.tEquirect.value=a;let r=new fn(i,s),o=a.minFilter;return a.minFilter===os&&(a.minFilter=Qa),new pl(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},bL=256,BR=3,FR=20,XL=256,YL=16,kR=3,zR=new k,HR=new ct,wp=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pl(1,10,null),this._boxMesh=new fn(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=zR}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),f=this._getSourceTarget(!0);a>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,y=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(HR));let m=new pl(n,i,f);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=y,e.background=v,a>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,a)),this._applyPMREM(u),u}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=TL(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=CL(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(bL,Nx(e))}_fromTexture(e,a){e.mapping===Fr||e.mapping===xl?this._setSize(e.image.length===0?bL:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,a=LL(e,!1,!1),n=Math.log2(e)-BR;for(let i=0;i<=n;i++)a.texture.mipmaps.push({width:e>>i,height:e>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){let a=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==a||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=LL(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=a;let r=e.width>>a;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===Fr||e.mapping===xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=TL()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=CL()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=GR(),this._integrationMaterial=VR());let a=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/YL);for(let r=0;r<=n;r++){let o=t.lodToRoughness(r,n);if(r>n-kR)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(XL*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=qR());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function LL(t,e,a){return new wc(t,{minFilter:os,generateMipmaps:e,type:ri,colorSpace:qu,depthBuffer:a})}function Ec(t,e,a){return new Ci({name:t,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:a,side:$a,blending:Or,depthTest:!1,depthWrite:!1})}function GR(){return Ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${XL}u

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
	`)}function VR(){return Ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:YL}},`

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
	`)}function qR(){return Ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FR}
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
	`)}function CL(){return Ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function TL(){return Ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function WR(t){let e=new WeakMap,a=new WeakMap,n=null;function i(d,h=!1){return d==null?null:h?r(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===zh||h===Hh)if(e.has(d)){let y=e.get(d).texture;return o(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let v=new wc(y.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",u),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,y=h===zh||h===Hh,v=h===Fr||h===xl;if(y||v){let m=a.get(d),c=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==c)return n===null&&(n=new wp(t)),m=y?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,a.set(d,m),m.texture;if(m!==void 0)return m.texture;{let g=d.image;return y&&g&&g.height>0||v&&g&&l(g)?(n===null&&(n=new wp(t)),m=y?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,a.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function o(d,h){return h===zh?d.mapping=Fr:h===Hh&&(d.mapping=xl),d}function l(d){let h=0,y=6;for(let v=0;v<y;v++)d[v]!==void 0&&h++;return h===y}function u(d){let h=d.target;h.removeEventListener("dispose",u);let y=e.get(h);y!==void 0&&(e.delete(h),y.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let y=a.get(h);y!==void 0&&(a.delete(h),y.dispose())}function p(){e=new WeakMap,a=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function XR(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i=t.getExtension(n);return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&zu("WebGLRenderer: "+n+" extension not supported."),i}}}function YR(t,e,a,n){let i={},s=new WeakMap,r=new FinalizationRegistry(y=>delete i[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete i[y.id],r.unregister(y);let v=s.get(y);v&&(e.remove(v),s.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function u(y,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),r.register(v,v.id,v),a.memory.geometries++),v}function f(y){let v=y.attributes;for(let m in v)e.update(v[m],t.ARRAY_BUFFER)}function p(y){let v=y.index,m=y.attributes.position,c=0;if(m===void 0)return;let g=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?ju:Qu,_=new S(Math.ceil(g/3)*6,1),T=_.array;if(v!==null){let x=v.array;c=v.version;for(let b=0,N=0;b<g;b+=3){let w=x[b+0],D=x[b+1],O=x[b+2];T[N++]=w,T[N++]=D,T[N++]=D,T[N++]=O,T[N++]=O,T[N++]=w}}else{c=m.version;for(let x=0,b=0;x<g;x+=3){let N=x+0,w=x+1,D=x+2;T[b++]=N,T[b++]=w,T[b++]=w,T[b++]=D,T[b++]=D,T[b++]=N}}_.version=c;let C=s.get(y);C&&e.remove(C),s.set(y,_)}function d(y){let v=s.get(y);if(v){let m=y.index;m!==null&&v.version<m.version&&p(y)}else p(y);return s.get(y)}function h(){for(let y in i){let v=i[y].deref();v!==void 0&&l(v)}}return{get:u,update:f,getWireframeAttribute:d,dispose:h}}function ZR(t,e,a){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,d){t.drawElements(n,d,s,p*r),a.update(d,n,1)}function u(p,d,h){h!==0&&(t.drawElementsInstanced(n,d,s,p*r,h),a.update(d,n,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];a.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function KR(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:Ze("WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function JR(t,e,a){let n=new WeakMap,i=new ta;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==p){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],S=0;h===!0&&(S=1),y===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*T*4*p),x=new Zu(C,_,T,p);x.type=si,x.needsUpdate=!0;let b=S*4;for(let w=0;w<p;w++){let D=m[w],O=c[w],V=g[w],P=_*T*4*w;for(let X=0;X<D.count;X++){let te=X*b;h===!0&&(i.fromBufferAttribute(D,X),C[P+te+0]=i.x,C[P+te+1]=i.y,C[P+te+2]=i.z,C[P+te+3]=0),y===!0&&(i.fromBufferAttribute(O,X),C[P+te+4]=i.x,C[P+te+5]=i.y,C[P+te+6]=i.z,C[P+te+7]=0),v===!0&&(i.fromBufferAttribute(V,X),C[P+te+8]=i.x,C[P+te+9]=i.y,C[P+te+10]=i.z,C[P+te+11]=V.itemSize===4?i.w:1)}}d={count:p,texture:x,size:new lt(_,T)},n.set(o,d),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];let y=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function QR(t,e,a,n,i){let s=new WeakMap;function r(u){let f=i.render.frame,p=u.geometry,d=e.get(u,p);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(a.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&a.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let h=u.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return d}function o(){s=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),a.remove(f.instanceMatrix),f.instanceColor!==null&&a.remove(f.instanceColor)}return{update:r,dispose:o}}var jR={[px]:"LINEAR_TONE_MAPPING",[mx]:"REINHARD_TONE_MAPPING",[gx]:"CINEON_TONE_MAPPING",[Sc]:"ACES_FILMIC_TONE_MAPPING",[yx]:"AGX_TONE_MAPPING",[Sx]:"NEUTRAL_TONE_MAPPING",[xx]:"CUSTOM_TONE_MAPPING"};function $R(t,e,a,n,i,s){let r=new Tn(e,a,{type:t,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,f=new An;f.setAttribute("position",new Va([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Va([0,2,0,0,2,0],2));let p=new Lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fn(f,p),h=new pc(-1,1,1,-1,0,1),y=null,v=null,m=!1,c,g=null,S=[],_=!1;this.setSize=function(T,C){r.setSize(T,C),o!==null&&o.setSize(T,C),l!==null&&l.setSize(T,C);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(T,C)}},this.setEffects=function(T){S=T,_=S.length>0&&S[0].isRenderPass===!0;let C=r.width,x=r.height;S.length>0&&o===null&&(o=new Tn(C,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(C,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&S.some(N=>N.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&u===null&&(u=new ss(C,x),s===!0&&(u.format=ls,u.type=kr)),r.dispose(),r.depthTexture=b?u:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let N=0;N<S.length;N++){let w=S[N];w.setSize&&w.setSize(C,x),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(u)}},this.begin=function(T,C){if(m||T.toneMapping===Ti&&S.length===0)return!1;if(g=C,C!==null){let x=C.width,b=C.height;(r.width!==x||r.height!==b)&&this.setSize(x,b)}return _===!1&&T.setRenderTarget(r),c=T.toneMapping,T.toneMapping=Ti,!0},this.hasRenderPass=function(){return _},this.end=function(T,C){T.toneMapping=c,m=!0;let x=r,b=o;for(let N=0;N<S.length;N++){let w=S[N];w.enabled!==!1&&(w.render(T,b,x,C),w.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(y!==T.outputColorSpace||v!==T.toneMapping){y=T.outputColorSpace,v=T.toneMapping,p.defines={},_t.getTransfer(y)===Pt&&(p.defines.SRGB_TRANSFER="");let N=jR[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(g),T.render(d,h),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var ZL=new ja,KL=new ss(1,1),JL=new ic(1),QL=new Zu,jL=new yh,$L=new ac,AL=[],IL=[],wL=new Float32Array(16),EL=new Float32Array(9),RL=new Float32Array(4);function vl(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=AL[i];if(s===void 0&&(s=new Float32Array(i),AL[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function xa(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function ya(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Rp(t,e){let a=IL[e];a===void 0&&(a=new Int32Array(e),IL[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function e2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function t2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2fv(this.addr,e),ya(a,e)}}function a2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(xa(a,e))return;t.uniform3fv(this.addr,e),ya(a,e)}}function n2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4fv(this.addr,e),ya(a,e)}}function i2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),ya(a,e)}else{if(xa(a,n))return;RL.set(n),t.uniformMatrix2fv(this.addr,!1,RL),ya(a,n)}}function s2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),ya(a,e)}else{if(xa(a,n))return;EL.set(n),t.uniformMatrix3fv(this.addr,!1,EL),ya(a,n)}}function r2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),ya(a,e)}else{if(xa(a,n))return;wL.set(n),t.uniformMatrix4fv(this.addr,!1,wL),ya(a,n)}}function o2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function l2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2iv(this.addr,e),ya(a,e)}}function u2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3iv(this.addr,e),ya(a,e)}}function c2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4iv(this.addr,e),ya(a,e)}}function d2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function f2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2uiv(this.addr,e),ya(a,e)}}function h2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3uiv(this.addr,e),ya(a,e)}}function p2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4uiv(this.addr,e),ya(a,e)}}function Dp(t){return t.version===0&&(t.compareFunction=Ex,t.needsUpdate=!0),t}function m2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?s=Dp(KL):s=ZL,a.setTexture2D(e||s,i)}function g2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||jL,i)}function x2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Dp(JL):s=$L,a.setTextureCube(e||s,i)}function y2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||QL,i)}function S2(t){switch(t){case 5126:return e2;case 35664:return t2;case 35665:return a2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return l2;case 35668:case 35672:return u2;case 35669:case 35673:return c2;case 5125:return d2;case 36294:return f2;case 36295:return h2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return y2}}function v2(t,e){t.uniform1fv(this.addr,e)}function _2(t,e){let a=vl(e,this.size,2);t.uniform2fv(this.addr,a)}function M2(t,e){let a=vl(e,this.size,3);t.uniform3fv(this.addr,a)}function b2(t,e){let a=vl(e,this.size,4);t.uniform4fv(this.addr,a)}function L2(t,e){let a=vl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function C2(t,e){let a=vl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function T2(t,e){let a=vl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function A2(t,e){t.uniform1iv(this.addr,e)}function I2(t,e){t.uniform2iv(this.addr,e)}function w2(t,e){t.uniform3iv(this.addr,e)}function E2(t,e){t.uniform4iv(this.addr,e)}function R2(t,e){t.uniform1uiv(this.addr,e)}function D2(t,e){t.uniform2uiv(this.addr,e)}function P2(t,e){t.uniform3uiv(this.addr,e)}function N2(t,e){t.uniform4uiv(this.addr,e)}function U2(t,e,a){let n=this.cache,i=e.length,s=Rp(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),ya(n,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Dp(KL):r=ZL;for(let o=0;o!==i;++o)a.setTexture2D(e[o]||r,s[o])}function O2(t,e,a){let n=this.cache,i=e.length,s=Rp(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),ya(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||jL,s[r])}function B2(t,e,a){let n=this.cache,i=e.length,s=Rp(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),ya(n,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Dp(JL):r=$L;for(let o=0;o!==i;++o)a.setTextureCube(e[o]||r,s[o])}function F2(t,e,a){let n=this.cache,i=e.length,s=Rp(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),ya(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||QL,s[r])}function k2(t){switch(t){case 5126:return v2;case 35664:return _2;case 35665:return M2;case 35666:return b2;case 35674:return L2;case 35675:return C2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return I2;case 35668:case 35672:return w2;case 35669:case 35673:return E2;case 5125:return R2;case 36294:return D2;case 36295:return P2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return F2}}var Zx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=S2(a.type)}},Kx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=k2(a.type)}},Jx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},Xx=/(\w+)(\])?(\[|\.)?/g;function DL(t,e){t.seq.push(e),t.map[e.id]=e}function z2(t,e,a){let n=t.name,i=n.length;for(Xx.lastIndex=0;;){let s=Xx.exec(n),r=Xx.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){DL(a,u===void 0?new Zx(o,t,e):new Kx(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new Jx(o),DL(a,p)),a=p}}}var Sl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(a,r),l=e.getUniformLocation(a,o.name);z2(o,l,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function PL(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var H2=37297,G2=0;function V2(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var NL=new $e;function q2(t){_t._getMatrix(NL,_t.workingColorSpace,t);let e=`mat3( ${NL.elements.map(a=>a.toFixed(4))} )`;switch(_t.getTransfer(t)){case Wu:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function UL(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+V2(t.getShaderSource(e),o)}else return s}function W2(t,e){let a=q2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X2={[px]:"Linear",[mx]:"Reinhard",[gx]:"Cineon",[Sc]:"ACESFilmic",[yx]:"AgX",[Sx]:"Neutral",[xx]:"Custom"};function Y2(t,e){let a=X2[e];return a===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Ip=new k;function Z2(){_t.getLuminanceCoefficients(Ip);let t=Ip.x.toFixed(4),e=Ip.y.toFixed(4),a=Ip.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ic).join(`
`)}function J2(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function Q2(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Ic(t){return t!==""}function OL(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function BL(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qx(t){return t.replace(j2,$2)}function $2(t,e){let a=ft[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qx(a)}var eD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function FL(t){return t.replace(eD,tD)}function tD(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function kL(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var aD={[yc]:"SHADOWMAP_TYPE_PCF",[ml]:"SHADOWMAP_TYPE_VSM"};function nD(t){return aD[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iD={[xl]:"ENVMAP_MODE_REFRACTION"};function sD(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":iD[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rD={[hx]:"ENVMAP_BLENDING_MULTIPLY",[nL]:"ENVMAP_BLENDING_MIX",[iL]:"ENVMAP_BLENDING_ADD"};function oD(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":rD[t.combine]||"ENVMAP_BLENDING_NONE"}function lD(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=nD(a),u=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=sD(a),p=oD(a),d=K2(a),h=J2(s),y=i.createProgram(),v,m,c=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Ic).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h].filter(Ic).join(`
`),m.length>0&&(m+=`
`)):(v=[kL(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ic).join(`
`),m=[kL(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,h,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+p:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ti?"#define TONE_MAPPING":"",a.toneMapping!==Ti?ft.tonemapping_pars_fragment:"",a.toneMapping!==Ti?Y2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,W2("linearToOutputTexel",a.outputColorSpace),Z2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Ic).join(`
`)),r=Qx(r),r=OL(r,a),r=BL(r,a),o=Qx(o),o=OL(o,a),o=BL(o,a),r=FL(r),o=FL(o),a.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",a.glslVersion===Dx?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Dx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=c+v+r,S=c+m+o,_=PL(i,i.VERTEX_SHADER,g),T=PL(i,i.FRAGMENT_SHADER,S);i.attachShader(y,_),i.attachShader(y,T),a.index0AttributeName!==void 0?i.bindAttribLocation(y,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function C(w){if(t.debug.checkShaderErrors){let D=i.getProgramInfoLog(y)||"",O=i.getShaderInfoLog(_)||"",V=i.getShaderInfoLog(T)||"",P=D.trim(),X=O.trim(),te=V.trim(),W=!0,ue=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,y,_,T);else{let K=UL(i,_,"vertex"),ne=UL(i,T,"fragment");Ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+K+`
`+ne)}else P!==""?qe("WebGLProgram: Program Info Log:",P):(X===""||te==="")&&(ue=!1);ue&&(w.diagnostics={runnable:W,programLog:P,vertexShader:{log:X,prefix:v},fragmentShader:{log:te,prefix:m}})}i.deleteShader(_),i.deleteShader(T),x=new Sl(i,y),b=Q2(i,y)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let N=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(y,H2)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=T,this}var uD=0,jx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,n){let i=this._getShaderCacheForMaterial(e);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new $x(e),a.set(e,n)),n}},$x=class{constructor(e){this.id=uD++,this.code=e,this.usedTimes=0}};function cD(t){return t===er||t===Cc||t===Tc}function dD(t,e,a,n,i,s){let r=new ll,o=new jx,l=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,b,N,w,D,O){let V=w.fog,P=D.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||X,te),ue=d[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=ne!==void 0?ne.length:0,Pe=0;P.morphAttributes.position!==void 0&&(Pe=1),P.morphAttributes.normal!==void 0&&(Pe=2),P.morphAttributes.color!==void 0&&(Pe=3);let Ye,Q,xe,Ae;if(ue){let Le=Ii[ue];Ye=Le.vertexShader,Q=Le.fragmentShader}else{Ye=x.vertexShader,Q=x.fragmentShader;let Le=o.getVertexShaderStage(x),At=o.getFragmentShaderStage(x);o.update(x,Le,At),xe=Le.id,Ae=At.id}let Fe=t.getRenderTarget(),Ce=t.state.buffers.depth.getReversed(),Qe=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,ke=!!x.map,ht=!!x.matcap,Tt=!!W,dt=Tt&&W.isPMREMTexture===!0,Wt=!!x.aoMap,Ht=!!x.lightMap,na=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,$=!!x.displacementMap,ve=!!x.emissiveMap,Me=!!x.metalnessMap,He=!!x.roughnessMap,it=x.anisotropy>0,R=x.clearcoat>0,be=x.diffuseRoughness>0,ie=x.dispersion>0,Be=x.retroreflectivity>0,oe=x.iridescence>0,st=x.sheen>0,le=x.transmission>0,ze=it&&!!x.anisotropyMap,A=R&&!!x.clearcoatMap,M=R&&!!x.clearcoatNormalMap,B=R&&!!x.clearcoatRoughnessMap,ee=be&&!!x.diffuseRoughnessMap,E=oe&&!!x.iridescenceMap,ce=oe&&!!x.iridescenceThicknessMap,fe=st&&!!x.sheenColorMap,j=st&&!!x.sheenRoughnessMap,J=!!x.specularMap,pe=!!x.specularColorMap,I=!!x.specularIntensityMap,G=le&&!!x.transmissionMap,q=le&&!!x.thicknessMap,me=!!x.gradientMap,he=!!x.alphaMap,ge=x.alphaTest>0,Ue=!!x.alphaHash,we=!!x.extensions,de=Ti;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(de=t.toneMapping);let Oe=dt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,tt={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:Q,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&D.instanceColor!==null,instancingMorph:Qe&&D.morphTexture!==null,outputColorSpace:Fe===null?t.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ht,envMap:Tt,envMapMode:Tt&&W.mapping,envMapPMREM:dt,envMapMaxLod:dt?Oe.length-1:null,envMapSize:dt?Oe[0].width:null,aoMap:Wt,lightMap:Ht,bumpMap:na,normalMap:bt,displacementMap:$,emissiveMap:ve,normalMapObjectSpace:bt&&x.normalMapType===oL,normalMapTangentSpace:bt&&x.normalMapType===Cp,packedNormalMap:bt&&x.normalMapType===Cp&&cD(x.normalMap.format),metalnessMap:Me,roughnessMap:He,anisotropy:it,anisotropyMap:ze,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:be,diffuseRoughnessMap:ee,dispersion:ie,retroreflection:Be,iridescence:oe,iridescenceMap:E,iridescenceThicknessMap:ce,sheen:st,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:J,specularColorMap:pe,specularIntensityMap:I,transmission:le,transmissionMap:G,thicknessMap:q,gradientMap:me,opaque:x.transparent===!1&&x.blending===gl&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:Ue,combine:x.combine,mapUv:ke&&h(x.map.channel),aoMapUv:Wt&&h(x.aoMap.channel),lightMapUv:Ht&&h(x.lightMap.channel),bumpMapUv:na&&h(x.bumpMap.channel),normalMapUv:bt&&h(x.normalMap.channel),displacementMapUv:$&&h(x.displacementMap.channel),emissiveMapUv:ve&&h(x.emissiveMap.channel),metalnessMapUv:Me&&h(x.metalnessMap.channel),roughnessMapUv:He&&h(x.roughnessMap.channel),anisotropyMapUv:ze&&h(x.anisotropyMap.channel),clearcoatMapUv:A&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:E&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(x.sheenRoughnessMap.channel),specularMapUv:J&&h(x.specularMap.channel),specularColorMapUv:pe&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:G&&h(x.transmissionMap.channel),thicknessMapUv:q&&h(x.thicknessMap.channel),alphaMapUv:he&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(bt||it),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(ke||he),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:de,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Pt,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vn,flipSided:x.side===$a,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||Ft)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(b,x),c(b,x),b.push(t.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function c(x,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function g(x){let b=d[x.type],N;if(b){let w=Ii[b];N=vL.clone(w.uniforms)}else N=x.uniforms;return N}function S(x,b){let N=f.get(b);return N!==void 0?++N.usedTimes:(N=new lD(t,b,x,i),u.push(N),f.set(b,N)),N}function _(x){if(--x.usedTimes===0){let b=u.indexOf(x);u[b]=u[u.length-1],u.pop(),f.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function C(){o.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:g,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:C}}function fD(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function hD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function zL(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function HL(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,y,v,m,c){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:h,material:y,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:c},t[e]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=y,g.materialVariant=r(d),g.groupOrder=v,g.renderOrder=d.renderOrder,g.z=m,g.group=c),e++,g}function l(d,h,y,v,m,c,g){g.reversedDepth===!0&&(m=-m);let S=o(d,h,y,v,m,c);y.transmission>0?n.push(S):y.transparent===!0?i.push(S):a.push(S)}function u(d,h,y,v,m,c){let g=o(d,h,y,v,m,c);y.transmission>0?n.unshift(g):y.transparent===!0?i.unshift(g):a.unshift(g)}function f(d,h){a.length>1&&a.sort(d||hD),n.length>1&&n.sort(h||zL),i.length>1&&i.sort(h||zL)}function p(){for(let d=e,h=t.length;d<h;d++){let y=t[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:p,sort:f}}function pD(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new HL,t.set(n,[r])):i>=s.length?(r=new HL,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function mD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new k,color:new ct};break;case"SpotLight":a={position:new k,direction:new k,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new k,color:new ct,distance:0,decay:0};break;case"HemisphereLight":a={direction:new k,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":a={color:new ct,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=a,a}}}function gD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var xD=0;function yD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function SD(t){let e=new mD,a=gD(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new k);let i=new k,s=new qt,r=new qt;function o(u){let f=0,p=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let h=0,y=0,v=0,m=0,c=0,g=0,S=0,_=0,T=0,C=0,x=0,b=0,N=0,w=0;u.sort(yD);for(let O=0,V=u.length;O<V;O++){let P=u[O],X=P.color,te=P.intensity,W=P.distance,ue=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===er?ue=P.shadow.map.texture:ue=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=X.r*te,p+=X.g*te,d+=X.b*te;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],te);w++}else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,re=a.get(P);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[y]=re,n.sunShadowMap[y]=ue;let Pe=ne.getViewportCount();for(let Ye=0;Ye<Pe;Ye++)n.sunShadowMatrix[v+Ye]=ne.getMatrix(Ye),n.sunShadowCascade[v+Ye]=ne._cascadeData[Ye];v+=Pe,y++}n.sun[h]=K,h++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,re=a.get(P);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=ue,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(X).multiplyScalar(te),K.distance=W,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[g]=K;let ne=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,ne.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[g]=ne.matrix,P.castShadow){let re=a.get(P);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,n.spotShadow[g]=re,n.spotShadowMap[g]=ue,x++}g++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(X).multiplyScalar(te),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=K,S++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let ne=P.shadow,re=a.get(P);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,re.shadowCameraNear=ne.camera.near,re.shadowCameraFar=ne.camera.far,n.pointShadow[c]=re,n.pointShadowMap[c]=ue,n.pointShadowMatrix[c]=P.shadow.matrix,C++}n.point[c]=K,c++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(te),K.groundColor.copy(P.groundColor).multiplyScalar(te),n.hemi[_]=K,_++}}S>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let D=n.hash;(D.sunLength!==h||D.directionalLength!==m||D.pointLength!==c||D.spotLength!==g||D.rectAreaLength!==S||D.hemiLength!==_||D.numSunShadows!==y||D.numDirectionalShadows!==T||D.numPointShadows!==C||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==w)&&(n.sun.length=h,n.directional.length=m,n.spot.length=g,n.rectArea.length=S,n.point.length=c,n.hemi.length=_,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=w,D.sunLength=h,D.directionalLength=m,D.pointLength=c,D.spotLength=g,D.rectAreaLength=S,D.hemiLength=_,D.numSunShadows=y,D.numDirectionalShadows=T,D.numPointShadows=C,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=w,n.version=xD++)}function l(u,f){let p=0,d=0,h=0,y=0,v=0,m=0,c=f.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){let _=u[g];if(_.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(c),p++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(c),d++}else if(_.isSpotLight){let T=n.spot[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(c),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(c),y++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(c),r.identity(),s.copy(_.matrixWorld),s.premultiply(c),r.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(c),h++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(c),m++}}}return{setup:o,setupView:l,state:n}}function GL(t){let e=new SD(t),a=[],n=[],i=[];function s(p){f.camera=p,a.length=0,n.length=0,i.length=0}function r(p){p.isLightProbeGrid?i.push(p):a.push(p)}function o(p){n.push(p)}function l(){e.setup(a),i.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(a,p)}let f={lightsArray:a,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function vD(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new GL(t),e.set(i,[o])):s>=r.length?(o=new GL(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var _D=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MD=`uniform sampler2D shadow_pass;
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
}`,bD=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],LD=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],VL=new qt,Ac=new k,Yx=new k;function CD(t,e,a){let n=new Ks,i=new lt,s=new lt,r=new ta,o=new Ch,l=new Th,u={},f=a.maxTextureSize,p={[$s]:$a,[$a]:$s,[Vn]:Vn},d=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:_D,fragmentShader:MD}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fn(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let c=this.type;this.render=function(C,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===kh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yc);let N=t.getRenderTarget(),w=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Or),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=c!==this.type;V&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(X=>X.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,X=C.length;P<X;P++){let te=C[P],W=te.shadow;if(W===void 0){qe("WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ue=W.getFrameExtents();i.multiply(ue),s.copy(W.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ue.x),i.x=s.x*ue.x,W.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ue.y),i.y=s.y*ue.y,W.mapSize.y=s.y));let K=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ml){if(te.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Tn(i.x,i.y,{format:er,type:ri,minFilter:Qa,magFilter:Qa,generateMipmaps:!1}),W.map.texture.name=te.name+".shadowMap",W.map.depthTexture=new ss(i.x,i.y,si),W.map.depthTexture.name=te.name+".shadowMapDepth",W.map.depthTexture.format=ns,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ta,W.map.depthTexture.magFilter=Ta}else te.isPointLight?(W.map=new wc(i.x),W.map.depthTexture=new ic(i.x,ii)):(W.map=new Tn(i.x,i.y),W.map.depthTexture=new ss(i.x,i.y,ii)),W.map.depthTexture.name=te.name+".shadowMap",W.map.depthTexture.format=ns,this.type===yc?(W.map.depthTexture.compareFunction=K?wx:Ix,W.map.depthTexture.minFilter=Qa,W.map.depthTexture.magFilter=Qa):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ta,W.map.depthTexture.magFilter=Ta);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();te.isPointLight!==!0&&W.updateMatrices(te,b);let re=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Pe=0;Pe<ne;Pe++){let Ye=W.getCamera(Pe);if(te.isPointLight){let Q=W.camera,xe=W.matrix,Ae=te.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),Ac.setFromMatrixPosition(te.matrixWorld),Q.position.copy(Ac),Yx.copy(Q.position),Yx.add(bD[Pe]),Q.up.copy(LD[Pe]),Q.lookAt(Yx),Q.updateMatrixWorld(),xe.makeTranslation(-Ac.x,-Ac.y,-Ac.z),VL.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(VL,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,Pe),t.clear();else{Pe===0&&(t.setRenderTarget(W.map),t.clear());let Q=W.getViewport(Pe);r.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),O.viewport(r)}n=W.getFrustum(Pe),_(x,b,Ye,te,re,this.type)}W.isPointLightShadow!==!0&&this.type===ml&&g(W,b),W.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(N,w,D)};function g(C,x){let b=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new Tn(i.x,i.y,{format:er,type:ri}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(x,null,b,d,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(x,null,b,h,v,null)}function S(C,x,b,N){let w=null,D=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=w.uuid,V=x.uuid,P=u[O];P===void 0&&(P={},u[O]=P);let X=P[V];X===void 0&&(X=w.clone(),P[V]=X,x.addEventListener("dispose",T)),w=X}if(w.visible=x.visible,w.wireframe=x.wireframe,N===ml?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:p[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=t.properties.get(w);O.light=b}return w}function _(C,x,b,N,w,D){if(C.visible===!1)return;if(C.layers.test(w)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&D===ml)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let P=e.update(C),X=C.material;if(Array.isArray(X)){let te=P.groups;for(let W=0,ue=te.length;W<ue;W++){let K=te[W],ne=X[K.materialIndex];if(ne&&ne.visible){let re=S(C,ne,N,D);C.onBeforeShadow(t,C,x,b,P,re,K),t.renderBufferDirect(b,null,P,re,C,K),C.onAfterShadow(t,C,x,b,P,re,K)}}}else if(X.visible){let te=S(C,X,N,D);C.onBeforeShadow(t,C,x,b,P,te,null),t.renderBufferDirect(b,null,P,te,C,null),C.onAfterShadow(t,C,x,b,P,te,null)}}let V=C.children;for(let P=0,X=V.length;P<X;P++)_(V[P],x,b,N,w,D)}function T(C){C.target.removeEventListener("dispose",T);for(let b in u){let N=u[b],w=C.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function TD(t,e){function a(){let I=!1,G=new ta,q=null,me=new ta(0,0,0,0);return{setMask:function(he){q!==he&&!I&&(t.colorMask(he,he,he,he),q=he)},setLocked:function(he){I=he},setClear:function(he,ge,Ue,we,de){de===!0&&(he*=we,ge*=we,Ue*=we),G.set(he,ge,Ue,we),me.equals(G)===!1&&(t.clearColor(he,ge,Ue,we),me.copy(G))},reset:function(){I=!1,q=null,me.set(-1,0,0,0)}}}function n(){let I=!1,G=!1,q=null,me=null,he=null;return{setReversed:function(ge){if(G!==ge){let Ue=e.get("EXT_clip_control");ge?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),G=ge;let we=he;he=null,this.setClear(we)}},getReversed:function(){return G},setTest:function(ge){ge?Ce(t.DEPTH_TEST):Qe(t.DEPTH_TEST)},setMask:function(ge){q!==ge&&!I&&(t.depthMask(ge),q=ge)},setFunc:function(ge){if(G&&(ge=xL[ge]),me!==ge){switch(ge){case rh:t.depthFunc(t.NEVER);break;case oh:t.depthFunc(t.ALWAYS);break;case lh:t.depthFunc(t.LESS);break;case nl:t.depthFunc(t.LEQUAL);break;case uh:t.depthFunc(t.EQUAL);break;case ch:t.depthFunc(t.GEQUAL);break;case dh:t.depthFunc(t.GREATER);break;case fh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=ge}},setLocked:function(ge){I=ge},setClear:function(ge){he!==ge&&(he=ge,G&&(ge=1-ge),t.clearDepth(ge))},reset:function(){I=!1,q=null,me=null,he=null,G=!1}}}function i(){let I=!1,G=null,q=null,me=null,he=null,ge=null,Ue=null,we=null,de=null;return{setTest:function(Oe){I||(Oe?Ce(t.STENCIL_TEST):Qe(t.STENCIL_TEST))},setMask:function(Oe){G!==Oe&&!I&&(t.stencilMask(Oe),G=Oe)},setFunc:function(Oe,tt,Le){(q!==Oe||me!==tt||he!==Le)&&(t.stencilFunc(Oe,tt,Le),q=Oe,me=tt,he=Le)},setOp:function(Oe,tt,Le){(ge!==Oe||Ue!==tt||we!==Le)&&(t.stencilOp(Oe,tt,Le),ge=Oe,Ue=tt,we=Le)},setLocked:function(Oe){I=Oe},setClear:function(Oe){de!==Oe&&(t.clearStencil(Oe),de=Oe)},reset:function(){I=!1,G=null,q=null,me=null,he=null,ge=null,Ue=null,we=null,de=null}}}let s=new a,r=new n,o=new i,l={},u=new WeakMap,f={},p={},d={},h=new WeakMap,y=[],v=null,m=!1,c=null,g=null,S=null,_=null,T=null,C=null,x=null,b=new ct(0,0,0),N=0,w=!1,D=null,O=null,V=null,P=null,X=null,te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ue=0,K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=ue>=2);let ne=null,re={},Pe=t.getParameter(t.SCISSOR_BOX),Ye=t.getParameter(t.VIEWPORT),Q=new ta().fromArray(Pe),xe=new ta().fromArray(Ye);function Ae(I,G,q,me){let he=new Uint8Array(4),ge=t.createTexture();t.bindTexture(I,ge),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<q;Ue++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(G,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(G+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return ge}let Fe={};Fe[t.TEXTURE_2D]=Ae(t.TEXTURE_2D,t.TEXTURE_2D,1),Fe[t.TEXTURE_CUBE_MAP]=Ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[t.TEXTURE_2D_ARRAY]=Ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Fe[t.TEXTURE_3D]=Ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ce(t.DEPTH_TEST),r.setFunc(nl),na(!1),bt(ox),Ce(t.CULL_FACE),Wt(Or);function Ce(I){f[I]!==!0&&(t.enable(I),f[I]=!0)}function Qe(I){f[I]!==!1&&(t.disable(I),f[I]=!1)}function Ft(I,G){return d[I]!==G?(t.bindFramebuffer(I,G),d[I]=G,I===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=G),I===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=G),!0):!1}function ke(I,G){let q=y,me=!1;if(I){q=h.get(G),q===void 0&&(q=[],h.set(G,q));let he=I.textures;if(q.length!==he.length||q[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Ue=he.length;ge<Ue;ge++)q[ge]=t.COLOR_ATTACHMENT0+ge;q.length=he.length,me=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,me=!0);me&&t.drawBuffers(q)}function ht(I){return v!==I?(t.useProgram(I),v=I,!0):!1}let Tt={[Br]:t.FUNC_ADD,[zb]:t.FUNC_SUBTRACT,[Hb]:t.FUNC_REVERSE_SUBTRACT};Tt[Gb]=t.MIN,Tt[Vb]=t.MAX;let dt={[qb]:t.ZERO,[Wb]:t.ONE,[Xb]:t.SRC_COLOR,[dx]:t.SRC_ALPHA,[jb]:t.SRC_ALPHA_SATURATE,[Jb]:t.DST_COLOR,[Zb]:t.DST_ALPHA,[Yb]:t.ONE_MINUS_SRC_COLOR,[fx]:t.ONE_MINUS_SRC_ALPHA,[Qb]:t.ONE_MINUS_DST_COLOR,[Kb]:t.ONE_MINUS_DST_ALPHA,[$b]:t.CONSTANT_COLOR,[eL]:t.ONE_MINUS_CONSTANT_COLOR,[tL]:t.CONSTANT_ALPHA,[aL]:t.ONE_MINUS_CONSTANT_ALPHA};function Wt(I,G,q,me,he,ge,Ue,we,de,Oe){if(I===Or){m===!0&&(Qe(t.BLEND),m=!1);return}if(m===!1&&(Ce(t.BLEND),m=!0),I!==kb){if(I!==c||Oe!==w){if((g!==Br||T!==Br)&&(t.blendEquation(t.FUNC_ADD),g=Br,T=Br),Oe)switch(I){case gl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lx:t.blendFunc(t.ONE,t.ONE);break;case ux:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case cx:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ze("WebGLState: Invalid blending: ",I);break}else switch(I){case gl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ux:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cx:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",I);break}S=null,_=null,C=null,x=null,b.set(0,0,0),N=0,c=I,w=Oe}return}he=he||G,ge=ge||q,Ue=Ue||me,(G!==g||he!==T)&&(t.blendEquationSeparate(Tt[G],Tt[he]),g=G,T=he),(q!==S||me!==_||ge!==C||Ue!==x)&&(t.blendFuncSeparate(dt[q],dt[me],dt[ge],dt[Ue]),S=q,_=me,C=ge,x=Ue),(we.equals(b)===!1||de!==N)&&(t.blendColor(we.r,we.g,we.b,de),b.copy(we),N=de),c=I,w=!1}function Ht(I,G){I.side===Vn?Qe(t.CULL_FACE):Ce(t.CULL_FACE);let q=I.side===$a;G&&(q=!q),na(q),I.blending===gl&&I.transparent===!1?Wt(Or):Wt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);let me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ce(t.SAMPLE_ALPHA_TO_COVERAGE):Qe(t.SAMPLE_ALPHA_TO_COVERAGE)}function na(I){D!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),D=I)}function bt(I){I!==Bb?(Ce(t.CULL_FACE),I!==O&&(I===ox?t.cullFace(t.BACK):I===Fb?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Qe(t.CULL_FACE),O=I}function $(I){I!==V&&(W&&t.lineWidth(I),V=I)}function ve(I,G,q){I?(Ce(t.POLYGON_OFFSET_FILL),(P!==G||X!==q)&&(P=G,X=q,r.getReversed()&&(G=-G,q=-q),t.polygonOffset(G,q))):Qe(t.POLYGON_OFFSET_FILL)}function Me(I){I?Ce(t.SCISSOR_TEST):Qe(t.SCISSOR_TEST)}function He(I){I===void 0&&(I=t.TEXTURE0+te-1),ne!==I&&(t.activeTexture(I),ne=I)}function it(I,G,q){q===void 0&&(ne===null?q=t.TEXTURE0+te-1:q=ne);let me=re[q];me===void 0&&(me={type:void 0,texture:void 0},re[q]=me),(me.type!==I||me.texture!==G)&&(ne!==q&&(t.activeTexture(q),ne=q),t.bindTexture(I,G||Fe[I]),me.type=I,me.texture=G)}function R(){let I=re[ne];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function be(){try{t.compressedTexImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function ie(){try{t.compressedTexImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function Be(){try{t.texSubImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function oe(){try{t.texSubImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function st(){try{t.compressedTexSubImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function le(){try{t.compressedTexSubImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function ze(){try{t.texStorage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function A(){try{t.texStorage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function M(){try{t.texImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function B(){try{t.texImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function ee(I){return p[I]!==void 0?p[I]:t.getParameter(I)}function E(I,G){p[I]!==G&&(t.pixelStorei(I,G),p[I]=G)}function ce(I){Q.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function fe(I){xe.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function j(I,G){let q=u.get(G);q===void 0&&(q=new WeakMap,u.set(G,q));let me=q.get(I);me===void 0&&(me=t.getUniformBlockIndex(G,I.name),t.uniformBlockBinding(G,me,me),q.set(I,me))}function J(I,G,q){let he=u.get(G).get(I);l[he]!==q&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,q),l[he]=q)}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},ne=null,re={},d={},l={},h=new WeakMap,y=[],v=null,m=!1,c=null,g=null,S=null,_=null,T=null,C=null,x=null,b=new ct(0,0,0),N=0,w=!1,D=null,O=null,V=null,P=null,X=null,Q.set(0,0,t.canvas.width,t.canvas.height),xe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ce,disable:Qe,bindFramebuffer:Ft,drawBuffers:ke,useProgram:ht,setBlending:Wt,setMaterial:Ht,setFlipSided:na,setCullFace:bt,setLineWidth:$,setPolygonOffset:ve,setScissorTest:Me,activeTexture:He,bindTexture:it,unbindTexture:R,compressedTexImage2D:be,compressedTexImage3D:ie,texImage2D:M,texImage3D:B,pixelStorei:E,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:ze,texStorage3D:A,texSubImage2D:Be,texSubImage3D:oe,compressedTexSubImage2D:st,compressedTexSubImage3D:le,scissor:ce,viewport:fe,reset:pe}}function AD(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new lt,f=new WeakMap,p=new Set,d,h=new WeakMap,y=new Set,v=new FinalizationRegistry(A=>y.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(A,M){return m?new OffscreenCanvas(A,M):Xu("canvas")}function g(A,M,B){let ee=1,E=ze(A);if((E.width>B||E.height>B)&&(ee=B/Math.max(E.width,E.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ee*E.width),fe=Math.floor(ee*E.height);d===void 0&&(d=c(ce,fe));let j=M?c(ce,fe):d;return j.width=ce,j.height=fe,j.getContext("2d").drawImage(A,0,0,ce,fe),qe("WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+ce+"x"+fe+")."),j}else return"data"in A&&qe("WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),A;return A}function S(A){return A.generateMipmaps}function _(A){t.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(A,M,B,ee,E,ce=!1){if(A!==null){if(t[A]!==void 0)return t[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ee&&(fe=e.get("EXT_texture_norm16"),fe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===t.RED&&(B===t.FLOAT&&(j=t.R32F),B===t.HALF_FLOAT&&(j=t.R16F),B===t.UNSIGNED_BYTE&&(j=t.R8),B===t.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),B===t.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),M===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(j=t.R8UI),B===t.UNSIGNED_SHORT&&(j=t.R16UI),B===t.UNSIGNED_INT&&(j=t.R32UI),B===t.BYTE&&(j=t.R8I),B===t.SHORT&&(j=t.R16I),B===t.INT&&(j=t.R32I)),M===t.RG&&(B===t.FLOAT&&(j=t.RG32F),B===t.HALF_FLOAT&&(j=t.RG16F),B===t.UNSIGNED_BYTE&&(j=t.RG8),B===t.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),B===t.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(j=t.RG8UI),B===t.UNSIGNED_SHORT&&(j=t.RG16UI),B===t.UNSIGNED_INT&&(j=t.RG32UI),B===t.BYTE&&(j=t.RG8I),B===t.SHORT&&(j=t.RG16I),B===t.INT&&(j=t.RG32I)),M===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(j=t.RGB8UI),B===t.UNSIGNED_SHORT&&(j=t.RGB16UI),B===t.UNSIGNED_INT&&(j=t.RGB32UI),B===t.BYTE&&(j=t.RGB8I),B===t.SHORT&&(j=t.RGB16I),B===t.INT&&(j=t.RGB32I)),M===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(j=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(j=t.RGBA16UI),B===t.UNSIGNED_INT&&(j=t.RGBA32UI),B===t.BYTE&&(j=t.RGBA8I),B===t.SHORT&&(j=t.RGBA16I),B===t.INT&&(j=t.RGBA32I)),M===t.RGB&&(B===t.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),B===t.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&(j=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(j=t.R11F_G11F_B10F)),M===t.RGBA){let J=ce?Wu:_t.getTransfer(E);B===t.FLOAT&&(j=t.RGBA32F),B===t.HALF_FLOAT&&(j=t.RGBA16F),B===t.UNSIGNED_BYTE&&(j=J===Pt?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),B===t.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&(j=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(j=t.RGB5_A1)}return(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(A,M){let B;return A?M===null||M===ii||M===kr?B=t.DEPTH24_STENCIL8:M===si?B=t.DEPTH32F_STENCIL8:M===yl&&(B=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ii||M===kr?B=t.DEPTH_COMPONENT24:M===si?B=t.DEPTH_COMPONENT32F:M===yl&&(B=t.DEPTH_COMPONENT16),B}function b(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ta&&A.minFilter!==Qa?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function N(A){let M=new WeakRef(A);n.get(A).__ref=M,y.add(M),v.register(A,M,M)}function w(A){let M=n.get(A).__ref;M!==void 0&&(y.delete(M),v.unregister(M))}function D(A){V(A.target)}function O(A){P(A.target)}function V(A){A.removeEventListener("dispose",D),w(A),te(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&p.delete(A)}function P(A){A.removeEventListener("dispose",O),w(A),ue(A)}function X(){for(let A of y){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):V(M))}y.clear(),p.clear()}function te(A){let M=n.get(A);if(M.__webglInit===void 0)return;let B=A.source,ee=h.get(B);if(ee){let E=ee[M.__cacheKey];E.usedTimes--,E.usedTimes===0&&W(A),Object.keys(ee).length===0&&h.delete(B)}n.remove(A)}function W(A){let M=n.get(A);t.deleteTexture(M.__webglTexture);let B=A.source,ee=h.get(B);delete ee[M.__cacheKey],r.memory.textures--}function ue(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&V(B),A.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(M.__webglFramebuffer[E]))for(let ce=0;ce<M.__webglFramebuffer[E].length;ce++)t.deleteFramebuffer(M.__webglFramebuffer[E][ce]);else t.deleteFramebuffer(M.__webglFramebuffer[E]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[E])}else{if(Array.isArray(M.__webglFramebuffer))for(let E=0;E<M.__webglFramebuffer.length;E++)t.deleteFramebuffer(M.__webglFramebuffer[E]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let E=0;E<M.__webglColorRenderbuffer.length;E++)M.__webglColorRenderbuffer[E]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[E]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ee=A.textures;for(let E=0,ce=ee.length;E<ce;E++){let fe=n.get(ee[E]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),r.memory.textures--),n.remove(ee[E])}n.remove(A)}let K=0;function ne(){K=0}function re(){return K}function Pe(A){K=A}function Ye(){let A=K;return A>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,A}function Q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function xe(A,M){let B=n.get(A);if(A.isVideoTexture&&st(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let ee=A.image;if(ee===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+M)}function Ae(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ht(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+M)}function Fe(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ht(B,A,M);return}a.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+M)}function Ce(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){na(B,A,M);return}a.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+M)}let Qe={[hh]:t.REPEAT,[_i]:t.CLAMP_TO_EDGE,[ph]:t.MIRRORED_REPEAT},Ft={[Ta]:t.NEAREST,[sL]:t.NEAREST_MIPMAP_NEAREST,[vc]:t.NEAREST_MIPMAP_LINEAR,[Qa]:t.LINEAR,[Gh]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},ke={[uL]:t.NEVER,[Ex]:t.ALWAYS,[cL]:t.LESS,[Ix]:t.LEQUAL,[dL]:t.EQUAL,[wx]:t.GEQUAL,[fL]:t.GREATER,[hL]:t.NOTEQUAL};function ht(A,M){if(M.type===si&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Qa||M.magFilter===Gh||M.magFilter===vc||M.magFilter===os||M.minFilter===Qa||M.minFilter===Gh||M.minFilter===vc||M.minFilter===os)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,Qe[M.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Qe[M.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,Qe[M.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,Ft[M.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Ft[M.minFilter]),M.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ta||M.minFilter!==vc&&M.minFilter!==os||M.type===si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Tt(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),N(M));let ee=M.source,E=h.get(ee);E===void 0&&(E={},h.set(ee,E));let ce=Q(M);if(ce!==A.__cacheKey){E[ce]===void 0&&(E[ce]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,B=!0),E[ce].usedTimes++;let fe=E[A.__cacheKey];fe!==void 0&&(E[A.__cacheKey].usedTimes--,fe.usedTimes===0&&W(M)),A.__cacheKey=ce,A.__webglTexture=E[ce].texture}return B}function dt(A,M,B){return Math.floor(Math.floor(A/B)/M)}function Wt(A,M,B,ee){let ce=A.updateRanges;if(ce.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,B,ee,M.data);else{ce.sort((I,G)=>I.start-G.start);let fe=0;for(let I=1;I<ce.length;I++){let G=ce[fe],q=ce[I],me=G.start+G.count,he=dt(q.start,M.width,4),ge=dt(G.start,M.width,4);q.start<=me+1&&he===ge&&dt(q.start+q.count-1,M.width,4)===he?G.count=Math.max(G.count,q.start+q.count-G.start):(++fe,ce[fe]=q)}ce.length=fe+1;let j=a.getParameter(t.UNPACK_ROW_LENGTH),J=a.getParameter(t.UNPACK_SKIP_PIXELS),pe=a.getParameter(t.UNPACK_SKIP_ROWS);a.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let I=0,G=ce.length;I<G;I++){let q=ce[I],me=Math.floor(q.start/4),he=Math.ceil(q.count/4),ge=me%M.width,Ue=Math.floor(me/M.width),we=he,de=1;a.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),a.pixelStorei(t.UNPACK_SKIP_ROWS,Ue),a.texSubImage2D(t.TEXTURE_2D,0,ge,Ue,we,de,B,ee,M.data)}A.clearUpdateRanges(),a.pixelStorei(t.UNPACK_ROW_LENGTH,j),a.pixelStorei(t.UNPACK_SKIP_PIXELS,J),a.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function Ht(A,M,B){let ee=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=t.TEXTURE_3D);let E=Tt(A,M),ce=M.source;a.bindTexture(ee,A.__webglTexture,t.TEXTURE0+B);let fe=n.get(ce);if(ce.version!==fe.__version||E===!0){if(a.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=_t.getPrimaries(_t.workingColorSpace),Oe=M.colorSpace===us?null:_t.getPrimaries(M.colorSpace),tt=M.colorSpace===us||de===Oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let J=g(M.image,!1,i.maxTextureSize);J=le(M,J);let pe=s.convert(M.format,M.colorSpace),I=s.convert(M.type),G=C(M.internalFormat,pe,I,M.normalized,M.colorSpace,M.isVideoTexture);ht(ee,M);let q,me=M.mipmaps,he=M.isVideoTexture!==!0,ge=fe.__version===void 0||E===!0,Ue=ce.dataReady,we=b(M,J);if(M.isDepthTexture)G=x(M.format===ls,M.type),ge&&(he?a.texStorage2D(t.TEXTURE_2D,1,G,J.width,J.height):a.texImage2D(t.TEXTURE_2D,0,G,J.width,J.height,0,pe,I,null));else if(M.isDataTexture)if(me.length>0){he&&ge&&a.texStorage2D(t.TEXTURE_2D,we,G,me[0].width,me[0].height);for(let de=0,Oe=me.length;de<Oe;de++)q=me[de],he?Ue&&a.texSubImage2D(t.TEXTURE_2D,de,0,0,q.width,q.height,pe,I,q.data):a.texImage2D(t.TEXTURE_2D,de,G,q.width,q.height,0,pe,I,q.data);M.generateMipmaps=!1}else he?(ge&&a.texStorage2D(t.TEXTURE_2D,we,G,J.width,J.height),Ue&&Wt(M,J,pe,I)):a.texImage2D(t.TEXTURE_2D,0,G,J.width,J.height,0,pe,I,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&ge&&a.texStorage3D(t.TEXTURE_2D_ARRAY,we,G,me[0].width,me[0].height,J.depth);for(let de=0,Oe=me.length;de<Oe;de++)if(q=me[de],M.format!==oi)if(pe!==null)if(he){if(Ue)if(M.layerUpdates.size>0){let tt=zx(q.width,q.height,M.format,M.type);for(let Le of M.layerUpdates){let At=q.data.subarray(Le*tt/q.data.BYTES_PER_ELEMENT,(Le+1)*tt/q.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,Le,q.width,q.height,1,pe,At)}}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,J.depth,pe,q.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,de,G,q.width,q.height,J.depth,0,q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ue&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,J.depth,pe,I,q.data):a.texImage3D(t.TEXTURE_2D_ARRAY,de,G,q.width,q.height,J.depth,0,pe,I,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&ge&&a.texStorage2D(t.TEXTURE_2D,we,G,me[0].width,me[0].height);for(let de=0,Oe=me.length;de<Oe;de++)q=me[de],M.format!==oi?pe!==null?he?Ue&&a.compressedTexSubImage2D(t.TEXTURE_2D,de,0,0,q.width,q.height,pe,q.data):a.compressedTexImage2D(t.TEXTURE_2D,de,G,q.width,q.height,0,q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ue&&a.texSubImage2D(t.TEXTURE_2D,de,0,0,q.width,q.height,pe,I,q.data):a.texImage2D(t.TEXTURE_2D,de,G,q.width,q.height,0,pe,I,q.data)}else if(M.isDataArrayTexture)if(he){if(ge&&a.texStorage3D(t.TEXTURE_2D_ARRAY,we,G,J.width,J.height,J.depth),Ue)if(M.layerUpdates.size>0){let de=zx(J.width,J.height,M.format,M.type);for(let Oe of M.layerUpdates){let tt=J.data.subarray(Oe*de/J.data.BYTES_PER_ELEMENT,(Oe+1)*de/J.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Oe,J.width,J.height,1,pe,I,tt)}M.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,I,J.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,G,J.width,J.height,J.depth,0,pe,I,J.data);else if(M.isData3DTexture)he?(ge&&a.texStorage3D(t.TEXTURE_3D,we,G,J.width,J.height,J.depth),Ue&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,I,J.data)):a.texImage3D(t.TEXTURE_3D,0,G,J.width,J.height,J.depth,0,pe,I,J.data);else if(M.isFramebufferTexture){if(ge)if(he)a.texStorage2D(t.TEXTURE_2D,we,G,J.width,J.height);else{let de=J.width,Oe=J.height;for(let tt=0;tt<we;tt++)a.texImage2D(t.TEXTURE_2D,tt,G,de,Oe,0,pe,I,null),de>>=1,Oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){let de=t.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),J.parentNode!==de){de.appendChild(J),p.add(M),de.onpaint=Oe=>{let tt=Oe.changedElements;for(let Le of p)tt.includes(Le.image)&&(Le.needsUpdate=!0)},de.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,J);else{let tt=t.RGBA,Le=t.RGBA,At=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,tt,Le,At,J)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&ge){let de=ze(me[0]);a.texStorage2D(t.TEXTURE_2D,we,G,de.width,de.height)}for(let de=0,Oe=me.length;de<Oe;de++)q=me[de],he?Ue&&a.texSubImage2D(t.TEXTURE_2D,de,0,0,pe,I,q):a.texImage2D(t.TEXTURE_2D,de,G,pe,I,q);M.generateMipmaps=!1}else if(he){if(ge){let de=ze(J);a.texStorage2D(t.TEXTURE_2D,we,G,de.width,de.height)}Ue&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,I,J)}else a.texImage2D(t.TEXTURE_2D,0,G,pe,I,J);S(M)&&M.mipmapsAutoUpdate===!0&&_(ee),fe.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function na(A,M,B){if(M.image.length!==6)return;let ee=Tt(A,M),E=M.source;a.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+B);let ce=n.get(E);if(E.version!==ce.__version||ee===!0){a.activeTexture(t.TEXTURE0+B);let fe=_t.getPrimaries(_t.workingColorSpace),j=M.colorSpace===us?null:_t.getPrimaries(M.colorSpace),J=M.colorSpace===us||fe===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;a.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,G=[];for(let Le=0;Le<6;Le++)!pe&&!I?G[Le]=g(M.image[Le],!0,i.maxCubemapSize):G[Le]=I?M.image[Le].image:M.image[Le],G[Le]=le(M,G[Le]);let q=G[0],me=s.convert(M.format,M.colorSpace),he=s.convert(M.type),ge=C(M.internalFormat,me,he,M.normalized,M.colorSpace),Ue=M.isVideoTexture!==!0,we=ce.__version===void 0||ee===!0,de=E.dataReady,Oe=b(M,q);ht(t.TEXTURE_CUBE_MAP,M);let tt;if(M.isDepthTexture){if(ge=x(M.format===ls,M.type),we)if(Ue)a.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,q.width,q.height);else for(let Le=0;Le<6;Le++)a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ge,q.width,q.height,0,me,he,null)}else if(pe){Ue&&we&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,ge,q.width,q.height);for(let Le=0;Le<6;Le++){tt=G[Le].mipmaps;for(let At=0;At<tt.length;At++){let xt=tt[At];M.format!==oi?me!==null?Ue?de&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,0,0,xt.width,xt.height,me,xt.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,ge,xt.width,xt.height,0,xt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?de&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,0,0,xt.width,xt.height,me,he,xt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,ge,xt.width,xt.height,0,me,he,xt.data)}}}else{if(tt=M.mipmaps,Ue&&we){tt.length>0&&Oe++;let Le=ze(G[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,ge,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(I){Ue?de&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,G[Le].width,G[Le].height,me,he,G[Le].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ge,G[Le].width,G[Le].height,0,me,he,G[Le].data);for(let At=0;At<tt.length;At++){let Wn=tt[At].image[Le].image;Ue?de&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,0,0,Wn.width,Wn.height,me,he,Wn.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,ge,Wn.width,Wn.height,0,me,he,Wn.data)}}else{Ue?de&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,me,he,G[Le]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ge,me,he,G[Le]);for(let At=0;At<tt.length;At++){let xt=tt[At];Ue?de&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,0,0,me,he,xt.image[Le]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,ge,me,he,xt.image[Le])}}}S(M)&&M.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),ce.__version=E.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function bt(A,M,B,ee,E,ce){let fe=s.convert(B.format,B.colorSpace),j=s.convert(B.type),J=C(B.internalFormat,fe,j,B.normalized,B.colorSpace),pe=n.get(M),I=n.get(B);if(I.__renderTarget=M,!pe.__hasExternalTextures){let G=Math.max(1,M.width>>ce),q=Math.max(1,M.height>>ce);E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY?a.texImage3D(E,ce,J,G,q,M.depth,0,fe,j,null):a.texImage2D(E,ce,J,G,q,0,fe,j,null)}a.bindFramebuffer(t.FRAMEBUFFER,A),oe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,E,I.__webglTexture,0,Be(M)):(E===t.TEXTURE_2D||E>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,E,I.__webglTexture,ce),a.bindFramebuffer(t.FRAMEBUFFER,null)}function $(A,M,B){if(t.bindRenderbuffer(t.RENDERBUFFER,A),M.depthBuffer){let ee=M.depthTexture,E=ee&&ee.isDepthTexture?ee.type:null,ce=x(M.stencilBuffer,E),fe=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be(M),ce,M.width,M.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,Be(M),ce,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ce,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,A)}else{let ee=M.textures;for(let E=0;E<ee.length;E++){let ce=ee[E],fe=s.convert(ce.format,ce.colorSpace),j=s.convert(ce.type),J=C(ce.internalFormat,fe,j,ce.normalized,ce.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be(M),J,M.width,M.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,Be(M),J,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,J,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(A,M,B){let ee=M.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(t.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let E=n.get(M.depthTexture);E.__renderTarget=M;let ce=ee?M.depthTexture.image[0]:M.depthTexture.image;(!E.__webglTexture||ce.width!==M.width||ce.height!==M.height)&&(ce.width=M.width,ce.height=M.height,M.depthTexture.needsUpdate=!0),ee?Ce(M.depthTexture,0):xe(M.depthTexture,0);let fe=E.__webglTexture,j=Be(M),J=ee?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,pe=M.depthTexture.format===ls?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===ns)oe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,J,fe,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,pe,J,fe,0);else if(M.depthTexture.format===ls)oe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,J,fe,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,pe,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(A){let M=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){let E=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",E)};ee.addEventListener("dispose",E),M.__depthDisposeCallback=E}M.__boundDepthTexture=ee}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)ve(M.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?ve(M.__webglFramebuffer[0],A,0):ve(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=t.createRenderbuffer(),$(M.__webglDepthbuffer[ee],A,!1);else{let E=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,E,t.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),$(M.__webglDepthbuffer,A,!1);else{let E=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,E,t.RENDERBUFFER,ce)}a.bindFramebuffer(t.FRAMEBUFFER,null)}function He(A,M,B){let ee=n.get(A);M!==void 0&&bt(ee.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Me(A)}function it(A){let M=A.texture,B=n.get(A),ee=n.get(M);A.addEventListener("dispose",O),N(A);let E=A.textures,ce=A.isWebGLCubeRenderTarget===!0,fe=E.length>1;if(fe||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=M.version,r.memory.textures++),ce){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[j][J]=t.createFramebuffer()}else B.__webglFramebuffer[j]=t.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)B.__webglFramebuffer[j]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(fe)for(let j=0,J=E.length;j<J;j++){let pe=n.get(E[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&oe(A)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<E.length;j++){let J=E[j];B.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let pe=s.convert(J.format,J.colorSpace),I=s.convert(J.type),G=C(J.internalFormat,pe,I,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=Be(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,G,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,B.__webglColorRenderbuffer[j])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),$(B.__webglDepthRenderbuffer,A,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){a.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),ht(t.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)bt(B.__webglFramebuffer[j][J],A,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else bt(B.__webglFramebuffer[j],A,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(M)?_(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}else if(fe){for(let j=0,J=E.length;j<J;j++){let pe=E[j],I=n.get(pe),G=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(G=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(G,I.__webglTexture),ht(G,pe),bt(B.__webglFramebuffer,A,pe,t.COLOR_ATTACHMENT0+j,G,0),S(pe)&&_(G)}a.unbindTexture()}else{let j=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(j,ee.__webglTexture),ht(j,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)bt(B.__webglFramebuffer[J],A,M,t.COLOR_ATTACHMENT0,j,J);else bt(B.__webglFramebuffer,A,M,t.COLOR_ATTACHMENT0,j,0);S(M)?_(j):M.mipmaps.length>0&&t.texParameteri(j,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),a.unbindTexture()}A.depthBuffer&&Me(A)}function R(A){let M=A.textures;for(let B=0,ee=M.length;B<ee;B++){let E=M[B];if(S(E)&&E.mipmapsAutoUpdate===!0){let ce=T(A),fe=n.get(E).__webglTexture;a.bindTexture(ce,fe),_(ce),a.unbindTexture()}}}let be=[];function ie(A){if(A.samples>0){if(oe(A)===!1){let M=A.textures,B=A.width,ee=A.height,E=t.COLOR_BUFFER_BIT,ce=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=n.get(A),j=M.length>1;if(j)for(let pe=0;pe<M.length;pe++)a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(E|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(E|=t.STENCIL_BUFFER_BIT)),j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let I=n.get(M[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I,0)}t.blitFramebuffer(0,0,B,ee,0,0,B,ee,E,t.NEAREST),l===!0&&(be.length=0,be.push(t.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&be.push(ce),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,be))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<M.length;pe++){a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let I=n.get(M[pe]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,I,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function Be(A){return Math.min(i.maxSamples,A.samples)}function oe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function st(A){let M=r.render.frame;f.get(A)!==M&&(f.set(A,M),A.update())}function le(A,M){let B=A.colorSpace,ee=A.format,E=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==qu&&B!==us&&(_t.getTransfer(B)===Pt?(ee!==oi||E!==hn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",B)),M}function ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Ye,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=Pe,this.setTexture2D=xe,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=Ce,this.rebindTextures=He,this.setupRenderTarget=it,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=oe,this.dispose=X}function ID(t,e){function a(n,i=us){let s,r=_t.getTransfer(i);if(n===hn)return t.UNSIGNED_BYTE;if(n===qh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return t.UNSIGNED_SHORT_5_5_5_1;if(n===bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Lx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===_x)return t.BYTE;if(n===Mx)return t.SHORT;if(n===yl)return t.UNSIGNED_SHORT;if(n===Vh)return t.INT;if(n===ii)return t.UNSIGNED_INT;if(n===si)return t.FLOAT;if(n===ri)return t.HALF_FLOAT;if(n===Cx)return t.ALPHA;if(n===Tx)return t.RGB;if(n===oi)return t.RGBA;if(n===ns)return t.DEPTH_COMPONENT;if(n===ls)return t.DEPTH_STENCIL;if(n===Ax)return t.RED;if(n===Xh)return t.RED_INTEGER;if(n===er)return t.RG;if(n===Yh)return t.RG_INTEGER;if(n===Zh)return t.RGBA_INTEGER;if(n===_c||n===Mc||n===bc||n===Lc)if(r===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_c)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_c)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kh||n===Jh||n===Qh||n===jh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$h||n===ep||n===tp||n===ap||n===np||n===Cc||n===ip)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$h||n===ep)return r===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ap)return s.COMPRESSED_R11_EAC;if(n===np)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Cc)return s.COMPRESSED_RG11_EAC;if(n===ip)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sp||n===rp||n===op||n===lp||n===up||n===cp||n===dp||n===fp||n===hp||n===pp||n===mp||n===gp||n===xp||n===yp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===op)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===up)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yp)return r===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sp||n===vp||n===_p)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sp)return r===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_p)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mp||n===bp||n===Tc||n===Lp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mp)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var wD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ED=`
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

}`,ey=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new sc(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Ci({vertexShader:wD,fragmentShader:ED,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new fn(new rc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ty=class extends Mi{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,p=null,d=null,h=null,y=null,v=typeof XRWebGLBinding<"u",m=new ey,c={},g=a.getContextAttributes(),S=null,_=null,T=[],C=[],x=new lt,b=null,N=null,w=new Ga;w.viewport=new ta;let D=new Ga;D.viewport=new ta;let O=[w,D],V=new Bh,P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xe=T[Q];return xe===void 0&&(xe=new ul,T[Q]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Q){let xe=T[Q];return xe===void 0&&(xe=new ul,T[Q]=xe),xe.getGripSpace()},this.getHand=function(Q){let xe=T[Q];return xe===void 0&&(xe=new ul,T[Q]=xe),xe.getHandSpace()};function te(Q){let xe=C.indexOf(Q.inputSource);if(xe===-1)return;let Ae=T[xe];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,u||r),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){i.removeEventListener("select",te),i.removeEventListener("selectstart",te),i.removeEventListener("selectend",te),i.removeEventListener("squeeze",te),i.removeEventListener("squeezestart",te),i.removeEventListener("squeezeend",te),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",ue);for(let Q=0;Q<T.length;Q++){let xe=C[Q];xe!==null&&(C[Q]=null,T[Q].disconnect(xe))}P=null,X=null,m.reset();for(let Q in c)delete c[Q];if(e.setRenderTarget(S),h=null,d=null,p=null,i=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return y},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",te),i.addEventListener("selectstart",te),i.addEventListener("selectend",te),i.addEventListener("squeeze",te),i.addEventListener("squeezestart",te),i.addEventListener("squeezeend",te),i.addEventListener("end",W),i.addEventListener("inputsourceschange",ue),g.xrCompatible!==!0&&await a.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,Ce=null;g.depth&&(Ce=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Ae=g.stencil?ls:ns,Fe=g.stencil?kr:ii);let Qe={colorFormat:a.RGBA8,depthFormat:Ce,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Tn(d.textureWidth,d.textureHeight,{format:oi,type:hn,depthTexture:new ss(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,Ae),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Tn(h.framebufferWidth,h.framebufferHeight,{format:oi,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(Q){for(let xe=0;xe<Q.removed.length;xe++){let Ae=Q.removed[xe],Fe=C.indexOf(Ae);Fe>=0&&(C[Fe]=null,T[Fe].disconnect(Ae))}for(let xe=0;xe<Q.added.length;xe++){let Ae=Q.added[xe],Fe=C.indexOf(Ae);if(Fe===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=C.length){C.push(Ae),Fe=Qe;break}else if(C[Qe]===null){C[Qe]=Ae,Fe=Qe;break}if(Fe===-1)break}let Ce=T[Fe];Ce&&Ce.connect(Ae)}}function K(Q,xe){xe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let xe=Q.near,Ae=Q.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),V.near=D.near=w.near=xe,V.far=D.far=w.far=Ae,(P!==V.near||X!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,X=V.far),V.layers.mask=Q.layers.mask|6,w.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Fe=Q.parent,Ce=V.cameras;K(V,Fe);for(let Qe=0;Qe<Ce.length;Qe++)K(Ce[Qe],Fe);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),ne(Q,V,Fe)};function ne(Q,xe,Ae){Ae===null?Q.matrix.copy(xe.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xe.projectionMatrix),Q.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=rl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Q){return c[Q]};let re=null;function Pe(Q,xe){if(f=xe.getViewerPose(u||r),y=xe,f!==null){let Ae=f.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Fe=!1;Ae.length!==V.cameras.length&&(V.cameras.length=0,Fe=!0);for(let ke=0;ke<Ae.length;ke++){let ht=Ae[ke],Tt=null;if(h!==null)Tt=h.getViewport(ht);else{let Wt=p.getViewSubImage(d,ht);Tt=Wt.viewport,ke===0&&(e.setRenderTargetTextures(_,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(_))}let dt=O[ke];dt===void 0&&(dt=new Ga,dt.layers.enable(ke),dt.viewport=new ta,O[ke]=dt),dt.matrix.fromArray(ht.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(ht.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ke===0&&(V.matrix.copy(dt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Fe===!0&&V.cameras.push(dt)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let ke=p.getDepthInformation(Ae[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,i.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let ke=0;ke<Ae.length;ke++){let ht=Ae[ke].camera;if(ht){let Tt=c[ht];Tt||(Tt=new sc,c[ht]=Tt);let dt=p.getCameraImage(ht);Tt.sourceTexture=dt}}}}for(let Ae=0;Ae<T.length;Ae++){let Fe=C[Ae],Ce=T[Ae];Fe!==null&&Ce!==void 0&&Ce.update(Fe,xe,u||r)}re&&re(Q,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),y=null}let Ye=new qL;Ye.setAnimationLoop(Pe),this.setAnimationLoop=function(Q){re=Q},this.dispose=function(){}}},RD=new qt,eC=new $e;eC.set(-1,0,0,0,1,0,0,0,1);function DD(t,e){function a(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,Bx(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,S,_){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(m,c):c.isMeshLambertMaterial?(s(m,c),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(m,c),p(m,c)):c.isMeshPhongMaterial?(s(m,c),f(m,c),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(m,c),d(m,c),c.isMeshPhysicalMaterial&&h(m,c,_)):c.isMeshMatcapMaterial?(s(m,c),y(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),v(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,S):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,a(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===$a&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,a(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===$a&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,a(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,a(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),S=g.envMap,_=g.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(RD.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(eC),m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,S){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=S*.5,c.map&&(m.map.value=c.map,a(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function f(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function p(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function d(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function h(m,c,g){m.ior.value=c.ior,c.diffuseRoughness>0&&(m.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=c.diffuseRoughnessMap,a(c.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===$a&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.retroreflectivity>0&&(m.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,c){c.matcap&&(m.matcap.value=c.matcap)}function v(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function PD(t,e,a,n){let i={},s={};function r(g,S){let _=S.program;n.uniformBlockBinding(g,_,i[g.id])}function o(g,S){let _=i[g.id];_===void 0&&(y(g),_=l(g),i[g.id]=_,g.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(g,T);let C=e.render.frame;s[g.id]!==C&&(u(g),s[g.id]=C)}function l(g){let S=t.createBuffer(),_=g.__size,T=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,_,T),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(g){let S=i[g.id],_=g.uniforms,T=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let C=0,x=_.length;C<x;C++){let b=_[C];if(Array.isArray(b))for(let N=0,w=b.length;N<w;N++)f(b[N],C,N,T);else f(b,C,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(g,S,_,T){if(d(g,S,_,T)===!0){let C=g.__offset,x=g.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let w=x[N],D=v(w,!0);p(w,g.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,C,g.__data)}}function p(g,S,_){typeof g=="number"||typeof g=="boolean"?S[_]=g:g.isMatrix3?(S[_]=g.elements[0],S[_+1]=g.elements[1],S[_+2]=g.elements[2],S[_+3]=0,S[_+4]=g.elements[3],S[_+5]=g.elements[4],S[_+6]=g.elements[5],S[_+7]=0,S[_+8]=g.elements[6],S[_+9]=g.elements[7],S[_+10]=g.elements[8],S[_+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-_),_):g.toArray(S,_)}function d(g,S,_,T){let C=g.value,x=S+"_"+_;if(Array.isArray(C)){T[x]===void 0&&(T[x]=[]);let b=T[x],N=!1;for(let w=0;w<C.length;w++)h(C[w],b,w)===!0&&(N=!0);return N}return h(C,T,x)}function h(g,S,_){if(S[_]===void 0)return typeof g=="number"||typeof g=="boolean"?S[_]=g:ArrayBuffer.isView(g)?S[_]=g.slice():S[_]=g.clone(),!0;{let T=S[_];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return S[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function y(g){let S=g.uniforms,_=0,T=16;for(let x=0,b=S.length;x<b;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let w=0,D=N.length;w<D;w++){let O=N[w],V=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(S[x])||Array.isArray(O.value),X=_;for(let W=0,ue=V.length;W<ue;W++){let K=V[W],ne=v(K,P),re=_%T,Pe=re%ne.boundary,Ye=re+Pe;_+=Pe,Ye!==0&&T-Ye<ne.storage&&(_+=T-Ye),W===0&&(X=_),_+=ne.storage}let te=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new te((_-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let C=_%T;return C>0&&(_+=T-C),g.__size=_,g.__cache={},this}function v(g,S){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=16,_.storage=48):g.isMatrix4?(_.boundary=16,_.storage=64):g.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(g){let S=g.target;S.removeEventListener("dispose",m),t.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);i={},s={}}return{bind:r,update:o,dispose:c}}var ND=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function UD(){return Ai===null&&(Ai=new vh(ND,16,16,er,ri),Ai.name="DFG_LUT",Ai.minFilter=Qa,Ai.magFilter=Qa,Ai.wrapS=_i,Ai.wrapT=_i,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Ep=class{constructor(e={}){let{canvas:a=pL(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=hn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=r;let v=h,m=new Set([Zh,Yh,Xh]),c=new Set([hn,ii,yl,kr,qh,Wh]),g=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,C=null,x=[],b=[],N=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,O=null,V=null,P=null,X=null;this._outputColorSpace=Ha;let te=0,W=0,ue=null,K=-1,ne=null,re=new ta,Pe=new ta,Ye=null,Q=new ct(0),xe=0,Ae=a.width,Fe=a.height,Ce=1,Qe=null,Ft=null,ke=new ta(0,0,Ae,Fe),ht=new ta(0,0,Ae,Fe),Tt=!1,dt=new Ks,Wt=new _h,Ht=!1,na=!1,bt=new qt,$=new k,ve=new ta,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function it(){return ue===null?Ce:1}let R=n;function be(L,U){return a.getContext(L,U)}let ie,Be,oe,st,le,ze,A,M,B,ee,E,ce,fe,j,J,pe,I,G,q,me,he,ge,Ue;try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"187"}`),a.addEventListener("webglcontextlost",Oe,!1),a.addEventListener("webglcontextrestored",tt,!1),a.addEventListener("webglcontextcreationerror",Le,!1),R===null){let U="webgl2";if(R=be(U,L),R===null)throw be(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(L){throw a.removeEventListener("webglcontextlost",Oe,!1),a.removeEventListener("webglcontextrestored",tt,!1),a.removeEventListener("webglcontextcreationerror",Le,!1),Ze("WebGLRenderer: "+L.message),L}function we(){ie=new XR(R),ie.init(),he=new ID(R,ie),Be=new UR(R,ie,e,he),oe=new TD(R,ie),Be.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),V=R.createFramebuffer(),P=R.createFramebuffer(),X=R.createFramebuffer(),st=new KR(R),le=new fD,ze=new AD(R,ie,oe,le,Be,he,st),A=new WR(w),M=new QI(R),ge=new PR(R,M),B=new YR(R,M,st,ge),ee=new QR(R,B,M,ge,st),G=new JR(R,Be,ze),J=new OR(le),E=new dD(w,A,ie,Be,ge,J),ce=new DD(w,le),fe=new pD,j=new vD(ie),I=new DR(w,A,oe,ee,y,l),pe=new CD(w,ee,Be),Ue=new PD(R,st,Be,oe),q=new NR(R,ie,st),me=new ZR(R,ie,st),st.programs=E.programs,w.capabilities=Be,w.extensions=ie,w.properties=le,w.renderLists=fe,w.shadowMap=pe,w.state=oe,w.info=st}v!==hn&&(N=new $R(v,a.width,a.height,o,i,s));let de=new ty(w,R);this.xr=de,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let L=ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(L){L!==void 0&&(Ce=L,this.setSize(Ae,Fe,!1))},this.getSize=function(L){return L.set(Ae,Fe)},this.setSize=function(L,U,H=!0){if(de.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=L,Fe=U,a.width=Math.floor(L*Ce),a.height=Math.floor(U*Ce),H===!0&&(a.style.width=L+"px",a.style.height=U+"px"),N!==null&&N.setSize(a.width,a.height),this.setViewport(0,0,L,U)},this.getDrawingBufferSize=function(L){return L.set(Ae*Ce,Fe*Ce).floor()},this.setDrawingBufferSize=function(L,U,H){Ae=L,Fe=U,Ce=H,a.width=Math.floor(L*H),a.height=Math.floor(U*H),this.setViewport(0,0,L,U)},this.setEffects=function(L){if(v===hn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let U=0;U<L.length;U++)if(L[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(re)},this.getViewport=function(L){return L.copy(ke)},this.setViewport=function(L,U,H,F){L.isVector4?ke.set(L.x,L.y,L.z,L.w):ke.set(L,U,H,F),oe.viewport(re.copy(ke).multiplyScalar(it()).round())},this.getScissor=function(L){return L.copy(ht)},this.setScissor=function(L,U,H,F){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,U,H,F),oe.scissor(Pe.copy(ht).multiplyScalar(it()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(L){oe.setScissorTest(Tt=L)},this.setOpaqueSort=function(L){Qe=L},this.setTransparentSort=function(L){Ft=L},this.getClearColor=function(L){return L.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(L=!0,U=!0,H=!0){let F=0;if(L){let z=!1;if(ue!==null){let Se=ue.texture.format;z=m.has(Se)}if(z){let Se=ue.texture.type,Ee=c.has(Se),ye=I.getClearColor(),Te=I.getClearAlpha(),Ne=ye.r,je=ye.g,pt=ye.b;Ee?(g[0]=Ne,g[1]=je,g[2]=pt,g[3]=Te,R.clearBufferuiv(R.COLOR,0,g)):(S[0]=Ne,S[1]=je,S[2]=pt,S[3]=Te,R.clearBufferiv(R.COLOR,0,S))}else F|=R.COLOR_BUFFER_BIT}U&&(F|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&R.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),O=L},this.dispose=function(){a.removeEventListener("webglcontextlost",Oe,!1),a.removeEventListener("webglcontextrestored",tt,!1),a.removeEventListener("webglcontextcreationerror",Le,!1),I.dispose(),fe.dispose(),j.dispose(),ze.dispose(),le.dispose(),A.dispose(),ee.dispose(),B.dispose(),ge.dispose(),Ue.dispose(),E.dispose(),de.dispose(),de.removeEventListener("sessionstart",sr),de.removeEventListener("sessionend",ed),Ba.stop()};function Oe(L){L.preventDefault(),Yu("WebGLRenderer: Context Lost."),D=!0}function tt(){Yu("WebGLRenderer: Context Restored."),D=!1;let L=st.autoReset,U=pe.enabled,H=pe.autoUpdate,F=pe.needsUpdate,z=pe.type;we(),st.autoReset=L,pe.enabled=U,pe.autoUpdate=H,pe.needsUpdate=F,pe.type=z}function Le(L){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function At(L){let U=L.target;U.removeEventListener("dispose",At),xt(U)}function xt(L){Wn(L),le.remove(L)}function Wn(L){let U=le.get(L).programs;U!==void 0&&(U.forEach(function(H){E.releaseProgram(H)}),L.isShaderMaterial&&E.releaseShaderCache(L))}this.renderBufferDirect=function(L,U,H,F,z,Se){U===null&&(U=Me);let Ee=z.isMesh&&z.matrixWorld.determinantAffine()<0,ye=td(L,U,H,F,z);oe.setMaterial(F,Ee);let Te=H.index,Ne=1;if(F.wireframe===!0){if(Te=B.getWireframeAttribute(H),Te===void 0)return;Ne=2}let je=H.drawRange,pt=H.attributes.position,Re=je.start*Ne,mt=(je.start+je.count)*Ne;Se!==null&&(Re=Math.max(Re,Se.start*Ne),mt=Math.min(mt,(Se.start+Se.count)*Ne)),Te!==null?(Re=Math.max(Re,0),mt=Math.min(mt,Te.count)):pt!=null&&(Re=Math.max(Re,0),mt=Math.min(mt,pt.count));let aa=mt-Re;if(aa<0||aa===1/0)return;ge.setup(z,F,ye,H,Te);let Nt,Rt=q;if(Te!==null&&(Nt=M.get(Te),Rt=me,Rt.setIndex(Nt)),z.isMesh)F.wireframe===!0?(oe.setLineWidth(F.wireframeLinewidth*it()),Rt.setMode(R.LINES)):Rt.setMode(R.TRIANGLES);else if(z.isLine){let va=F.linewidth;va===void 0&&(va=1),oe.setLineWidth(va*it()),z.isLineSegments?Rt.setMode(R.LINES):z.isLineLoop?Rt.setMode(R.LINE_LOOP):Rt.setMode(R.LINE_STRIP)}else z.isPoints?Rt.setMode(R.POINTS):z.isSprite&&Rt.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let va=z._multiDrawStarts,De=z._multiDrawCounts,wa=z._multiDrawCount,Ct=Te?M.get(Te).bytesPerElement:1,Z=le.get(F).currentProgram.getUniforms();for(let ae=0;ae<wa;ae++)Z.setValue(R,"_gl_DrawID",ae),Rt.render(va[ae]/Ct,De[ae])}else if(z.isInstancedMesh)Rt.renderInstances(Re,aa,z.count);else if(H.isInstancedBufferGeometry){let va=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,va);Rt.renderInstances(Re,aa,De)}else Rt.render(Re,aa)};function Cl(L,U,H,F){O!==null&&L.isNodeMaterial&&O.setObject(F,L),Ht===!0&&J.setState(L,H,!1),L.transparent===!0&&L.side===Vn&&L.forceSinglePass===!1?(L.side=$a,L.needsUpdate=!0,It(L,U,F),L.side=$s,L.needsUpdate=!0,It(L,U,F),L.side=Vn):It(L,U,F)}this.compile=function(L,U,H=null){H===null&&(H=L),O!==null&&O.renderStart(L,U,H),C=j.get(H),C.init(U),b.push(C),H.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(C.pushLight(z),z.castShadow&&C.pushShadow(z))}),L!==H&&L.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(C.pushLight(z),z.castShadow&&C.pushShadow(z))}),C.setupLights(),O!==null&&O.updateLights(C.state.lightsArray),na=this.localClippingEnabled,Ht=J.init(this.clippingPlanes,na),Ht===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&pe.render(C.state.shadowsArray,H,U);let F=new Set;return L.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Se=z.material;if(Se)if(Array.isArray(Se))for(let Ee=0;Ee<Se.length;Ee++){let ye=Se[Ee];Cl(ye,H,U,z),F.add(ye)}else Cl(Se,H,U,z),F.add(Se)}),C=b.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(L,U,H=null){let F=this.compile(L,U,H);return new Promise(z=>{function Se(){if(F.forEach(function(Ee){let Te=le.get(Ee).currentProgram;(Te===void 0||Te.isReady())&&F.delete(Ee)}),F.size===0){z(L);return}setTimeout(Se,10)}ie.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Xn=null;function ir(L){Xn&&Xn(L)}function sr(){Ba.stop()}function ed(){Ba.start()}let Ba=new qL;Ba.setAnimationLoop(ir),typeof self<"u"&&Ba.setContext(self),this.setAnimationLoop=function(L){Xn=L,de.setAnimationLoop(L),L===null?Ba.stop():Ba.start()},de.addEventListener("sessionstart",sr),de.addEventListener("sessionend",ed),this.render=function(L,U){if(U!==void 0&&U.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(L,U);let H=de.enabled===!0&&de.isPresenting===!0,F=N!==null&&(ue===null||H)&&N.begin(w,ue);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(U),U=de.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,U,ue),C=j.get(L,b.length),C.init(U),C.state.textureUnits=ze.getTextureUnits(),b.push(C),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Wt.setFromArrayCamera(U):dt.setFromProjectionMatrix(bt,Gn,U.reversedDepth),na=this.localClippingEnabled,Ht=J.init(this.clippingPlanes,na),T=fe.get(L,x.length),T.init(),x.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ee=w.xr.getDepthSensingMesh();Ee!==null&&rr(Ee,U,-1/0,w.sortObjects)}rr(L,U,0,w.sortObjects),T.finish(),O!==null&&O.updateLights(C.state.lightsArray),w.sortObjects===!0&&T.sort(Qe,Ft),He=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,He&&I.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&J.beginShadows();let z=C.state.shadowsArray;if(pe.render(z,L,U),Ht===!0&&J.endShadows(),(F&&N.hasRenderPass())===!1){let Ee=T.opaque,ye=T.transmissive;if(C.setupLights(),U.isArrayCamera){let Te=U.cameras;if(ye.length>0)for(let Ne=0,je=Te.length;Ne<je;Ne++){let pt=Te[Ne];Sa(Ee,ye,L,pt)}He&&I.render(L);for(let Ne=0,je=Te.length;Ne<je;Ne++){let pt=Te[Ne];Vr(T,L,pt,pt.viewport)}}else ye.length>0&&Sa(Ee,ye,L,U),He&&I.render(L),Vr(T,L,U)}ue!==null&&W===0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue)),F&&N.end(w),L.isScene===!0&&L.onAfterRender(w,L,U),ge.resetDefaultState(),K=-1,ne=null,b.pop(),b.length>0?(C=b[b.length-1],ze.setTextureUnits(C.state.textureUnits),Ht===!0&&J.setGlobalState(w.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function rr(L,U,H,F){if(L.visible===!1)return;if(L.layers.test(U.layers)){if(L.isGroup)H=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(U);else if(L.isLight)C.pushLight(L),L.castShadow&&C.pushShadow(L);else if(L.isSprite){let Ee=U.isArrayCamera?Wt:dt;if(!L.frustumCulled||L.intersectsFrustum(Ee)){F&&ve.setFromMatrixPosition(L.matrixWorld).applyMatrix4(bt);let ye=ee.update(L),Te=L.material;Te.visible&&T.push(L,ye,Te,H,ve.z,null,U)}}else if(L.isMesh||L.isLine||L.isPoints){let Ee=U.isArrayCamera?Wt:dt;if(!L.frustumCulled||L.intersectsFrustum(Ee)){let ye=ee.update(L),Te=L.material;if(F&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ve.copy(L.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ve.copy(ye.boundingSphere.center)),ve.applyMatrix4(L.matrixWorld).applyMatrix4(bt)),Array.isArray(Te)){let Ne=ye.groups;for(let je=0,pt=Ne.length;je<pt;je++){let Re=Ne[je],mt=Te[Re.materialIndex];mt&&mt.visible&&T.push(L,ye,mt,H,ve.z,Re,U)}}else Te.visible&&T.push(L,ye,Te,H,ve.z,null,U)}}}let Se=L.children;for(let Ee=0,ye=Se.length;Ee<ye;Ee++)rr(Se[Ee],U,H,F)}function Vr(L,U,H,F){let{opaque:z,transmissive:Se,transparent:Ee}=L;C.setupLightsView(H),Ht===!0&&J.setGlobalState(w.clippingPlanes,H),F&&oe.viewport(re.copy(F)),z.length>0&&or(z,U,H),Se.length>0&&or(Se,U,H),Ee.length>0&&or(Ee,U,H),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Sa(L,U,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[F.id]===void 0){let Re=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[F.id]=new Tn(1,1,{generateMipmaps:!0,type:Re?ri:hn,minFilter:os,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Se=C.state.transmissionRenderTarget[F.id],Ee=F.viewport||re;Se.setSize(Ee.z*w.transmissionResolutionScale,Ee.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),Te=w.getActiveCubeFace(),Ne=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(Q),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),He&&I.render(H);let je=w.toneMapping;w.toneMapping=Ti;let pt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),C.setupLightsView(F),Ht===!0&&J.setGlobalState(w.clippingPlanes,F),or(L,H,F),ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let mt=0,aa=U.length;mt<aa;mt++){let Nt=U[mt],{object:Rt,geometry:va,material:De,group:wa}=Nt;if(De.side===Vn&&Rt.layers.test(F.layers)){let Ct=De.side;De.side=$a,De.needsUpdate=!0,Yn(Rt,H,F,va,De,wa),De.side=Ct,De.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se))}w.setRenderTarget(ye,Te,Ne),w.setClearColor(Q,xe),pt!==void 0&&(F.viewport=pt),w.toneMapping=je}function or(L,U,H){let F=U.isScene===!0?U.overrideMaterial:null;for(let z=0,Se=L.length;z<Se;z++){let Ee=L[z],{object:ye,geometry:Te,group:Ne}=Ee,je=Ee.material;je.allowOverride===!0&&F!==null&&(je=F),ye.layers.test(H.layers)&&Yn(ye,U,H,Te,je,Ne)}}function Yn(L,U,H,F,z,Se){O!==null&&z.isNodeMaterial&&O.setObject(L,z),L.onBeforeRender(w,U,H,F,z,Se),L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),z.onBeforeRender(w,U,H,F,L,Se),z.transparent===!0&&z.side===Vn&&z.forceSinglePass===!1?(z.side=$a,z.needsUpdate=!0,w.renderBufferDirect(H,U,F,z,L,Se),z.side=$s,z.needsUpdate=!0,w.renderBufferDirect(H,U,F,z,L,Se),z.side=Vn):w.renderBufferDirect(H,U,F,z,L,Se),L.onAfterRender(w,U,H,F,z,Se)}function lr(L){let U=0;for(let H of L)H.texture!==null&&U++;return U}function It(L,U,H){U.isScene!==!0&&(U=Me);let F=le.get(L),z=C.state.lights,Se=C.state.shadowsArray,Ee=z.state.version,ye=E.getParameters(L,z.state,Se,U,H,C.state.lightProbeGridArray),Te=E.getProgramCacheKey(ye),Ne=F.programs;F.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?U.environment:null,F.fog=U.fog;let je=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;F.envMap=A.get(L.envMap||F.environment,je),F.envMapRotation=F.environment!==null&&L.envMap===null?U.environmentRotation:L.envMapRotation,Ne===void 0&&(L.addEventListener("dispose",At),Ne=new Map,F.programs=Ne,F.programVariants=new Map);let pt=Ne.get(Te);if(pt!==void 0){if(F.currentProgram===pt&&F.lightsStateVersion===Ee)return Al(L,ye),pt}else ye.uniforms=E.getUniforms(L),O!==null&&L.isNodeMaterial&&O.build(L,H,ye),L.onBeforeCompile(ye,w),pt=E.acquireProgram(ye,Te),Ne.set(Te,pt),F.uniforms=ye.uniforms;let Re=F.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Re.clippingPlanes=J.uniform),Al(L,ye),F.needsLights=Hp(L),F.lightsStateVersion=Ee,F.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.sunLights.value=z.state.sun,Re.sunLightShadows.value=z.state.sunShadow,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.sunShadowMatrix.value=z.state.sunShadowMatrix,Re.sunShadowCascade.value=z.state.sunShadowCascade,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=lr(C.state.lightProbeGridArray),F.currentProgram=pt,F.uniformsList=null,pt}function ur(L,U,H,F,z){let Se=le.get(L),Ee=Se.currentProgram.id+","+F+","+z,ye=Se.programVariants.get(Ee);return ye===void 0?(ye=It(L,U,H),Se.programVariants.set(Ee,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=F,Se.toneMapping=z),ye}function Tl(L){if(L.uniformsList===null){let U=L.currentProgram.getUniforms();L.uniformsList=Sl.seqWithValue(U.seq,L.uniforms)}return L.uniformsList}function Al(L,U){let H=le.get(L);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function td(L,U,H,F,z){U.isScene!==!0&&(U=Me),ze.resetTextureUnits();let Se=U.fog,Ee=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?U.environment:null,ye=ue===null?w.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:_t.workingColorSpace,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ne=A.get(F.envMap||Ee,Te),je=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pt=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Re=!!H.morphAttributes.position,mt=!!H.morphAttributes.normal,aa=!!H.morphAttributes.color,Nt=Ti;F.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Nt=w.toneMapping);let Rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,va=Rt!==void 0?Rt.length:0,De=le.get(F),wa=C.state.lights;if(Ht===!0&&(na===!0||L!==ne)){let Ve=L===ne&&F.id===K;J.setState(F,L,Ve)}let Ct=!1,Z=!1;F.version===De.__version?De.needsLights&&De.lightsStateVersion!==wa.state.version||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==Ne||F.fog===!0&&De.fog!==Se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==J.numPlanes||De.numIntersection!==J.numIntersection)||De.vertexAlphas!==je||De.vertexTangents!==pt||De.morphTargets!==Re||De.morphNormals!==mt||De.morphColors!==aa||De.morphTargetsCount!==va||De.numLightProbeGrids!==lr(C.state.lightProbeGridArray)?Ct=!0:(De.outputColorSpace!==ye||De.toneMapping!==Nt)&&(Z=!0):(Ct=!0,De.__version=F.version);let ae=De.currentProgram;(Ct===!0||Z===!0)&&(ae=Z===!0?ur(F,U,z,ye,Nt):It(F,U,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,ae,De));let Ut=!1,gt=!1,pa=!1,rt=ae.getUniforms(),Xt=De.uniforms;if(oe.useProgram(ae.program)&&(Ut=!0,gt=!0,pa=!0),F.id!==K&&(K=F.id,gt=!0),Ut||ne!==L){oe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),rt.setValue(R,"projectionMatrix",L.projectionMatrix),rt.setValue(R,"viewMatrix",L.matrixWorldInverse);let Gt=rt.map.cameraPosition;Gt!==void 0&&Gt.setValue(R,$.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&rt.setValue(R,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&rt.setValue(R,"isOrthographic",L.isOrthographicCamera===!0),ne!==L&&(ne=L,gt=!0,pa=!0)}if(De.needsLights&&(wa.state.sunShadowMap.length>0&&rt.setValue(R,"sunShadowMap",wa.state.sunShadowMap,ze),wa.state.directionalShadowMap.length>0&&rt.setValue(R,"directionalShadowMap",wa.state.directionalShadowMap,ze),wa.state.spotShadowMap.length>0&&rt.setValue(R,"spotShadowMap",wa.state.spotShadowMap,ze),wa.state.pointShadowMap.length>0&&rt.setValue(R,"pointShadowMap",wa.state.pointShadowMap,ze)),z.isSkinnedMesh){rt.setOptional(R,z,"bindMatrix"),rt.setOptional(R,z,"bindMatrixInverse");let Ve=z.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),rt.setValue(R,"boneTexture",Ve.boneTexture,ze))}z.isBatchedMesh&&(rt.setOptional(R,z,"batchingTexture"),rt.setValue(R,"batchingTexture",z._matricesTexture,ze),rt.setOptional(R,z,"batchingIdTexture"),rt.setValue(R,"batchingIdTexture",z._indirectTexture,ze),rt.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&rt.setValue(R,"batchingColorTexture",z._colorsTexture,ze));let Ge=H.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&G.update(z,H,ae),(gt||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,rt.setValue(R,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&U.environment!==null&&(Xt.envMapIntensity.value=U.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=UD()),gt){if(rt.setValue(R,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&zp(Xt,pa),Se&&F.fog===!0&&ce.refreshFogUniforms(Xt,Se),ce.refreshMaterialUniforms(Xt,F,Ce,Fe,C.state.transmissionRenderTarget[L.id]),De.needsLights&&De.numLightProbeGrids>0){let Ve=_,Gt=0;for(let Ea of C.state.lightProbeGridArray)Ea.texture!==null&&(Ve.textures[Gt]=Ea.texture,Ve.min[Gt]=Ea.boundingBox.min,Ve.max[Gt]=Ea.boundingBox.max,Ve.resolution[Gt]=Ea.resolution,Gt++);for(let Ea in Ve)Ve[Ea].length=Gt;Xt.probesSH.value=Ve.textures,Xt.probesMin.value=Ve.min,Xt.probesMax.value=Ve.max,Xt.probesResolution.value=Ve.resolution}Sl.upload(R,Tl(De),Xt,ze)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Sl.upload(R,Tl(De),Xt,ze),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&rt.setValue(R,"center",z.center),rt.setValue(R,"modelViewMatrix",z.modelViewMatrix),rt.setValue(R,"normalMatrix",z.normalMatrix),rt.setValue(R,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let Ve=F.uniformsGroups;for(let Gt=0,Ea=Ve.length;Gt<Ea;Gt++){let hs=Ve[Gt];Ue.update(hs,ae),Ue.bind(hs,ae)}}return ae}function zp(L,U){L.ambientLightColor.needsUpdate=U,L.lightProbe.needsUpdate=U,L.sunLights.needsUpdate=U,L.sunLightShadows.needsUpdate=U,L.directionalLights.needsUpdate=U,L.directionalLightShadows.needsUpdate=U,L.pointLights.needsUpdate=U,L.pointLightShadows.needsUpdate=U,L.spotLights.needsUpdate=U,L.spotLightShadows.needsUpdate=U,L.rectAreaLights.needsUpdate=U,L.hemisphereLights.needsUpdate=U}function Hp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(L,U,H){let F=le.get(L);F.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),le.get(L.texture).__webglTexture=U,le.get(L.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,U){let H=le.get(L);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(L,U=0,H=0){ue=L,te=U,W=H;let F=null,z=!1,Se=!1;if(L){let ye=le.get(L);if(ye.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(R.FRAMEBUFFER,ye.__webglFramebuffer),re.copy(L.viewport),Pe.copy(L.scissor),Ye=L.scissorTest,oe.viewport(re),oe.scissor(Pe),oe.setScissorTest(Ye),K=-1;return}else if(ye.__webglFramebuffer===void 0)ze.setupRenderTarget(L);else if(ye.__hasExternalTextures)ze.rebindTextures(L,le.get(L.texture).__webglTexture,le.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let je=L.depthTexture;if(ye.__boundDepthTexture!==je){if(je!==null&&le.has(je)&&(L.width!==je.image.width||L.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(L)}}let Te=L.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);let Ne=le.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?F=Ne[U][H]:F=Ne[U],z=!0):L.samples>0&&ze.useMultisampledRTT(L)===!1?F=le.get(L).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[H]:F=Ne,re.copy(L.viewport),Pe.copy(L.scissor),Ye=L.scissorTest}else re.copy(ke).multiplyScalar(Ce).floor(),Pe.copy(ht).multiplyScalar(Ce).floor(),Ye=Tt;if(H!==0&&(F=V),oe.bindFramebuffer(R.FRAMEBUFFER,F)&&oe.drawBuffers(L,F),oe.viewport(re),oe.scissor(Pe),oe.setScissorTest(Ye),z){let ye=le.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,H)}else if(Se){let ye=U;for(let Te=0;Te<L.textures.length;Te++){let Ne=le.get(L.textures[Te]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,H,ye)}}else if(L!==null&&H!==0){let ye=le.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ye.__webglTexture,H)}K=-1};function Il(L){let U=le.get(L);return(U.__readFormat!==L.format||U.__readType!==L.type)&&(U.__readFormat=L.format,U.__readType=L.type,U.__formatReadable=Be.textureFormatReadable(L.format),U.__typeReadable=Be.textureTypeReadable(L.type)),U}this.readRenderTargetPixels=function(L,U,H,F,z,Se,Ee,ye=0){if(!(L&&L.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=le.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee],Array.isArray(Te)&&(Te=Te[0])),Te){oe.bindFramebuffer(R.FRAMEBUFFER,Te);try{let Ne=L.textures[ye],je=Ne.format,pt=Ne.type;L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ye);let Re=Il(Ne);if(Re.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=L.width-F&&H>=0&&H<=L.height-z&&R.readPixels(U,H,F,z,he.convert(je),he.convert(pt),Se)}finally{let Ne=ue!==null?le.get(ue).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(L,U,H,F,z,Se,Ee,ye=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=le.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=L.width-F&&H>=0&&H<=L.height-z){oe.bindFramebuffer(R.FRAMEBUFFER,Te);let Ne=L.textures[ye],je=Ne.format,pt=Ne.type;L.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ye);let Re=Il(Ne);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.bufferData(R.PIXEL_PACK_BUFFER,Se.byteLength,R.STREAM_READ),R.readPixels(U,H,F,z,he.convert(je),he.convert(pt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let aa=ue!==null?le.get(ue).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,aa);let Nt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gL(R,Nt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Se),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(mt),R.deleteSync(Nt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,U=null,H=0){let F=Math.pow(2,-H),z=Math.floor(L.image.width*F),Se=Math.floor(L.image.height*F),Ee=U!==null?U.x:0,ye=U!==null?U.y:0;ze.setTexture2D(L,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,Ee,ye,z,Se),oe.unbindTexture()},this.copyTextureToTexture=function(L,U,H=null,F=null,z=0,Se=0){let Ee,ye,Te,Ne,je,pt,Re,mt,aa,Nt=L.isCompressedTexture?L.mipmaps[Se]:L.image;if(H!==null)Ee=H.max.x-H.min.x,ye=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,je=H.min.y,pt=H.isBox3?H.min.z:0;else{let rt=Math.pow(2,-z);Ee=Math.floor(Nt.width*rt),ye=Math.floor(Nt.height*rt),L.isDataArrayTexture?Te=Nt.depth:L.isData3DTexture?Te=Math.floor(Nt.depth*rt):Te=1,Ne=0,je=0,pt=0}F!==null?(Re=F.x,mt=F.y,aa=F.z):(Re=0,mt=0,aa=0);let Rt=he.convert(U.format),va=he.convert(U.type),De;U.isData3DTexture?(ze.setTexture3D(U,0),De=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),De=R.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),De=R.TEXTURE_2D),oe.activeTexture(R.TEXTURE0),oe.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let wa=oe.getParameter(R.UNPACK_ROW_LENGTH),Ct=oe.getParameter(R.UNPACK_IMAGE_HEIGHT),Z=oe.getParameter(R.UNPACK_SKIP_PIXELS),ae=oe.getParameter(R.UNPACK_SKIP_ROWS),Ut=oe.getParameter(R.UNPACK_SKIP_IMAGES);oe.pixelStorei(R.UNPACK_ROW_LENGTH,Nt.width),oe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Nt.height),oe.pixelStorei(R.UNPACK_SKIP_PIXELS,Ne),oe.pixelStorei(R.UNPACK_SKIP_ROWS,je),oe.pixelStorei(R.UNPACK_SKIP_IMAGES,pt);let gt=L.isDataArrayTexture||L.isData3DTexture,pa=U.isDataArrayTexture||U.isData3DTexture;if(L.isDepthTexture){let rt=le.get(L),Xt=le.get(U),Ge=le.get(rt.__renderTarget),Ve=le.get(Xt.__renderTarget);oe.bindFramebuffer(R.READ_FRAMEBUFFER,Ge.__webglFramebuffer),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Gt=0;Gt<Te;Gt++)gt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,le.get(L).__webglTexture,z,pt+Gt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,le.get(U).__webglTexture,Se,aa+Gt)),R.blitFramebuffer(Ne,je,Ne+Ee,je+ye,Re,mt,Re+Ee,mt+ye,R.DEPTH_BUFFER_BIT,R.NEAREST);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||L.isRenderTargetTexture||le.has(L)){let rt=le.get(L),Xt=le.get(U);oe.bindFramebuffer(R.READ_FRAMEBUFFER,P),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,X);for(let Ge=0;Ge<Te;Ge++)gt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rt.__webglTexture,z,pt+Ge):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rt.__webglTexture,z),pa?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.__webglTexture,Se,aa+Ge):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xt.__webglTexture,Se),z!==0?R.blitFramebuffer(Ne,je,Ne+Ee,je+ye,Re,mt,Re+Ee,mt+ye,R.COLOR_BUFFER_BIT,R.NEAREST):pa?R.copyTexSubImage3D(De,Se,Re,mt,aa+Ge,Ne,je,Ee,ye):R.copyTexSubImage2D(De,Se,Re,mt,Ne,je,Ee,ye);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else pa?L.isDataTexture||L.isData3DTexture?R.texSubImage3D(De,Se,Re,mt,aa,Ee,ye,Te,Rt,va,Nt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(De,Se,Re,mt,aa,Ee,ye,Te,Rt,Nt.data):R.texSubImage3D(De,Se,Re,mt,aa,Ee,ye,Te,Rt,va,Nt):L.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Se,Re,mt,Ee,ye,Rt,va,Nt.data):L.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Se,Re,mt,Nt.width,Nt.height,Rt,Nt.data):R.texSubImage2D(R.TEXTURE_2D,Se,Re,mt,Ee,ye,Rt,va,Nt);oe.pixelStorei(R.UNPACK_ROW_LENGTH,wa),oe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ct),oe.pixelStorei(R.UNPACK_SKIP_PIXELS,Z),oe.pixelStorei(R.UNPACK_SKIP_ROWS,ae),oe.pixelStorei(R.UNPACK_SKIP_IMAGES,Ut),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&R.generateMipmap(De),oe.unbindTexture()},this.initRenderTarget=function(L){le.get(L).__webglFramebuffer===void 0&&ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ze.setTextureCube(L,0):L.isData3DTexture?ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ze.setTexture2DArray(L,0):ze.setTexture2D(L,0),oe.unbindTexture()},this.resetState=function(){te=0,W=0,ue=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),a.unpackColorSpace=_t._getUnpackColorSpace()}};var Pp=ia(hi(),1);var aC=t=>t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function nC(t,e,a=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:aC(t),size:24,node:e,...a.length>0?{aliases:a}:{}}}var iC=t=>{let e="",a=!1;for(let n of t){if(n==="-"||n==="_"||n<=" "){a=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=a?n.toUpperCase():n,a=!1}return e};var sC=t=>{let e=iC(t);return e.charAt(0).toUpperCase()+e.slice(1)};var Dc=ia(hi(),1);var Rc=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();var ar={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function ay(t){return t!=null}function rC(t,e={}){let a=e.attributeNames??{},n=d=>a[d]??d,i=t.size??t.width??ar.width,s=t.size??t.height??ar.height,r=t.aliases?.filter(d=>typeof d=="string"&&d.trim()!=="").map(d=>`lucide-${d}`)??[],o=[...t.name?[`lucide-${t.name}`]:[],...r],l=e.className?.split(" ").filter(Boolean)??[],u=e.includeDefaultClasses===!1?Rc(...l):Rc("lucide",...o,...l),f=e.absoluteStrokeWidth?Number(e.strokeWidth??ar["stroke-width"])*Number(t.size??t.width??ar.width)/Number(e.size??e.width??ar.width):e.strokeWidth??ar["stroke-width"];return["svg",{...Object.entries(ar).reduce((d,[h,y])=>(d[n(h)]=y,d),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&ay(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&ay(e.width)&&{[n("width")]:e.width},..."height"in e&&ay(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:f,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(d=>{let[h,y,v]=d,m=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...y}:y;return v?[h,m,v]:[h,m]})]}function oC(t,e={}){return rC(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var lC=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var _l=ia(hi(),1);var OD=(0,_l.createContext)({});var uC=()=>(0,_l.useContext)(OD);var cC=(0,Dc.forwardRef)(({color:t,size:e,width:a,height:n,strokeWidth:i,absoluteStrokeWidth:s,nonScalingStroke:r,className:o="",children:l,iconNode:u=[],icon:f={node:u,aliases:[],size:24},...p},d)=>{let{size:h=24,strokeWidth:y=2,absoluteStrokeWidth:v=!1,nonScalingStroke:m=!1,color:c="currentColor",className:g=""}=uC()??{},S=!!l||lC(p),[_,T,C=[]]=oC(f,{color:t??c,width:a??e??h,height:n??e??h,strokeWidth:i??y,absoluteStrokeWidth:s??v,nonScalingStroke:r??m,className:Rc(g,o),hasA11yProp:S,attributes:p});return(0,Dc.createElement)(_,{ref:d,...T},[...C.map(([x,b])=>(0,Dc.createElement)(x,b)),...Array.isArray(l)?l:[l]])});function nt(t,e=[],a=[]){let n=typeof t=="string"?nC(t,e,a):t,i=(0,Pp.forwardRef)(({className:s,...r},o)=>(0,Pp.createElement)(cC,{ref:o,icon:n,className:s,...r}));return n.name&&(i.displayName=sC(n.name)),i}var dC={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};dC.node;var Pc=nt(dC);var fC={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};fC.node;var Nc=nt(fC);var hC={name:"cloud",size:24,node:[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]};hC.node;var Uc=nt(hC);var pC={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};pC.node;var Oc=nt(pC);var mC={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};mC.node;var Ml=nt(mC);var gC={name:"expand",size:24,node:[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]]};gC.node;var Bc=nt(gC);var xC={name:"gauge",size:24,node:[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]};xC.node;var Fc=nt(xC);var yC={name:"hard-drive",size:24,node:[["path",{d:"M10 16h.01",key:"1bzywj"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"18tbho"}],["path",{d:"M21.946 12.013H2.054",key:"zqlbp7"}],["path",{d:"M6 16h.01",key:"1pmjb7"}]]};yC.node;var kc=nt(yC);var SC={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};SC.node;var zc=nt(SC);var vC={name:"keyboard",size:24,node:[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]]};vC.node;var Hc=nt(vC);var _C={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};_C.node;var Gc=nt(_C);var MC={name:"mouse-pointer-2",size:24,node:[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]};MC.node;var Vc=nt(MC);var bC={name:"shield",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]};bC.node;var qc=nt(bC);var LC={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};LC.node;var li=nt(LC);var CC={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};CC.node;var Wc=nt(CC);var TC={name:"trophy",size:24,node:[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",key:"pwuv1l"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",key:"1y54w1"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",key:"e30mpu"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",key:"i0yafy"}]]};TC.node;var Hr=nt(TC);var AC={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]};AC.node;var cs=nt(AC);var IC={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};IC.node;var Xc=nt(IC);var wC={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};wC.node;var Yc=nt(wC);var EC={name:"wifi",size:24,node:[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]};EC.node;var Zc=nt(EC);var RC={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};RC.node;var ds=nt(RC);var DC={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};DC.node;var Kc=nt(DC);var Gr=["rifle","shotgun","dmr"],Wa={rifle:{id:"rifle",slot:1,code:"AEGIS-IX",label:"TR\u01AF\u1EDCNG XUNG K\xCDCH",auto:!0,magazine:30,cooldownSec:.14,reloadSec:1.4,damage:34,pellets:1,spreadHip:0,spreadAds:0,adsZoom:.78,recoilKick:.011,maxRange:95,tracerColor:"#bfffe2"},shotgun:{id:"shotgun",slot:2,code:"HYDRA-12",label:"SHOTGUN CHI\u1EBEN THU\u1EACT",auto:!1,magazine:8,cooldownSec:.66,reloadSec:1.7,damage:16,pellets:7,spreadHip:.055,spreadAds:.032,adsZoom:.86,recoilKick:.042,maxRange:38,tracerColor:"#ffd599"},dmr:{id:"dmr",slot:3,code:"VORTEX-SR",label:"B\u1EAEN T\u1EC8A T\u1EA6M XA",auto:!1,magazine:10,cooldownSec:.42,reloadSec:1.55,damage:62,pellets:1,spreadHip:.008,spreadAds:0,adsZoom:.52,recoilKick:.028,maxRange:110,tracerColor:"#9be6ff"}},BD={head:2,body:1,limb:.75};function PC(t,e){return Math.max(1,Math.round(t*BD[e]))}function NC(t,e,a,n,i=0){let s=n?a.spreadAds:a.spreadHip,r=[];for(let o=0;o<a.pellets;o++){let l=0,u=0;if(a.pellets>1&&o>0){let h=(o-1)/(a.pellets-1)*Math.PI*2+i*.67,y=s*(o%2===0?1:.78);l=Math.cos(h)*y,u=Math.sin(h)*y}else if(a.pellets===1&&s>0){let h=i*2.39996;l=Math.cos(h)*s*.5,u=Math.sin(h)*s*.5}let f=t+l,p=Math.max(-1.35,Math.min(1.35,e+u)),d=Math.cos(p);r.push([-Math.sin(f)*d,Math.sin(p),-Math.cos(f)*d])}return r}var _e=ia(tn(),1);function ny(t){return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(Math.floor(t%60)).padStart(2,"0")}`}function iy({stats:t,settings:e,onlineConnected:a,roomName:n,hitState:i,banner:s,nearbyDownedName:r,tabOpen:o,roster:l,radarCanvasRef:u,onSelectWeapon:f}){let p=t.shots?Math.round(t.hits/t.shots*100):0,d=Wa[t.weapon];return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsxs)("div",{className:"play-top",children:[(0,_e.jsxs)("div",{children:[(0,_e.jsx)("span",{className:"live-dot"}),t.mode==="waves"?`\u0110\u1EE2T ${String(t.wave).padStart(2,"0")}`:"T\u1EF0 DO",(0,_e.jsxs)("small",{children:[" ","/"," ",t.mode==="waves"?`C\xD2N ${t.remaining} M\u1EE4C TI\xCAU`:a?`CO-OP ${n}`:"\u0110\u1EA4U V\u1EDAI BOT"]})]}),(0,_e.jsx)("strong",{children:ny(t.time)}),a&&(0,_e.jsxs)("div",{className:"ping-pill",children:[(0,_e.jsx)(Zc,{size:12})," ",t.pingMs>0?`${t.pingMs} ms`:"ONLINE"]})]}),e.showMinimap&&(0,_e.jsxs)("div",{className:"radar-wrap","aria-hidden":"true",children:[(0,_e.jsx)("canvas",{ref:u,width:136,height:136,className:"radar-canvas"}),(0,_e.jsx)("div",{className:"radar-caption",children:"RADAR \xB7 [TAB] \u0110\u1ED8I H\xCCNH"})]}),t.ads&&t.weapon==="dmr"&&(0,_e.jsx)("div",{className:"scope-overlay","aria-hidden":"true"}),(0,_e.jsxs)("div",{className:`crosshair style-${e.crosshairStyle} ${t.ads?"ads":""} ${i==="head"?"headshot":i==="body"?"hit":""}`,style:{"--ch-color":e.crosshairColor},children:[(0,_e.jsx)("span",{}),(0,_e.jsx)("span",{}),(0,_e.jsx)("span",{}),(0,_e.jsx)("span",{}),(0,_e.jsx)("i",{})]}),i==="head"&&(0,_e.jsx)("div",{className:"headshot-tag",children:"HEADSHOT \xD72"}),s&&(0,_e.jsx)("div",{className:"hud-banner",children:s}),t.downed&&(0,_e.jsxs)("div",{className:"downed-alert",children:[(0,_e.jsxs)("b",{children:["\u26A0 B\u1EA0N \u0110ANG B\u1ECA G\u1EE4C (",t.bleedout,"s)"]}),(0,_e.jsx)("span",{children:"H\xE3y di chuy\u1EC3n v\u1EC1 ph\xEDa \u0111\u1ED3ng \u0111\u1ED9i \u0111\u1EC3 \u0111\u01B0\u1EE3c c\u1EE9u!"})]}),!t.downed&&r&&(0,_e.jsxs)("div",{className:"revive-prompt",children:["NH\u1EA4N ",(0,_e.jsx)("b",{children:"[E]"})," \u0110\u1EC2 C\u1EE8U \u0110\u1ED2NG \u0110\u1ED8I ",(0,_e.jsx)("strong",{children:r})]}),o&&(0,_e.jsxs)("div",{className:"tab-scoreboard",children:[(0,_e.jsxs)("div",{className:"tab-title",children:[(0,_e.jsxs)("span",{children:["\u0110\u1ED8I H\xCCNH CHI\u1EBEN \u0110\u1EA4U ",a&&n?`\xB7 PH\xD2NG ${n}`:""]}),(0,_e.jsxs)("small",{children:["\u0110\u1EE2T ",t.wave]})]}),(0,_e.jsxs)("div",{className:"tab-row header",children:[(0,_e.jsx)("span",{children:"\u0110\u1EB6C V\u1EE4"}),(0,_e.jsx)("span",{children:"TR\u1EA0NG TH\xC1I"}),(0,_e.jsx)("span",{children:"SINH L\u1EF0C"}),(0,_e.jsx)("span",{children:"H\u1EA0 G\u1EE4C"})]}),(0,_e.jsxs)("div",{className:"tab-row self",children:[(0,_e.jsxs)("span",{children:[e.agentName," (B\u1EA0N)"]}),(0,_e.jsx)("span",{children:t.downed?"\u0110ANG G\u1EE4C":"CHI\u1EBEN \u0110\u1EA4U"}),(0,_e.jsxs)("span",{children:[t.health," HP"]}),(0,_e.jsx)("strong",{children:t.kills})]}),l.map(h=>(0,_e.jsxs)("div",{className:"tab-row",children:[(0,_e.jsx)("span",{children:h.name}),(0,_e.jsx)("span",{children:h.downed?"\u26A0 C\u1EA6N C\u1EE8U":h.health>0?"CHI\u1EBEN \u0110\u1EA4U":"\u0110\xC3 H\u1EA0"}),(0,_e.jsxs)("span",{children:[h.health," HP"]}),(0,_e.jsx)("strong",{children:h.kills??0})]},h.id))]}),(0,_e.jsxs)("div",{className:"playing-hud",children:[(0,_e.jsxs)("div",{className:"hud-health",children:[(0,_e.jsxs)("div",{className:"hud-label",children:[(0,_e.jsx)(qc,{size:14})," SINH L\u1EF0C"," ",t.crouching&&(0,_e.jsx)("em",{className:"stance-pill",children:"NG\u1ED2I N\u1EA4P"})]}),(0,_e.jsxs)("div",{className:`hud-value ${t.health<=30?"low":""}`,children:[t.health,(0,_e.jsx)("small",{children:" / 100"})]}),(0,_e.jsx)("div",{className:"health-track",children:(0,_e.jsx)("i",{style:{width:`${t.health}%`}})})]}),(0,_e.jsxs)("div",{className:"hud-center-stack",children:[(0,_e.jsx)("div",{className:"weapon-bar",children:Gr.map(h=>{let y=Wa[h],v=t.weapon===h;return(0,_e.jsxs)("button",{type:"button",className:`weapon-slot ${v?"active":""}`,onPointerDown:m=>{m.stopPropagation(),f(h)},children:[(0,_e.jsxs)("small",{children:["[",y.slot,"]"]}),(0,_e.jsx)("b",{children:y.code}),(0,_e.jsx)("span",{children:t.ammos[h]})]},h)})}),(0,_e.jsxs)("div",{className:"hud-score",children:[(0,_e.jsxs)("div",{children:[(0,_e.jsx)("span",{className:"med-icon",children:"\u271A"})," [Q] M\xC1U ",(0,_e.jsx)("strong",{children:t.medkits})]}),(0,_e.jsxs)("div",{children:[(0,_e.jsx)(Wc,{size:14})," H\u1EA0 G\u1EE4C ",(0,_e.jsx)("strong",{children:String(t.kills).padStart(2,"0")})]}),(0,_e.jsxs)("div",{children:["\u25CE HS ",(0,_e.jsx)("strong",{children:t.headshots})]}),(0,_e.jsxs)("div",{children:[(0,_e.jsx)(Fc,{size:14})," CX ",(0,_e.jsxs)("strong",{children:[p,"%"]})]})]})]}),(0,_e.jsxs)("div",{className:"hud-ammo",children:[(0,_e.jsxs)("div",{className:"hud-label",children:[d.code," ",(0,_e.jsxs)("span",{children:[" / ",d.label]})]}),(0,_e.jsxs)("div",{className:"hud-value",children:[String(t.ammo).padStart(2,"0"),(0,_e.jsxs)("small",{children:[" / ",String(d.magazine).padStart(2,"0")]})]}),(0,_e.jsx)("div",{className:"ammo-caption",children:t.reloading?"\u0110ANG N\u1EA0P \u0110\u1EA0N...":t.ads?"\u0110ANG NG\u1EAEM CHU\u1EA8N (ADS)":"[R] N\u1EA0P \xB7 [CHU\u1ED8T PH\u1EA2I] NG\u1EAEM"})]})]})]})}var ui=ia(hi(),1);var FC={easy:{speedMult:.72,damageMult:.625,cooldownMult:1.4,label:"D\u1EC4"},normal:{speedMult:1,damageMult:1,cooldownMult:1,label:"TH\u01AF\u1EDCNG"},hard:{speedMult:1.42,damageMult:1.5,cooldownMult:.7,label:"KH\xD3"}},bl={striker:{kind:"striker",label:"STRIKER",maxHealth:100,speed:1.5,stopDistance:9,fireRange:22,damage:8,cooldownBase:2.3,cooldownJitter:1.5,scale:1,armorColor:"#879889",glowColor:"#ff8a59",dropChance:.25},rusher:{kind:"rusher",label:"RUSHER",maxHealth:70,speed:2.55,stopDistance:3.4,fireRange:14,damage:6,cooldownBase:1.45,cooldownJitter:.85,scale:.86,armorColor:"#98926e",glowColor:"#ffda57",dropChance:.28},heavy:{kind:"heavy",label:"TITAN",maxHealth:240,speed:1.05,stopDistance:10.5,fireRange:26,damage:13,cooldownBase:2.5,cooldownJitter:1.1,scale:1.24,armorColor:"#6f6478",glowColor:"#ff477e",dropChance:.85}};function Up(t){return t==="easy"||t==="normal"||t==="hard"}function Op(t){return t==="endless"||t==="waves"}function kC(t){return t<6?"striker":t%9===0?"heavy":t%3===0?"rusher":"striker"}function sy(t,e=1){let a=Math.max(1,Math.floor(t)),n=Math.max(0,e-1)*2,i=Math.min(30,4+a*2+n),s=[],r=a>=3?Math.min(4,Math.floor((a-1)/2)+(a%5===0?1:0)):0,o=a>=2?Math.min(i-r-2,Math.floor(i*.35)):1,l=Math.max(1,i-r-o);for(let u=0;u<l;u++)s.push("striker");for(let u=0;u<o;u++)s.push("rusher");for(let u=0;u<r;u++)s.push("heavy");return s}var ry="aimforge-scores-v1";function Jc(){try{let t=JSON.parse(localStorage.getItem(ry)||"[]");return Array.isArray(t)?t.filter(zD).slice(0,50):[]}catch{return[]}}function zD(t){if(!t||typeof t!="object")return!1;let e=t;return!(!(typeof e.name=="string"&&e.name.length>=1&&e.name.length<=16&&Up(e.difficulty)&&typeof e.date=="string"&&!Number.isNaN(Date.parse(e.date))&&Number.isInteger(e.kills)&&Number(e.kills)>=0&&Number(e.kills)<=1e4&&Number.isInteger(e.shots)&&Number(e.shots)>=0&&Number(e.shots)<=1e5&&Number.isInteger(e.hits)&&Number(e.hits)>=0&&Number(e.hits)<=Number(e.shots)&&Number(e.kills)<=Number(e.hits)&&typeof e.time=="number"&&Number.isFinite(e.time)&&e.time>=0&&e.time<=86400&&Number(e.shots)<=(e.time+1)*8)||e.headshots!==void 0&&(!Number.isInteger(e.headshots)||Number(e.headshots)<0||Number(e.headshots)>Number(e.hits))||e.wave!==void 0&&(!Number.isInteger(e.wave)||Number(e.wave)<1||Number(e.wave)>999)||e.mode!==void 0&&!Op(e.mode))}function zC(t){return[...t].sort((e,a)=>a.kills-e.kills||(a.wave??0)-(e.wave??0)||a.hits/Math.max(1,a.shots)-e.hits/Math.max(1,e.shots)||e.time-a.time)}function oy(t){let e=new URL(t.trim());if(e.protocol==="https:"&&(e.protocol="wss:"),e.protocol==="http:"&&(e.protocol="ws:"),!["ws:","wss:"].includes(e.protocol)||e.username||e.password||e.search||e.hash||e.pathname!=="/"&&e.pathname!=="/multiplayer")throw new Error("\u0110\u1ECBa ch\u1EC9 m\xE1y ch\u1EE7 kh\xF4ng h\u1EE3p l\u1EC7.");if(typeof window<"u"&&window.location.protocol==="https:"&&e.protocol!=="wss:")throw new Error("Trang HTTPS c\u1EA7n m\xE1y ch\u1EE7 c\xF3 WSS (TLS).");return e.pathname="/multiplayer",e.toString()}function HC(t){let e=new URL(t);return e.protocol=e.protocol==="wss:"?"https:":"http:",e.pathname="/api/online-scores",e.toString()}function qn(t,e){t?.socket.readyState===WebSocket.OPEN&&t.socket.send(JSON.stringify(e))}function GC(t,e){let a=new URL(t);return a.searchParams.set("server",e.url),a.searchParams.set("room",e.room),e.difficulty&&a.searchParams.set("difficulty",e.difficulty),e.mode&&a.searchParams.set("mode",e.mode),a.toString()}function VC(t){let e=new URLSearchParams(t),a=e.get("server")?.trim()||void 0,n=e.get("room")?.trim().toUpperCase()||void 0,i=n&&/^[A-Z0-9_-]{1,16}$/.test(n)?n:void 0,s=e.get("difficulty"),r=e.get("mode"),o=Up(s)?s:void 0,l=Op(r)?r:void 0;return!a&&!i?null:{server:a,room:i,difficulty:o,mode:l}}var et=ia(tn(),1),qC=!0,HD={easy:"D\u1EC4",normal:"TH\u01AF\u1EDCNG",hard:"KH\xD3"};function WC(t,e){return e==="top"?zC(t):[...t].sort((a,n)=>Date.parse(n.date)-Date.parse(a.date))}function ly({latest:t,defaultName:e,onlineConfig:a,onNameChange:n,onClose:i}){let[s,r]=(0,ui.useState)(()=>WC(Jc(),"top")),[o,l]=(0,ui.useState)("local"),[u,f]=(0,ui.useState)("top"),[p,d]=(0,ui.useState)(e||"\u0110\u1EB6C V\u1EE4"),[h,y]=(0,ui.useState)(!1),[v,m]=(0,ui.useState)(""),[c,g]=(0,ui.useState)(!1),[S,_]=(0,ui.useState)(!1),T=(0,ui.useRef)(0);async function C(b,N,w=h){let D=++T.current;if(l(b),f(N),m(""),b==="local"){g(!1),r(WC(Jc(),N));return}g(!0),r([]);try{let O=b==="online"&&a?new URL(HC(a.url)):new URL("/api/scores",window.location.origin);O.searchParams.set("sort",N),b==="online"&&w&&a&&O.searchParams.set("name",a.name);let V=await fetch(O,{cache:"no-store"});if(!V.ok)throw new Error;let P=await V.json();if(!Array.isArray(P))throw new Error;D===T.current&&r(P)}catch{D===T.current&&m("Kh\xF4ng k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7. L\u1ECBch s\u1EED tr\xEAn thi\u1EBFt b\u1ECB v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF l\u1EA1i.")}finally{D===T.current&&g(!1)}}async function x(){let b=p.trim().slice(0,16);if(!t||!b){m("H\xE3y nh\u1EADp t\xEAn c\u1EE7a b\u1EA1n.");return}g(!0),m(""),n(b);try{if(!(await fetch("/api/scores",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,name:b})})).ok)throw new Error;_(!0),await C("server",u),m("\u0110\xE3 g\u1EEDi \u0111i\u1EC3m l\xEAn m\xE1y ch\u1EE7.")}catch{m("Kh\xF4ng th\u1EC3 g\u1EEDi \u0111i\u1EC3m. H\xE3y th\u1EED l\u1EA1i khi c\xF3 k\u1EBFt n\u1ED1i.")}finally{g(!1)}}return(0,et.jsx)("div",{className:"scores-backdrop",onClick:i,children:(0,et.jsxs)("section",{className:"scores-panel",role:"dialog","aria-modal":"true","aria-label":"B\u1EA3ng th\xE0nh t\xEDch",onClick:b=>b.stopPropagation(),children:[(0,et.jsxs)("div",{className:"scores-heading",children:[(0,et.jsxs)("div",{children:[(0,et.jsx)("span",{className:"panel-eyebrow",children:"H\u1ED2 S\u01A0 CHI\u1EBEN \u0110\u1EA4U / 01"}),(0,et.jsxs)("h2",{children:[(0,et.jsx)(Hr,{size:22})," B\u1EA2NG TH\xC0NH T\xCDCH"]})]}),(0,et.jsx)("button",{className:"close-panel",onClick:i,"aria-label":"\u0110\xF3ng",children:(0,et.jsx)(ds,{size:20})})]}),(0,et.jsx)("p",{children:"Th\xE0nh t\xEDch offline l\u01B0u tr\xEAn thi\u1EBFt b\u1ECB. L\u01B0\u1EE3t co-op \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7 l\u01B0u t\u1EF1 \u0111\u1ED9ng khi k\u1EBFt th\xFAc."}),(0,et.jsxs)("div",{className:"score-tabs",children:[(0,et.jsxs)("button",{className:o==="local"?"active":"",onClick:()=>{C("local",u)},children:[(0,et.jsx)(kc,{size:15})," THI\u1EBET B\u1ECA"]}),!qC&&(0,et.jsxs)("button",{className:o==="server"?"active":"",onClick:()=>{C("server",u)},children:[(0,et.jsx)(Uc,{size:15})," M\xC1Y CH\u1EE6"]}),a&&(0,et.jsxs)("button",{className:o==="online"?"active":"",onClick:()=>{C("online",u)},children:[(0,et.jsx)(cs,{size:15})," CO-OP"]})]}),(0,et.jsxs)("div",{className:"score-filters",children:[(0,et.jsx)("button",{className:u==="top"?"active":"",onClick:()=>{C(o,"top")},children:"X\u1EBEP H\u1EA0NG"}),(0,et.jsx)("button",{className:u==="recent"?"active":"",onClick:()=>{C(o,"recent")},children:"L\u1ECACH S\u1EEC G\u1EA6N \u0110\xC2Y"}),o==="online"&&(0,et.jsxs)("label",{children:[(0,et.jsx)("input",{type:"checkbox",checked:h,onChange:b=>{y(b.target.checked),C(o,u,b.target.checked)}})," ","CH\u1EC8 T\xCAN C\u1EE6A T\xD4I"]})]}),(0,et.jsxs)("div",{className:"score-table",children:[(0,et.jsxs)("div",{className:"score-row score-header",children:[(0,et.jsx)("span",{children:"#"}),(0,et.jsx)("span",{children:"\u0110\u1EB6C V\u1EE4"}),(0,et.jsx)("span",{children:o==="online"?"PH\xD2NG":"CH\u1EBE \u0110\u1ED8"}),(0,et.jsx)("span",{children:"HS / CX"}),(0,et.jsx)("span",{children:"H\u1EA0 G\u1EE4C"})]}),s.length===0?(0,et.jsx)("div",{className:"score-empty",children:c?"\u0110ANG T\u1EA2I...":"CH\u01AFA C\xD3 TH\xC0NH T\xCDCH N\xC0O"}):s.slice(0,20).map((b,N)=>{let w=b.shots?Math.round(b.hits/b.shots*100):0,D=b.headshots??0,O="room"in b?`${b.room}${b.wave&&b.mode==="waves"?` \xB7 W${b.wave}`:""}`:`${HD[b.difficulty]}${b.mode==="waves"&&b.wave?` \xB7 W${b.wave}`:""}`;return(0,et.jsxs)("div",{className:"score-row",title:new Date(b.date).toLocaleString("vi-VN"),children:[(0,et.jsx)("span",{children:String(N+1).padStart(2,"0")}),(0,et.jsxs)("span",{children:[b.name,u==="recent"&&(0,et.jsxs)("small",{className:"score-date",children:[new Date(b.date).toLocaleString("vi-VN")," \xB7"," ",Math.floor(b.time/60),":",String(Math.floor(b.time%60)).padStart(2,"0")]})]}),(0,et.jsx)("span",{children:O}),(0,et.jsxs)("span",{children:[D>0?`${D} HS \xB7 `:"",w,"%"]}),(0,et.jsx)("strong",{children:b.kills})]},`${b.date}-${N}`)})]}),!qC&&t&&(0,et.jsxs)("div",{className:"score-submit",children:[(0,et.jsx)("label",{htmlFor:"agent-name",children:"G\u1EECI L\u01AF\u1EE2T V\u1EEAA CH\u01A0I L\xCAN M\xC1Y CH\u1EE6 NEXT.JS"}),(0,et.jsxs)("div",{children:[(0,et.jsx)("input",{id:"agent-name",maxLength:16,value:p,onChange:b=>d(b.target.value),placeholder:"T\xEAn \u0111\u1EB7c v\u1EE5"}),(0,et.jsx)("button",{disabled:c||S,onClick:()=>{x()},children:S?"\u0110\xC3 G\u1EECI":"G\u1EECI \u0110I\u1EC2M \u2197"})]}),(0,et.jsx)("small",{children:"\u0110i\u1EC3m g\u1EEDi th\u1EE7 c\xF4ng kh\xF4ng \u0111\u01B0\u1EE3c x\xE1c minh ch\u1ED1ng gian l\u1EADn."})]}),v&&(0,et.jsx)("div",{className:"score-message",children:v})]})})}var fs=ia(hi(),1);var Ke=ia(tn(),1);function uy({connected:t,config:e,defaultName:a,defaultDifficulty:n,defaultMode:i,onConnect:s,onDisconnect:r,onNameChange:o,onClose:l}){let[u,f]=(0,fs.useState)(()=>e?.url?e.url:typeof window>"u"?"":/^\d+-.*\.e2b\.app$/.test(window.location.host)?`wss://${window.location.host.replace(/^\d+-/,"4000-")}`:window.location.protocol==="http:"?`ws://${window.location.hostname}:4000`:""),[p,d]=(0,fs.useState)(e?.name||a||"\u0110\u1EB6C V\u1EE4"),[h,y]=(0,fs.useState)(e?.room||"ARENA"),[v,m]=(0,fs.useState)(e?.difficulty||n),[c,g]=(0,fs.useState)(e?.mode||i),[S,_]=(0,fs.useState)(!1),[T,C]=(0,fs.useState)(""),[x,b]=(0,fs.useState)(!1);async function N(){try{let D=oy(u),O=h.trim().toUpperCase(),V=p.trim().slice(0,16);if(!V||!/^[A-Z0-9_-]{1,16}$/.test(O))throw new Error("Nh\u1EADp t\xEAn v\xE0 m\xE3 ph\xF2ng (A\u2013Z, 0\u20139, _ ho\u1EB7c -, t\u1ED1i \u0111a 16 k\xFD t\u1EF1).");C(""),_(!0),o(V),await s({url:D,name:V,room:O,difficulty:v,mode:c}),l()}catch(D){C(D instanceof Error?D.message:"Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7.")}finally{_(!1)}}async function w(){try{let D=t&&e?e:{url:oy(u),room:h.trim().toUpperCase()||"ARENA",name:p.trim()||"\u0110\u1EB6C V\u1EE4",difficulty:v,mode:c},O=GC(window.location.href,D);await navigator.clipboard.writeText(O),b(!0),window.setTimeout(()=>b(!1),2e3)}catch(D){C(D instanceof Error?D.message:"Kh\xF4ng th\u1EC3 t\u1EA1o link m\u1EDDi.")}}return(0,Ke.jsx)("div",{className:"scores-backdrop",onClick:l,children:(0,Ke.jsxs)("section",{className:"scores-panel online-panel",role:"dialog","aria-modal":"true","aria-label":"Ph\xF2ng tr\u1EF1c tuy\u1EBFn",onClick:D=>D.stopPropagation(),children:[(0,Ke.jsxs)("div",{className:"scores-heading",children:[(0,Ke.jsxs)("div",{children:[(0,Ke.jsx)("span",{className:"panel-eyebrow",children:"CO-OP CHI\u1EBEN THU\u1EACT / T\u1ED0I \u0110A 8 NG\u01AF\u1EDCI"}),(0,Ke.jsxs)("h2",{children:[(0,Ke.jsx)(cs,{size:22})," PH\xD2NG TR\u1EF0C TUY\u1EBEN"]})]}),(0,Ke.jsx)("button",{className:"close-panel",onClick:l,"aria-label":"\u0110\xF3ng",children:(0,Ke.jsx)(ds,{size:20})})]}),(0,Ke.jsx)("p",{children:"Ph\u1ED1i h\u1EE3p ti\xEAu di\u1EC7t bot chung, h\u1ED7 tr\u1EE3 3 lo\u1EA1i v\u0169 kh\xED, v\u1EADt ph\u1EA9m ti\u1EBFp t\u1EBF v\xE0 nh\u1EA5n [E] c\u1EE9u \u0111\u1ED3ng \u0111\u1ED9i khi b\u1ECB g\u1EE5c."}),t&&e?(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsxs)("div",{className:"online-connected",children:[(0,Ke.jsx)("span",{className:"status-dot"})," \u0110\xC3 K\u1EBET N\u1ED0I \xB7 PH\xD2NG ",e.room," \xB7"," ",e.mode==="waves"?"THEO \u0110\u1EE2T WAVE":"T\u1EF0 DO"," (",e.difficulty==="easy"?"D\u1EC4":e.difficulty==="hard"?"KH\xD3":"TH\u01AF\u1EDCNG",")"]}),(0,Ke.jsx)("p",{children:"Sao ch\xE9p link m\u1EDDi g\u1EEDi cho b\u1EA1n b\xE8 \u0111\u1EC3 t\u1EF1 \u0111i\u1EC1n m\xE1y ch\u1EE7 & m\xE3 ph\xF2ng. Nh\u1EA5n \u0111\xF3ng r\u1ED3i b\u1EAFt \u0111\u1EA7u \u0111\u1EC3 v\xE0o tr\u1EADn."}),(0,Ke.jsx)("button",{type:"button",className:"online-action",onClick:()=>{w()},children:x?(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)(Nc,{size:15})," \u0110\xC3 SAO CH\xC9P LINK M\u1EDCI"]}):(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)(Oc,{size:15})," SAO CH\xC9P LINK M\u1EDCI B\u1EA0N B\xC8"]})}),(0,Ke.jsx)("button",{type:"button",className:"online-action secondary",onClick:()=>{r(),l()},children:"NG\u1EAET K\u1EBET N\u1ED0I / CH\u01A0I OFFLINE"})]}):(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsxs)("label",{children:["\u0110\u1ECAA CH\u1EC8 M\xC1Y CH\u1EE6",(0,Ke.jsx)("input",{value:u,onChange:D=>f(D.target.value),placeholder:"wss://ten-may-chu-cua-ban",autoComplete:"url"})]}),(0,Ke.jsxs)("div",{className:"online-two-col",children:[(0,Ke.jsxs)("label",{children:["T\xCAN \u0110\u1EB6C V\u1EE4",(0,Ke.jsx)("input",{value:p,onChange:D=>d(D.target.value),maxLength:16})]}),(0,Ke.jsxs)("label",{children:["M\xC3 PH\xD2NG",(0,Ke.jsx)("input",{value:h,onChange:D=>y(D.target.value.toUpperCase()),maxLength:16})]})]}),(0,Ke.jsxs)("div",{className:"online-options-block",children:[(0,Ke.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8 PH\xD2NG (\xC1P D\u1EE4NG KHI T\u1EA0O PH\xD2NG M\u1EDAI)"}),(0,Ke.jsxs)("div",{className:"segmented-row",children:[(0,Ke.jsx)("button",{type:"button",className:c==="waves"?"active":"",onClick:()=>g("waves"),children:"\u0110\u1EE2T T\u1EA4N C\xD4NG (WAVE)"}),(0,Ke.jsx)("button",{type:"button",className:c==="endless"?"active":"",onClick:()=>g("endless"),children:"T\u1EF0 DO LI\xCAN T\u1EE4C"})]})]}),(0,Ke.jsxs)("div",{className:"online-options-block",children:[(0,Ke.jsx)("span",{children:"\u0110\u1ED8 KH\xD3 PH\xD2NG"}),(0,Ke.jsx)("div",{className:"segmented-row",children:[["easy","D\u1EC4"],["normal","TH\u01AF\u1EDCNG"],["hard","KH\xD3"]].map(([D,O])=>(0,Ke.jsx)("button",{type:"button",className:v===D?"active":"",onClick:()=>m(D),children:O},D))})]}),(0,Ke.jsx)("p",{className:"online-hint",children:"Trang HTTPS nh\u01B0 GitHub Pages y\xEAu c\u1EA7u m\xE1y ch\u1EE7 WSS c\xF3 ch\u1EE9ng ch\u1EC9 TLS h\u1EE3p l\u1EC7."}),T&&(0,Ke.jsx)("div",{className:"score-message error",children:T}),(0,Ke.jsxs)("div",{className:"online-btn-row",children:[(0,Ke.jsx)("button",{type:"button",className:"online-action secondary",onClick:()=>{w()},children:x?"\u0110\xC3 CH\xC9P LINK":"LINK M\u1EDCI"}),(0,Ke.jsx)("button",{type:"button",className:"online-action",disabled:S,onClick:()=>{N()},children:S?"\u0110ANG K\u1EBET N\u1ED0I...":"K\u1EBET N\u1ED0I PH\xD2NG \u2197"})]})]})]})})}var XC="aimforge-settings-v1",YC=[{value:"#ddffdf",label:"XANH B\u1EA0C H\xC0"},{value:"#63f5ff",label:"XANH CYAN"},{value:"#ffe46b",label:"V\xC0NG QUANG H\u1ECCC"},{value:"#ff7b9c",label:"H\u1ED2NG LASER"}],Ia={agentName:"\u0110\u1EB6C V\u1EE4",sensitivity:1,fov:72,volume:.75,muted:!1,crosshairStyle:"cross",crosshairColor:"#ddffdf",quality:"high",showMinimap:!0,touchControls:!1};function cy(t,e,a,n){return typeof t!="number"||!Number.isFinite(t)?n:Math.max(e,Math.min(a,t))}function ZC(t){if(!t||typeof t!="object")return{...Ia};let e=t,a=typeof e.agentName=="string"?e.agentName.trim().slice(0,16):"",n=e.crosshairStyle==="dot"||e.crosshairStyle==="circle"||e.crosshairStyle==="cross"?e.crosshairStyle:Ia.crosshairStyle,i=e.quality==="low"||e.quality==="high"?e.quality:Ia.quality,s=typeof e.crosshairColor=="string"&&/^#[0-9a-fA-F]{6}$/.test(e.crosshairColor)?e.crosshairColor:Ia.crosshairColor;return{agentName:a||Ia.agentName,sensitivity:Number(cy(e.sensitivity,.25,3,Ia.sensitivity).toFixed(2)),fov:Math.round(cy(e.fov,60,105,Ia.fov)),volume:Number(cy(e.volume,0,1,Ia.volume).toFixed(2)),muted:!!e.muted,crosshairStyle:n,crosshairColor:s,quality:i,showMinimap:typeof e.showMinimap=="boolean"?e.showMinimap:Ia.showMinimap,touchControls:typeof e.touchControls=="boolean"?e.touchControls:Ia.touchControls}}function KC(){if(typeof window>"u")return{...Ia};try{let t=localStorage.getItem(XC);return t?ZC(JSON.parse(t)):{...Ia}}catch{return{...Ia}}}function JC(t){let e=ZC(t);if(typeof window<"u")try{localStorage.setItem(XC,JSON.stringify(e))}catch{}return e}var We=ia(tn(),1);function dy({settings:t,onChange:e,onClose:a}){function n(i){e({...t,...i})}return(0,We.jsx)("div",{className:"scores-backdrop",onClick:a,children:(0,We.jsxs)("section",{className:"scores-panel settings-panel",role:"dialog","aria-modal":"true","aria-label":"C\xE0i \u0111\u1EB7t h\u1EC7 th\u1ED1ng",onClick:i=>i.stopPropagation(),children:[(0,We.jsxs)("div",{className:"scores-heading",children:[(0,We.jsxs)("div",{children:[(0,We.jsx)("span",{className:"panel-eyebrow",children:"C\u1EA4U H\xCCNH CHI\u1EBEN THU\u1EACT / V2.0"}),(0,We.jsxs)("h2",{children:[(0,We.jsx)(li,{size:22})," C\xC0I \u0110\u1EB6T H\u1EC6 TH\u1ED0NG"]})]}),(0,We.jsx)("button",{className:"close-panel",onClick:a,"aria-label":"\u0110\xF3ng",children:(0,We.jsx)(ds,{size:20})})]}),(0,We.jsx)("p",{children:"T\xF9y ch\u1EC9nh chu\u1ED9t, g\xF3c nh\xECn, t\xE2m ng\u1EAFm v\xE0 hi\u1EC7u n\u0103ng. T\u1EF1 \u0111\u1ED9ng l\u01B0u tr\xEAn tr\xECnh duy\u1EC7t c\u1EE7a b\u1EA1n."}),(0,We.jsxs)("div",{className:"settings-grid",children:[(0,We.jsxs)("label",{className:"settings-field",children:[(0,We.jsx)("span",{children:"T\xCAN \u0110\u1EB6C V\u1EE4 (HI\u1EC2N TH\u1ECA B\u1EA2NG \u0110I\u1EC2M & CO-OP)"}),(0,We.jsx)("input",{type:"text",maxLength:16,value:t.agentName,onChange:i=>n({agentName:i.target.value.slice(0,16)||"\u0110\u1EB6C V\u1EE4"}),placeholder:"\u0110\u1EB6C V\u1EE4"})]}),(0,We.jsxs)("label",{className:"settings-field",children:[(0,We.jsxs)("span",{children:["\u0110\u1ED8 NH\u1EA0Y CHU\u1ED8T ",(0,We.jsxs)("strong",{children:[t.sensitivity.toFixed(2),"x"]})]}),(0,We.jsx)("input",{type:"range",min:.25,max:3,step:.05,value:t.sensitivity,onChange:i=>n({sensitivity:Number(i.target.value)})})]}),(0,We.jsxs)("label",{className:"settings-field",children:[(0,We.jsxs)("span",{children:["G\xD3C NH\xCCN (FOV) ",(0,We.jsxs)("strong",{children:[t.fov,"\xB0"]})]}),(0,We.jsx)("input",{type:"range",min:60,max:105,step:1,value:t.fov,onChange:i=>n({fov:Number(i.target.value)})})]}),(0,We.jsxs)("label",{className:"settings-field",children:[(0,We.jsxs)("span",{children:["\xC2M L\u01AF\u1EE2NG T\u1ED4NG ",(0,We.jsxs)("strong",{children:[Math.round(t.volume*100),"%"]})]}),(0,We.jsx)("input",{type:"range",min:0,max:1,step:.05,value:t.volume,onChange:i=>n({volume:Number(i.target.value),muted:!1})})]}),(0,We.jsxs)("div",{className:"settings-field",children:[(0,We.jsx)("span",{children:"KI\u1EC2U T\xC2M NG\u1EAEM"}),(0,We.jsx)("div",{className:"segmented-row",children:[["cross","CH\u1EEE TH\u1EACP"],["dot","CH\u1EA4M T\xC2M"],["circle","V\xD2NG QUANG H\u1ECCC"]].map(([i,s])=>(0,We.jsx)("button",{type:"button",className:t.crosshairStyle===i?"active":"",onClick:()=>n({crosshairStyle:i}),children:s},i))})]}),(0,We.jsxs)("div",{className:"settings-field",children:[(0,We.jsx)("span",{children:"M\xC0U T\xC2M NG\u1EAEM"}),(0,We.jsx)("div",{className:"color-swatches",children:YC.map(i=>(0,We.jsxs)("button",{type:"button",title:i.label,className:t.crosshairColor===i.value?"active":"",style:{"--swatch":i.value},onClick:()=>n({crosshairColor:i.value}),children:[(0,We.jsx)("i",{style:{background:i.value}}),i.label]},i.value))})]}),(0,We.jsxs)("div",{className:"settings-field",children:[(0,We.jsx)("span",{children:"CH\u1EA4T L\u01AF\u1EE2NG \u0110\u1ED2 H\u1ECCA"}),(0,We.jsxs)("div",{className:"segmented-row",children:[(0,We.jsx)("button",{type:"button",className:t.quality==="high"?"active":"",onClick:()=>n({quality:"high"}),children:"CAO (\u0110\u1ED4 B\xD3NG M\u1ECAN)"}),(0,We.jsx)("button",{type:"button",className:t.quality==="low"?"active":"",onClick:()=>n({quality:"low"}),children:"T\u1ED0I \u01AFU FPS (M\xC1Y Y\u1EBEU)"})]})]}),(0,We.jsxs)("div",{className:"settings-toggles",children:[(0,We.jsxs)("label",{children:[(0,We.jsx)("input",{type:"checkbox",checked:t.showMinimap,onChange:i=>n({showMinimap:i.target.checked})}),(0,We.jsx)("span",{children:"HI\u1EC2N TH\u1ECA RADAR CHI\u1EBEN THU\u1EACT (G\xD3C TR\xC1I)"})]}),(0,We.jsxs)("label",{children:[(0,We.jsx)("input",{type:"checkbox",checked:t.touchControls,onChange:i=>n({touchControls:i.target.checked})}),(0,We.jsx)("span",{children:"B\u1EACT N\xDAT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG (MOBILE / TABLET)"})]})]})]}),(0,We.jsxs)("div",{className:"settings-footer",children:[(0,We.jsx)("button",{type:"button",className:"online-action secondary",onClick:()=>e({...Ia,agentName:t.agentName}),children:"KH\xD4I PH\u1EE4C M\u1EB6C \u0110\u1ECANH"}),(0,We.jsx)("button",{type:"button",className:"online-action",onClick:a,children:"XONG"})]})]})})}var Ll=ia(hi(),1),an=ia(tn(),1);function fy({bridgeRef:t,ads:e,crouching:a,canRevive:n,onLook:i,onFireChange:s,onToggleAds:r,onReload:o,onJump:l,onToggleCrouch:u,onHeal:f,onRevive:p,onPause:d}){let h=(0,Ll.useRef)(null),y=(0,Ll.useRef)({x:0,y:0}),v=(0,Ll.useRef)(null),[m,c]=(0,Ll.useState)({x:0,y:0}),g=42;return(0,an.jsxs)("div",{className:"touch-layer",children:[(0,an.jsx)("div",{className:"touch-stick",onPointerDown:S=>{if(h.current!==null)return;S.currentTarget.setPointerCapture(S.pointerId),h.current=S.pointerId;let _=S.currentTarget.getBoundingClientRect();y.current={x:_.left+_.width/2,y:_.top+_.height/2}},onPointerMove:S=>{if(h.current!==S.pointerId)return;let _=S.clientX-y.current.x,T=S.clientY-y.current.y,C=Math.hypot(_,T),x=C>g?g/C:1,b=_*x,N=T*x;c({x:b,y:N}),t.current.moveX=b/g,t.current.moveY=-N/g},onPointerUp:S=>{h.current===S.pointerId&&(h.current=null,c({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},onPointerCancel:S=>{h.current===S.pointerId&&(h.current=null,c({x:0,y:0}),t.current.moveX=0,t.current.moveY=0)},children:(0,an.jsx)("div",{className:"touch-stick-knob",style:{transform:`translate(${m.x}px, ${m.y}px)`}})}),(0,an.jsx)("div",{className:"touch-look-zone",onPointerDown:S=>{v.current===null&&(S.currentTarget.setPointerCapture(S.pointerId),v.current={id:S.pointerId,x:S.clientX,y:S.clientY})},onPointerMove:S=>{if(!v.current||v.current.id!==S.pointerId)return;let _=S.clientX-v.current.x,T=S.clientY-v.current.y;v.current.x=S.clientX,v.current.y=S.clientY,i(_*1.6,T*1.6)},onPointerUp:S=>{v.current?.id===S.pointerId&&(v.current=null)},onPointerCancel:S=>{v.current?.id===S.pointerId&&(v.current=null)}}),(0,an.jsxs)("div",{className:"touch-actions",children:[n&&(0,an.jsx)("button",{type:"button",className:"touch-btn revive",onPointerDown:p,children:"C\u1EE8U"}),(0,an.jsx)("button",{type:"button",className:`touch-btn ${e?"active":""}`,onPointerDown:r,children:"NG\u1EAEM"}),(0,an.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:l,children:"NH\u1EA2Y"}),(0,an.jsx)("button",{type:"button",className:`touch-btn ${a?"active":""}`,onPointerDown:u,children:"NG\u1ED2I"}),(0,an.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:o,children:"N\u1EA0P"}),(0,an.jsx)("button",{type:"button",className:"touch-btn",onPointerDown:f,children:"+M\xC1U"}),(0,an.jsx)("button",{type:"button",className:"touch-btn fire",onPointerDown:S=>{S.currentTarget.setPointerCapture(S.pointerId),s(!0)},onPointerUp:()=>s(!1),onPointerCancel:()=>s(!1),children:"B\u1EAEN"})]}),(0,an.jsx)("button",{type:"button",className:"touch-pause-btn",onPointerDown:d,children:"T\u1EA0M D\u1EEANG"})]})}var Bp=class{constructor(){this.ctx=null;this.noiseBuffer=null;this.volume=.75;this.muted=!1}setConfig(e,a){this.volume=Math.max(0,Math.min(1,e)),this.muted=a}ensureContext(){if(this.muted||this.volume<=.001)return null;try{if(this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&this.ctx.resume(),!this.noiseBuffer){let e=Math.floor(this.ctx.sampleRate*.22),a=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=a.getChannelData(0);for(let i=0;i<e;i++)n[i]=(Math.random()*2-1)*Math.exp(-i/(e*.35));this.noiseBuffer=a}return this.ctx}catch{return null}}gainScale(e){return Math.max(5e-4,e*this.volume)}playTone(e,a,n,i,s,r=0){let o=this.ensureContext();if(o)try{let l=o.currentTime+r,u=o.createOscillator(),f=o.createGain();u.type=i,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(Math.max(28,a),l+n),f.gain.setValueAtTime(this.gainScale(s),l),f.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(f),f.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playNoise(e,a,n,i,s=1.1,r=0){let o=this.ensureContext();if(!(!o||!this.noiseBuffer))try{let l=o.currentTime+r,u=o.createBufferSource();u.buffer=this.noiseBuffer;let f=o.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(e,l),f.Q.setValueAtTime(s,l);let p=o.createGain();p.gain.setValueAtTime(this.gainScale(i),l),p.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(f),f.connect(p),p.connect(o.destination),u.start(l),u.stop(l+n+.01)}catch{}}playShot(e){e==="rifle"?(this.playNoise(1850,"bandpass",.075,.09,.9),this.playTone(155,50,.085,"sawtooth",.055)):e==="shotgun"?(this.playNoise(920,"lowpass",.16,.14,.8),this.playTone(98,34,.17,"triangle",.09),this.playTone(340,220,.05,"square",.02,.24)):(this.playNoise(2600,"bandpass",.11,.1,1.3),this.playTone(220,44,.15,"sawtooth",.065),this.playTone(880,310,.09,"sine",.025))}playHit(e){e?(this.playTone(1220,1480,.075,"sine",.06),this.playTone(1840,2120,.11,"triangle",.045,.02)):this.playTone(680,420,.06,"sine",.04)}playWeaponSwitch(){this.playTone(420,560,.045,"triangle",.025)}playReloadStart(){this.playTone(280,170,.09,"triangle",.035),this.playNoise(1400,"bandpass",.05,.03,1.5,.08)}playReloadDone(){this.playTone(390,580,.07,"triangle",.035),this.playTone(640,780,.06,"sine",.025,.05)}playFootstep(e){this.playTone(e?92:76,36,.055,"sine",e?.026:.017),this.playNoise(380,"lowpass",.04,e?.018:.011)}playJump(){this.playTone(115,210,.09,"sine",.03)}playHeal(){this.playTone(480,660,.12,"sine",.045),this.playTone(660,880,.14,"sine",.04,.08)}playPickup(e){e==="medkit"?this.playHeal():(this.playTone(440,590,.08,"triangle",.04),this.playTone(620,820,.09,"triangle",.035,.06))}playHurt(){this.playTone(105,42,.15,"sawtooth",.05),this.playNoise(420,"lowpass",.1,.04)}playWaveClear(){this.playTone(523.25,530,.12,"triangle",.045,0),this.playTone(659.25,665,.12,"triangle",.045,.11),this.playTone(783.99,795,.22,"sine",.05,.22)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.noiseBuffer=null)}};var Qc=[{x:-9,z:-8,w:5,d:3,h:2.5},{x:9,z:-10,w:5,d:3,h:2.5},{x:-15,z:-1,w:3,d:5,h:2.8},{x:15,z:1,w:3,d:5,h:2.8},{x:-7,z:7,w:4,d:3,h:1.5},{x:8,z:8,w:4,d:3,h:1.5},{x:0,z:-15,w:5,d:3,h:2},{x:0,z:18,w:5,d:3,h:1.5}],Fp=[[-11,-17],[0,-20],[11,-16],[-18,-12],[17,-4],[-13,2],[-21,-21],[21,-20],[-21,12],[21,12]],jc=[[-20,-20],[20,-18],[-20,10],[20,10],[0,-22],[-10,-20],[12,-22],[-18,-4]];function nr(t,e,a=.45){return Math.abs(t)>27||Math.abs(e)>27?!0:Qc.some(n=>Math.abs(t-n.x)<n.w/2+a&&Math.abs(e-n.z)<n.d/2+a)}var QC=[0,.55,-.55,1.05,-1.05,1.52,-1.52];function jC(t,e,a,n,i=.6,s=1){let r=a-t,o=n-e,l=Math.hypot(r,o);if(l<1e-4)return[0,0];let u=Math.atan2(r,o),f=Math.min(1.35,l);for(let p=0;p<QC.length;p++){let h=QC[p]*(s>=0?1:-1),y=u+h,v=Math.sin(y),m=Math.cos(y);if(!nr(t+v*f,e+m*f,i)&&!nr(t+v*(f*.5),e+m*(f*.5),i))return[v,m]}return[r/l,o/l]}function $C(t,e,a,n,i,s,r){let o=t.getContext("2d");if(!o)return;let l=t.width,u=l/2,f=(u-10)/29;o.clearRect(0,0,l,l),o.save(),o.beginPath(),o.arc(u,u,u-2,0,Math.PI*2),o.fillStyle="rgba(8, 19, 16, 0.82)",o.fill(),o.lineWidth=1.5,o.strokeStyle="rgba(185, 248, 213, 0.35)",o.stroke(),o.clip(),o.strokeStyle="rgba(185, 248, 213, 0.1)",o.lineWidth=1;for(let v of[u*.38,u*.72])o.beginPath(),o.arc(u,u,v,0,Math.PI*2),o.stroke();o.save(),o.translate(u,u),o.rotate(n);let p=(v,m)=>[(v-e)*f,(m-a)*f],[d,h]=p(-27,-27),y=54*f;o.strokeStyle="rgba(143, 255, 225, 0.25)",o.strokeRect(d,h,y,y),o.fillStyle="rgba(145, 175, 158, 0.34)";for(let v of Qc){let[m,c]=p(v.x-v.w/2,v.z-v.d/2);o.fillRect(m,c,v.w*f,v.d*f)}for(let v of r){let[m,c]=p(v.x,v.z);o.fillStyle=v.kind==="medkit"?"#7dffb3":"#73dbff",o.fillRect(m-2.2,c-2.2,4.4,4.4)}for(let v of s){let[m,c]=p(v.x,v.z);o.beginPath(),o.arc(m,c,3.6,0,Math.PI*2),o.fillStyle=v.downed?"#ff6448":"#7efcd2",o.fill()}for(let v of i){let[m,c]=p(v.x,v.z);o.beginPath();let g=v.kind==="heavy"?4.4:v.kind==="rusher"?2.8:3.3;o.arc(m,c,g,0,Math.PI*2),o.fillStyle=v.kind==="heavy"?"#ff477e":v.kind==="rusher"?"#ffda57":"#ff8a59",o.fill()}o.restore(),o.beginPath(),o.moveTo(u,u),o.arc(u,u,u*.65,-Math.PI/2-.52,-Math.PI/2+.52),o.closePath(),o.fillStyle="rgba(185, 248, 213, 0.11)",o.fill(),o.beginPath(),o.arc(u,u,3.5,0,Math.PI*2),o.fillStyle="#ffffff",o.fill(),o.restore()}function GD(t,e,a,n){let i=t.getContext("2d");if(!i)return;let s=t.width,r=t.height;i.clearRect(0,0,s,r),i.fillStyle=n?"rgba(48, 14, 14, 0.88)":"rgba(10, 24, 20, 0.84)",i.strokeStyle=n?"#ff7b66":"#8fffe1",i.lineWidth=3,i.strokeRect(4,4,s-8,r-8),i.fillRect(4,4,s-8,r-8),i.font="bold 24px Barlow, Arial, sans-serif",i.textAlign="center",i.fillStyle=n?"#ffb4a2":"#e8fff2";let o=n?`\u26A0 ${e} \xB7 C\u1EA6N C\u1EE8U`:e;i.fillText(o.slice(0,22),s/2,34);let l=22,u=46,f=s-44,p=11;i.fillStyle="rgba(255, 255, 255, 0.16)",i.fillRect(l,u,f,p);let d=n?1:Math.max(0,Math.min(1,a/100));i.fillStyle=n?"#ff6448":a>35?"#9ef8c6":"#ffad66",i.fillRect(l,u,Math.round(f*d),p)}function e1(t){let e=new Ep({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),e.setSize(t.clientWidth,t.clientHeight),e.shadowMap.enabled=!0,e.shadowMap.type=kh,e.outputColorSpace=Ha,e.toneMapping=Sc,e.toneMappingExposure=1.15,t.appendChild(e.domElement);let a=new Ju;a.background=new ct("#1a292d"),a.fog=new Ku("#243638",.023);let n=new Ga(72,t.clientWidth/t.clientHeight,.08,115);n.position.set(0,1.7,22),n.rotation.order="YXZ",a.add(n),a.add(new cc("#c4e7de","#293338",2));let i=new mc("#e0e8d3",2.8);i.position.set(-15,35,15),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.camera.left=-35,i.shadow.camera.right=35,i.shadow.camera.top=35,i.shadow.camera.bottom=-35,i.shadow.normalBias=.04,a.add(i);let s=[],r=[],o=($,ve={})=>{let Me=new lc({color:$,roughness:.82,...ve});return s.push(Me),Me},l=o("#404d49"),u=o("#354441"),f=o("#202d2c"),p=o("#81958a"),d=o("#74847a"),h=o("#e0ad63",{emissive:"#9c5a1c",emissiveIntensity:.35}),y=o("#8fffe1",{emissive:"#59f6c6",emissiveIntensity:2}),v=o("#8be8ff",{emissive:"#35c9ff",emissiveIntensity:2.1}),m=o("#172321",{metalness:.55,roughness:.4}),c=o("#586c61",{metalness:.5,roughness:.45}),g=o("#9eeac4",{emissive:"#165e42",emissiveIntensity:.5}),S=o("#9dfcc5",{emissive:"#25c26e",emissiveIntensity:1.4}),_=o("#93e7ff",{emissive:"#2295d4",emissiveIntensity:1.4}),T=[];function C($,ve,Me,He,it,R,be,ie=a,Be=!1){let oe=new rs($,ve,Me);r.push(oe);let st=new fn(oe,He);return st.position.set(it,R,be),st.castShadow=!0,st.receiveShadow=!0,ie.add(st),Be&&T.push(st),st}C(58,.4,58,l,0,-.25,0,a,!0);for(let $=-24;$<=24;$+=6)C(.025,.012,54,d,$,-.035,0),C(54,.012,.025,d,0,-.034,$);for(let $ of[-28,28]){C(1,9,58,u,$,4.5,0,a,!0),C(.12,.1,55,y,$*.98,3.1,0);for(let ve=-24;ve<=24;ve+=8)C(1.5,10,1.4,f,$,5,ve,a,!0)}for(let $ of[-28,28]){C(58,9,1,u,0,4.5,$,a,!0),C(55,.1,.12,y,0,3.1,$*.98);for(let ve=-24;ve<=24;ve+=8)C(1.4,10,1.5,f,ve,5,$,a,!0)}for(let $=0;$<18;$++){let ve=$/18*Math.PI*2,Me=38+$%3*5,He=12+$%5*4;C(5+$%3,He,5,$%2?f:u,Math.sin(ve)*Me,He/2-1,Math.cos(ve)*Me)}for(let $ of Qc){C($.w,$.h,$.d,f,$.x,$.h/2,$.z,a,!0),C($.w+.12,.12,$.d+.12,p,$.x,$.h+.02,$.z),C($.w*.55,.09,.04,h,$.x,$.h*.65,$.z+$.d/2+.025);for(let ve of[-1,1])C(.1,$.h*.8,.08,p,$.x+ve*($.w/2-.25),$.h/2,$.z+$.d/2+.04)}let x=new oc(4.4,4.47,64),b=new Ur({color:"#97c0a9",side:Vn});r.push(x),s.push(b);let N=new fn(x,b);N.rotation.x=-Math.PI/2,N.position.y=-.02,a.add(N);let w=N.clone();w.scale.setScalar(.75),a.add(w);for(let $=0;$<8;$++){let ve=$*Math.PI/4,Me=C(.12,.018,.8,h,Math.sin(ve)*4.1,-.01,Math.cos(ve)*4.1);Me.rotation.y=ve}let D=new Ja;D.position.set(.42,-.42,-.83),D.rotation.set(-.02,-.08,-.02),n.add(D);let O=new Ja;C(.24,.22,.78,m,0,0,0,O),C(.17,.11,.56,c,0,.14,-.05,O),C(.12,.12,.48,m,0,.03,-.56,O),C(.18,.15,.14,c,0,.03,-.82,O),C(.1,.3,.14,m,0,-.23,.15,O).rotation.x=-.3,C(.07,.07,.22,y,.12,.02,.05,O),C(.06,.07,.13,h,0,.24,.08,O),D.add(O);let V=new Ja;V.visible=!1,C(.28,.24,.72,m,0,-.01,.04,V),C(.24,.13,.64,c,0,.08,-.38,V),C(.09,.09,.68,m,-.06,.05,-.48,V),C(.09,.09,.68,m,.06,.05,-.48,V),C(.26,.14,.32,p,0,-.05,-.38,V),C(.08,.06,.26,h,.14,.03,.02,V),D.add(V);let P=new Ja;P.visible=!1,C(.21,.2,.86,m,0,-.01,.02,P),C(.09,.09,.76,c,0,.03,-.68,P),C(.14,.12,.12,v,0,.03,-1.04,P),C(.11,.11,.44,m,0,.23,-.02,P),C(.13,.13,.07,c,0,.23,-.24,P),C(.08,.08,.03,v,0,.23,.2,P),D.add(P);let X={rifle:O,shotgun:V,dmr:P},te=new hc("#ffcf85",0,8.5);te.position.set(0,.05,-.98),D.add(te);function W($){O.visible=$==="rifle",V.visible=$==="shotgun",P.visible=$==="dmr"}let ue=o("#253533",{metalness:.5,roughness:.5}),K=[],ne=[];function re($,ve,Me){return $.userData.botIndex=ve,$.userData.hitbox=Me,ne.push($),$}function Pe($,ve,Me,He="striker"){let it=bl[He],R=new Ja;R.position.set($,0,ve),a.add(R);let be=o(it.armorColor,{metalness:.45,roughness:.45}),ie=o(it.glowColor,{emissive:it.glowColor,emissiveIntensity:2}),Be=re(C(.8,.9,.42,be,0,1.37,0,R),Me,"body"),oe=re(C(.24,.2,.05,ie,0,1.42,.23,R),Me,"body"),st=re(C(.55,.5,.4,ue,0,2.08,0,R),Me,"head"),le=re(C(.42,.11,.04,ie,0,2.08,.22,R),Me,"head"),ze=re(C(.68,.14,.28,ie,0,2.4,0,R),Me,"head");ze.visible=He==="heavy";let A=[],M=[Be];for(let ee of[-1,1])A.push(re(C(.22,.77,.25,ue,ee*.55,1.32,0,R),Me,"limb")),M.push(re(C(.3,.26,.34,be,ee*.55,1.7,0,R),Me,"limb")),A.push(re(C(.25,.85,.3,ue,ee*.22,.48,0,R),Me,"limb")),M.push(re(C(.29,.18,.39,be,ee*.22,.12,.04,R),Me,"limb"));let B={index:Me,kind:He,group:R,body:Be,armorMeshes:M,glowMeshes:[oe,le,ze],crest:ze,limbs:A,health:it.maxHealth,maxHealth:it.maxHealth,speed:it.speed,phase:Math.random()*7,cooldown:1+Math.random()*2.5,dead:!1,hitFlash:0,deathAt:0};return Ye(B,He),K.push(B),B}function Ye($,ve){let Me=bl[ve];$.kind=ve,$.maxHealth=Me.maxHealth,$.speed=Me.speed*(.92+$.index%3*.08),$.group.scale.setScalar(Me.scale),$.crest.visible=ve==="heavy";for(let He of $.armorMeshes)He.material.color.set(Me.armorColor);for(let He of $.glowMeshes){let it=He.material;it.color.set(Me.glowColor),it.emissive.set(Me.glowColor)}}for(let $=0;$<8;$++){let ve=Pe(0,-20,$,"striker");$>=6&&(ve.dead=!0,ve.group.visible=!1)}let Q=[],xe=[],Ae=new rs(.075,.075,.075);r.push(Ae);function Fe($,ve,Me,He=.13){let it=new An().setFromPoints([$,ve]),R=new fl({color:Me,transparent:!0,opacity:.9,depthWrite:!1}),be=new tc(it,R);a.add(be),Q.push({line:be,life:He,maxLife:He})}function Ce($,ve,Me=6){if(!(xe.length>90))for(let He=0;He<Me;He++){let it=new Ur({color:ve,transparent:!0,opacity:1}),R=new fn(Ae,it);R.position.copy($),a.add(R),xe.push({mesh:R,vx:(Math.random()-.5)*5.2,vy:1.2+Math.random()*4.2,vz:(Math.random()-.5)*5.2,life:.24+Math.random()*.14})}}function Qe($){for(let ve=Q.length-1;ve>=0;ve--){let Me=Q[ve];Me.life-=$,Me.line.material.opacity=Math.max(0,Me.life/Me.maxLife),Me.life<=0&&(a.remove(Me.line),Me.line.geometry.dispose(),Me.line.material.dispose(),Q.splice(ve,1))}for(let ve=xe.length-1;ve>=0;ve--){let Me=xe[ve];Me.life-=$,Me.vy-=14*$,Me.mesh.position.x+=Me.vx*$,Me.mesh.position.y+=Me.vy*$,Me.mesh.position.z+=Me.vz*$,Me.mesh.material.opacity=Math.max(0,Me.life*3.2),Me.life<=0&&(a.remove(Me.mesh),Me.mesh.material.dispose(),xe.splice(ve,1))}}let Ft=new Map;function ke($,ve){let Me=new Set;for(let He of $){Me.add(He.id);let it=Ft.get(He.id);if(!it){let R=new Ja;He.kind==="medkit"?(C(.46,.28,.46,f,0,.35,0,R),C(.32,.08,.1,S,0,.51,0,R),C(.1,.08,.32,S,0,.51,0,R)):(C(.42,.32,.32,f,0,.36,0,R),C(.34,.1,.24,_,0,.52,0,R)),a.add(R),it={id:He.id,kind:He.kind,group:R},Ft.set(He.id,it)}it.group.position.set(He.x,Math.sin(ve*3.5+He.id)*.09,He.z),it.group.rotation.y=ve*1.8+He.id}for(let[He,it]of Ft.entries())Me.has(He)||(a.remove(it.group),Ft.delete(He))}let ht=new Map;function Tt($,ve,Me,He,it,R,be){let ie=ht.get($);if(!ie){let oe=new Ja;C(.8,.9,.42,g,0,1.37,0,oe),C(.55,.5,.4,m,0,2.08,0,oe),C(.4,.1,.04,y,0,2.08,.22,oe);for(let M of[-1,1])C(.24,.8,.25,m,M*.55,1.32,0,oe),C(.25,.85,.3,m,M*.22,.48,0,oe);let st=document.createElement("canvas");st.width=320,st.height=72;let le=new nc(st);le.colorSpace=Ha;let ze=new cl({map:le,transparent:!0,depthTest:!1}),A=new ec(ze);A.position.set(0,2.75,0),A.scale.set(2.1,.48,1),oe.add(A),oe.position.set(Me,0,He),a.add(oe),ie={id:$,group:oe,labelSprite:A,labelCanvas:st,lastLabelKey:"",x:Me,z:He,yaw:it,downed:be},ht.set($,ie)}ie.x=Me,ie.z=He,ie.yaw=it,ie.downed=be,ie.group.visible=R>0||be,ie.group.rotation.z=be?1.15:0;let Be=`${ve}|${Math.round(R)}|${be?1:0}`;if(ie.lastLabelKey!==Be){ie.lastLabelKey=Be,GD(ie.labelCanvas,ve,R,be);let oe=ie.labelSprite.material.map;oe&&(oe.needsUpdate=!0)}return ie}function dt($){let ve=ht.get($);if(!ve)return;a.remove(ve.group);let Me=ve.labelSprite.material;Me.map?.dispose(),Me.dispose(),ht.delete($)}function Wt(){for(let $ of[...ht.keys()])dt($)}function Ht($){let ve=$==="high";e.setPixelRatio(Math.min(window.devicePixelRatio,ve?1.5:1)),e.shadowMap.enabled=ve,i.castShadow=ve,e.shadowMap.needsUpdate=!0}function na(){e.setSize(t.clientWidth,t.clientHeight),n.aspect=t.clientWidth/t.clientHeight,n.updateProjectionMatrix()}function bt(){for(Wt(),ke([],0);Q.length;){let $=Q.pop();a.remove($.line),$.line.geometry.dispose(),$.line.material.dispose()}for(;xe.length;){let $=xe.pop();a.remove($.mesh),$.mesh.material.dispose()}for(let $ of r)$.dispose();for(let $ of s)$.dispose();e.dispose(),e.domElement.remove()}return{renderer:e,scene:a,camera:n,innerRing:w,weaponRig:D,muzzle:te,obstacleMeshes:T,bots:K,botHitboxMeshes:ne,remotePlayers:ht,setActiveWeaponModel:W,configureBotKind:Ye,spawnTracer:Fe,spawnImpact:Ce,updateEffects:Qe,syncPickups:ke,upsertRemotePlayer:Tt,removeRemotePlayer:dt,clearRemotePlayers:Wt,applyQuality:Ht,resize:na,dispose:bt}}var Y=ia(tn(),1);function hy(t="waves"){return{health:100,weapon:"rifle",ammo:Wa.rifle.magazine,ammos:{rifle:Wa.rifle.magazine,shotgun:Wa.shotgun.magazine,dmr:Wa.dmr.magazine},kills:0,shots:0,hits:0,headshots:0,time:0,reloading:!1,medkits:3,wave:1,remaining:6,mode:t,crouching:!1,ads:!1,downed:!1,bleedout:0,pingMs:0}}function py(){let t=(0,at.useRef)(null),e=(0,at.useRef)(null),a=(0,at.useRef)({moveX:0,moveY:0}),n=(0,at.useRef)(null),i=(0,at.useRef)(null),[s,r]=(0,at.useState)(Ia),o=(0,at.useRef)(Ia),[l,u]=(0,at.useState)("ready"),[f,p]=(0,at.useState)("normal"),d=(0,at.useRef)("normal"),[h,y]=(0,at.useState)("waves"),v=(0,at.useRef)("waves"),[m,c]=(0,at.useState)(!1),[g,S]=(0,at.useState)(!1),[_,T]=(0,at.useState)(!1),[C,x]=(0,at.useState)(!1),[b,N]=(0,at.useState)(!1),[w,D]=(0,at.useState)(null),O=(0,at.useRef)(null),[V,P]=(0,at.useState)(null),[X,te]=(0,at.useState)(()=>hy("waves")),[W,ue]=(0,at.useState)([]),[K,ne]=(0,at.useState)(!1),[re,Pe]=(0,at.useState)(""),[Ye,Q]=(0,at.useState)(""),[xe,Ae]=(0,at.useState)(""),[Fe,Ce]=(0,at.useState)(!1),[Qe,Ft]=(0,at.useState)("none"),[ke,ht]=(0,at.useState)(!1),[Tt,dt]=(0,at.useState)(!1),Wt=(0,at.useRef)(null),Ht=(0,at.useRef)(null),na=(0,at.useRef)(null),bt=(0,at.useCallback)((be,ie=2400)=>{Q(be),na.current&&clearTimeout(na.current),na.current=setTimeout(()=>Q(""),ie)},[]),$=(0,at.useCallback)(be=>{let ie=JC(be);o.current=ie,r(ie),i.current?.setConfig(ie.volume,ie.muted),n.current?.applyQuality(ie.quality)},[]);(0,at.useEffect)(()=>{let be=KC();o.current=be,i.current?.setConfig(be.volume,be.muted),n.current?.applyQuality(be.quality),queueMicrotask(()=>{r(be);let ie=VC(window.location.search);ie&&(ie.difficulty&&(d.current=ie.difficulty,p(ie.difficulty)),ie.mode&&(v.current=ie.mode,y(ie.mode)),D({url:ie.server||"",room:ie.room||"ARENA",name:be.agentName,difficulty:ie.difficulty||"normal",mode:ie.mode||"waves"}),S(!0))})},[]);let ve=(0,at.useCallback)(be=>{let ie={name:o.current.agentName||"\u0110\u1EB6C V\u1EE4",kills:be.kills,shots:be.shots,hits:be.hits,headshots:be.headshots,wave:be.wave,mode:be.mode,time:Math.round(be.time),difficulty:d.current,date:new Date().toISOString()};P(ie);try{localStorage.setItem(ry,JSON.stringify([ie,...Jc()].slice(0,50)))}catch{}},[]);async function Me(be){let ie=new WebSocket(be.url),Be={socket:ie,config:be,id:"",joined:!1,pingMs:0,queue:[]};await new Promise((oe,st)=>{let le=window.setTimeout(()=>{ie.close(),st(new Error("K\u1EBFt n\u1ED1i h\u1EBFt th\u1EDDi gian. Ki\u1EC3m tra \u0111\u1ECBa ch\u1EC9 m\xE1y ch\u1EE7."))},8e3);ie.onopen=()=>{window.clearTimeout(le),oe()},ie.onerror=()=>{window.clearTimeout(le),st(new Error("Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Ki\u1EC3m tra WSS v\xE0 tr\u1EA1ng th\xE1i m\xE1y ch\u1EE7."))},ie.onclose=()=>{window.clearTimeout(le),st(new Error("M\xE1y ch\u1EE7 \u0111\xE3 \u0111\xF3ng k\u1EBFt n\u1ED1i."))}}),O.current?.socket.close(),O.current=Be,ie.onmessage=oe=>{try{let st=JSON.parse(oe.data);if(st.type==="pong"){Be.pingMs=Math.max(1,Math.round(performance.now()-st.t));return}Be.queue.length<140&&Be.queue.push(st)}catch{}},ie.onclose=()=>{O.current===Be&&(Be.queue.push({type:"disconnected"}),N(!1))},ie.onerror=()=>{},D(be),N(!0),Ae("")}function He(){let be=O.current;be&&(qn(be,{type:"leave"}),be.socket.close()),O.current=null,N(!1),ue([]),Ae("")}let it=(0,at.useCallback)(be=>{Ft(be?"head":"body"),Wt.current&&clearTimeout(Wt.current),Wt.current=setTimeout(()=>Ft("none"),be?220:130)},[]),R=(0,at.useCallback)(()=>{ht(!0),Ht.current&&clearTimeout(Ht.current),Ht.current=setTimeout(()=>ht(!1),250)},[]);return(0,at.useEffect)(()=>{let be=t.current;if(!be)return;let ie;try{ie=e1(be)}catch{queueMicrotask(()=>dt(!0));return}let Be=new Bp;Be.setConfig(o.current.volume,o.current.muted),i.current=Be,ie.applyQuality(o.current.quality);let{renderer:oe,scene:st,camera:le,innerRing:ze,weaponRig:A,muzzle:M,bots:B}=ie,ee="ready",E=hy(v.current),ce=0,fe=0,j=1.7,J=0,pe=0,I=!1,G=!1,q=!1,me=!0,he=0,ge=-10,Ue=0,we=0,de=0,Oe=0,tt=0,Le=0,At=!1,xt=!1,Wn=0,Cl=0,Xn=[],ir=0,sr=6,ed=1,Ba=[],rr=[],Vr=[],Sa=new Set,or=new xc,Yn=new gc,lr=new k;function It(){te({...E,ammos:{...E.ammos},crouching:I,ads:G,pingMs:O.current?.pingMs||0})}function ur(Z){ee!=="playing"||E.downed||E.weapon===Z||(E.weapon=Z,E.ammo=E.ammos[Z],E.reloading=!1,Ue=0,ie.setActiveWeaponModel(Z),Be.playWeaponSwitch(),xt&&qn(O.current,{type:"weapon",weapon:Z}),It())}function Tl(){if(!(ee!=="playing"||E.downed||E.medkits<=0||E.health>=100)){if(xt){qn(O.current,{type:"heal"}),Be.playHeal();return}E.health=Math.min(100,E.health+35),E.medkits--,Be.playHeal(),It()}}function Al(){ee!=="playing"||E.downed||J<=.01&&(I=!1,pe=7.4,Be.playJump())}function td(){ee!=="playing"||!xt||E.downed||qn(O.current,{type:"revive"})}function zp(Z){if(Ba=[],ir=0,Z==="waves"){let ae=sy(1,1),Ut=ae.slice(0,6);Xn=ae.slice(6),sr=Ut.length,E.wave=1,E.remaining=ae.length,B.forEach((gt,pa)=>{if(pa<Ut.length){let rt=Fp[pa%Fp.length];ie.configureBotKind(gt,Ut[pa]),gt.group.position.set(rt[0],0,rt[1]),gt.health=gt.maxHealth,gt.dead=!1,gt.group.visible=!0,gt.group.rotation.z=0,gt.hitFlash=0,gt.cooldown=1+Math.random()*2.4}else gt.dead=!0,gt.group.visible=!1})}else Xn=[],sr=6,E.wave=1,E.remaining=6,B.forEach((ae,Ut)=>{if(Ut<6){let gt=Fp[Ut];ie.configureBotKind(ae,"striker"),ae.group.position.set(gt[0],0,gt[1]),ae.health=ae.maxHealth,ae.dead=!1,ae.group.visible=!0,ae.group.rotation.z=0,ae.hitFlash=0,ae.cooldown=1+Math.random()*2.8}else ae.dead=!0,ae.group.visible=!1})}function Hp(){ie.clearRemotePlayers(),ie.syncPickups([],0),Vr=[],ue([]),Pe("");let Z=O.current?O.current.config.mode||"endless":v.current;E=hy(Z),we=0,Ue=0,ge=-10,he=0,J=0,pe=0,j=1.7,I=!1,G=!1,le.position.set(0,1.7,22),ce=0,fe=0,le.rotation.set(0,0,0),ie.setActiveWeaponModel("rifle"),zp(Z),It()}function Il(){ee="playing",u("playing"),Ae(""),or.getDelta()}function L(){if(o.current.touchControls){Il();return}if(document.pointerLockElement!==oe.domElement){let Z=oe.domElement.requestPointerLock();Z&&typeof Z.catch=="function"&&Z.catch(()=>{xt&&(qn(O.current,{type:"leave"}),O.current&&(O.current.joined=!1,O.current.queue.length=0),xt=!1),Ae("Kh\xF4ng th\u1EC3 kh\xF3a chu\u1ED9t. H\xE3y nh\u1EA5n l\u1EA1i v\xE0o m\xE0n h\xECnh ho\u1EB7c b\u1EADt \u0110i\u1EC1u khi\u1EC3n c\u1EA3m \u1EE9ng trong C\xE0i \u0111\u1EB7t.")})}}function U(){if(ee==="gameover"||ee==="ready"){let Z=O.current;if(Z&&Z.socket.readyState!==WebSocket.OPEN){Ae("\u0110\xE3 m\u1EA5t k\u1EBFt n\u1ED1i. M\u1EDF PH\xD2NG ONLINE \u0111\u1EC3 k\u1EBFt n\u1ED1i l\u1EA1i ho\u1EB7c ch\u1ECDn ch\u01A1i offline.");return}Hp(),xt=!!Z,Z?(Z.joined=!1,Z.id="",Z.queue.length=0,qn(Z,{type:"leave"}),qn(Z,{type:"join",room:Z.config.room,name:Z.config.name,difficulty:Z.config.difficulty||d.current,mode:Z.config.mode||v.current})):v.current==="waves"&&bt("\u0110\u1EE2T 01 \u2014 TI\xCAU DI\u1EC6T TO\xC0N B\u1ED8 M\u1EE4C TI\xCAU")}L()}function H(){ee==="playing"&&(document.pointerLockElement===oe.domElement?document.exitPointerLock():(ee="paused",u("paused"),q=!1,G=!1,Sa.clear(),a.current.moveX=0,a.current.moveY=0))}function F(){let Z=Wa[E.weapon];ee!=="playing"||E.downed||E.reloading||E.ammo>=Z.magazine||(xt&&qn(O.current,{type:"reload"}),E.reloading=!0,Ue=we+Z.reloadSec,Be.playReloadStart(),It())}function z(Z){let ae=Wa[E.weapon];if(ee!=="playing"||E.downed||E.reloading||Z-ge<ae.cooldownSec||xt&&!O.current?.joined||!ae.auto&&!me)return;if(E.ammo<=0){F();return}me=!1,ge=Z,E.ammo--,E.ammos[E.weapon]=E.ammo,E.shots++,Oe=Math.min(1.4,Oe+(ae.id==="shotgun"?1.25:ae.id==="dmr"?1.05:.85)),M.intensity=ae.id==="shotgun"?9.5:7.2,Be.playShot(ae.id);let Ut=ce,gt=fe,pa=he++,rt=NC(Ut,gt,ae,G,pa),Xt=A.localToWorld(new k(0,.05,-.98));fe=en.clamp(fe+ae.recoilKick*(G?.65:1),-1.32,1.32),le.rotation.set(fe,ce,0);let Ge=!1,Ve=!1;for(let Gt of rt){let Ea=new k(Gt[0],Gt[1],Gt[2]);Yn.set(le.position,Ea),Yn.far=ae.maxRange;let Zn=Yn.intersectObjects(ie.botHitboxMeshes,!1).find(ps=>{let Ra=B[ps.object.userData.botIndex];return Ra&&!Ra.dead&&Ra.group.visible}),wi=Yn.intersectObjects(ie.obstacleMeshes,!1)[0],qr=!!(Zn&&wi&&wi.distance<Zn.distance-.05),Wr=Zn&&!qr?Zn.point:wi?.point??Yn.ray.at(ae.maxRange,new k);if(ie.spawnTracer(Xt,Wr,ae.tracerColor),Zn&&!qr){let ps=Zn.object.userData.hitbox||"body";if(ie.spawnImpact(Zn.point,ps==="head"?"#ffe46b":"#ff956c",ps==="head"?9:5),!xt){let Ra=B[Zn.object.userData.botIndex],Gp=PC(ae.damage,ps);if(Ra.health-=Gp,Ra.hitFlash=.18,Ge=!0,ps==="head"&&(Ve=!0),Ra.health<=0&&!Ra.dead){Ra.dead=!0,Ra.deathAt=we,E.kills++;let Kn=bl[Ra.kind];Ba.length<6&&Math.random()<Kn.dropChance&&Ba.push({id:ed++,kind:Math.random()<.55?"medkit":"ammo",x:Ra.group.position.x,z:Ra.group.position.z}),E.mode==="waves"?(E.remaining=Math.max(0,E.remaining-1),Ra.cooldown=Xn.length>0?we+1.4:Number.POSITIVE_INFINITY):Ra.cooldown=we+3}}}else wi&&ie.spawnImpact(wi.point,"#a9f5d4",3)}if(xt){qn(O.current,{type:"shoot",yaw:Ut,pitch:gt,weapon:E.weapon,ads:G}),E.ammo<=0&&F(),It();return}Ge&&(E.hits++,Ve&&E.headshots++,it(Ve),Be.playHit(Ve)),E.ammo<=0&&F(),It()}function Se(Z,ae){if(ee!=="playing")return;let Ut=.0022*o.current.sensitivity*(G?.62:1);ce-=Z*Ut,fe=en.clamp(fe-ae*Ut,-1.32,1.32),le.rotation.set(fe,ce,0)}function Ee(){document.pointerLockElement===oe.domElement?Il():ee==="playing"&&!o.current.touchControls&&(ee="paused",u("paused"),q=!1,G=!1,ne(!1),Sa.clear())}function ye(Z){document.pointerLockElement===oe.domElement&&Se(Z.movementX,Z.movementY)}function Te(Z){ee==="playing"&&(Z.button===0?(q=!0,me=!0,z(we)):Z.button===2&&(G=!0,It()))}function Ne(Z){Z.button===0?(q=!1,me=!0):Z.button===2&&(G=!1,It())}function je(Z){if(ee!=="playing"||E.downed)return;let Ut=(Gr.indexOf(E.weapon)+(Z.deltaY>0?1:-1)+Gr.length)%Gr.length;ur(Gr[Ut])}function pt(Z){Z.preventDefault()}function Re(Z){ee==="playing"&&(["KeyW","KeyA","KeyS","KeyD","Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Z.code)&&Z.preventDefault(),Sa.add(Z.code),!Z.repeat&&(Z.code==="KeyR"?F():Z.code==="KeyQ"?Tl():Z.code==="Space"?Al():Z.code==="KeyC"?(I=!I,It()):Z.code==="ControlLeft"||Z.code==="ControlRight"?(I=!0,It()):Z.code==="Digit1"?ur("rifle"):Z.code==="Digit2"?ur("shotgun"):Z.code==="Digit3"?ur("dmr"):Z.code==="KeyE"?td():Z.code==="Tab"?ne(!0):Z.code==="Escape"&&o.current.touchControls&&H()))}function mt(Z){Sa.delete(Z.code),Z.code==="ControlLeft"||Z.code==="ControlRight"?(I=!1,It()):Z.code==="Tab"&&ne(!1)}function aa(){Sa.clear(),q=!1,G=!1,ne(!1)}function Nt(){ie.resize()}function Rt(){Ce(!!document.fullscreenElement),ie.resize()}function va(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Ae("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 to\xE0n m\xE0n h\xECnh."))}document.addEventListener("pointerlockchange",Ee),document.addEventListener("mousemove",ye),document.addEventListener("mousedown",Te),document.addEventListener("mouseup",Ne),window.addEventListener("wheel",je,{passive:!0}),oe.domElement.addEventListener("contextmenu",pt),window.addEventListener("keydown",Re),window.addEventListener("keyup",mt),window.addEventListener("blur",aa),window.addEventListener("resize",Nt),document.addEventListener("fullscreenchange",Rt),n.current={start:U,pause:H,reload:F,heal:Tl,jump:Al,toggleCrouch:()=>{I=!I,It()},toggleAds:()=>{G=!G,It()},setFire:Z=>{q=Z,Z?(me=!0,z(we)):me=!0},look:Se,revive:td,selectWeapon:ur,fullscreen:va,applyQuality:Z=>ie.applyQuality(Z)};function De(Z){Z.weapon&&Z.weapon!==E.weapon&&(E.weapon=Z.weapon,ie.setActiveWeaponModel(Z.weapon)),Z.ammos&&(E.ammos={...Z.ammos}),E.health=Z.health,E.ammo=Z.ammo,E.medkits=Z.medkits,E.kills=Z.kills,E.shots=Z.shots,E.hits=Z.hits,E.headshots=Z.headshots??E.headshots,E.time=Z.time,E.reloading=Z.reloading,E.downed=!!Z.downed,E.bleedout=Z.bleedout??0;let ae=Math.hypot(le.position.x-Z.x,le.position.z-Z.z);ae>3.5?(le.position.x=Z.x,le.position.z=Z.z):ae>.65&&(le.position.x=en.lerp(le.position.x,Z.x,.3),le.position.z=en.lerp(le.position.z,Z.z,.3))}function wa(){let Z=O.current;if(!(!xt||!Z))for(let ae of Z.queue.splice(0))if(ae.type==="joined")Z.joined=!0,Z.id=ae.id,ae.mode&&(E.mode=ae.mode),ae.wave&&(E.wave=ae.wave),ae.difficulty&&(d.current=ae.difficulty),le.position.set(ae.x,1.7,ae.z);else if(ae.type==="snapshot"&&Z.joined){De(ae.self),ae.wave!==void 0&&(E.wave=ae.wave),ae.remaining!==void 0&&(E.remaining=ae.remaining),ae.mode&&(E.mode=ae.mode),rr=ae.pickups||[];let Ut=new Set;for(let Ge of ae.bots){Ut.add(Ge.id);let Ve=B[Ge.id];Ve&&(Ge.kind&&Ve.kind!==Ge.kind&&ie.configureBotKind(Ve,Ge.kind),Ve.group.position.set(Ge.x,0,Ge.z),Ge.health<=0?Ve.dead||(Ve.dead=!0,Ve.deathAt=we):(Ve.dead=!1,Ve.group.visible=!0,Ve.group.rotation.z=0,Ve.group.rotation.y=Math.atan2(le.position.x-Ge.x,le.position.z-Ge.z),Ve.limbs.forEach((Gt,Ea)=>{Gt.rotation.x=Math.sin(performance.now()*.006+Ve.phase+(Ea%2?Math.PI:0))*.22})),Ve.health=Ge.health)}for(let Ge of B)Ut.has(Ge.index)||(Ge.dead=!0,Ge.group.visible=!1);let gt=new Set,pa=[],rt="",Xt=3.6;for(let Ge of ae.players)if(Ge.id!==Z.id&&(gt.add(Ge.id),pa.push(Ge),ie.upsertRemotePlayer(Ge.id,Ge.name,Ge.x,Ge.z,Ge.yaw,Ge.health,!!Ge.downed),Ge.downed)){let Ve=Math.hypot(Ge.x-le.position.x,Ge.z-le.position.z);Ve<=Xt&&(Xt=Ve,rt=Ge.name)}for(let Ge of[...ie.remotePlayers.keys()])gt.has(Ge)||ie.removeRemotePlayer(Ge);Vr=pa,ue(pa),Pe(rt),It()}else if(ae.type==="hit"){let Ut=!!ae.headshot;it(Ut);let gt=B[ae.bot];gt&&(gt.hitFlash=.18),Be.playHit(Ut)}else if(ae.type==="tracer"){let Ut=new k(ae.from[0],ae.from[1],ae.from[2]),gt=new k(ae.to[0],ae.to[1],ae.to[2]);ie.spawnTracer(Ut,gt,ae.color),ie.spawnImpact(gt,ae.color,3)}else ae.type==="damage"?(E.health=ae.health,ae.downed&&(E.downed=!0,G=!1,bt("\u26A0 B\u1EA0N \u0110\xC3 G\u1EE4C \u2014 CH\u1EDC \u0110\u1ED2NG \u0110\u1ED8I NH\u1EA4N [E] C\u1EE8U!",3200)),R(),Be.playHurt(),It()):ae.type==="revived"?(E.downed=!1,E.health=ae.health,Be.playHeal(),bt(`\u271A \u0110\u01AF\u1EE2C C\u1EE8U B\u1EDEI ${ae.by}`),It()):ae.type==="wave"?(E.wave=ae.wave,E.remaining=ae.total,Be.playWaveClear(),bt(`\u0110\u1EE2T ${String(ae.wave).padStart(2,"0")} B\u1EAET \u0110\u1EA6U \xB7 ${ae.total} M\u1EE4C TI\xCAU`),It()):ae.type==="pickup"?(Be.playPickup(ae.kind),bt(ae.kind==="medkit"?"\u271A NH\u1EB6T B\u1ED8 C\u1EE8U TH\u01AF\u01A0NG":"\u26A1 TI\u1EBEP T\u1EBE \u0110\u1EA0N & GI\xC1P (+15 HP)",1800)):ae.type==="defeated"&&ee!=="gameover"?(De(ae.self),ee="gameover",u("gameover"),ve(E),q=!1,G=!1,Z.joined=!1,document.pointerLockElement&&document.exitPointerLock(),It()):ae.type==="error"?(Ae(ae.message),ee="gameover",u("gameover"),document.pointerLockElement&&document.exitPointerLock()):ae.type==="disconnected"&&(ee==="playing"||ee==="paused")&&(ee="gameover",u("gameover"),Ae("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. H\xE3y k\u1EBFt n\u1ED1i l\u1EA1i ho\u1EB7c ch\u1ECDn ch\u01A1i offline."),q=!1,G=!1,ve(E),document.pointerLockElement&&document.exitPointerLock(),It())}function Ct(){if(At)return;Le=requestAnimationFrame(Ct);let Z=Math.min(or.getDelta(),.05);wa(),ie.updateEffects(Z);for(let ae of ie.remotePlayers.values())ae.group.position.x=en.lerp(ae.group.position.x,ae.x,Math.min(1,Z*12)),ae.group.position.z=en.lerp(ae.group.position.z,ae.z,Math.min(1,Z*12)),ae.group.rotation.y=Math.atan2(-Math.sin(ae.yaw),-Math.cos(ae.yaw));if(xt)for(let ae of B)ae.hitFlash=Math.max(0,ae.hitFlash-Z),ae.body.material.emissive.set(ae.hitFlash>0?"#ff6644":"#000000"),ae.dead&&ae.group.visible&&(ae.group.rotation.z=Math.min(1.35,(we-ae.deathAt)*4),we-ae.deathAt>.7&&(ae.group.visible=!1));if(ee==="playing"){if(we+=Z,E.time=we,xt&&O.current?.joined&&performance.now()-Cl>2500&&(Cl=performance.now(),qn(O.current,{type:"ping",t:performance.now()})),!xt&&E.reloading&&we>=Ue){let Kn=Wa[E.weapon];E.ammo=Kn.magazine,E.ammos[E.weapon]=Kn.magazine,E.reloading=!1,Be.playReloadDone(),It()}q&&Wa[E.weapon].auto&&z(we);let ae=I||E.downed?1.05:1.7;j=en.lerp(j,ae,Math.min(1,Z*12)),(J>0||pe!==0)&&(J+=pe*Z,pe-=20.5*Z,J<=0&&(J=0,pe=0)),le.position.y=j+J;let Ut=Wa[E.weapon],gt=o.current.fov*(G?Ut.adsZoom:1);Math.abs(le.fov-gt)>.05&&(le.fov=en.lerp(le.fov,gt,Math.min(1,Z*14)),le.updateProjectionMatrix());let pa=Number(Sa.has("KeyW")||Sa.has("ArrowUp"))-Number(Sa.has("KeyS")||Sa.has("ArrowDown")),rt=Number(Sa.has("KeyD")||Sa.has("ArrowRight"))-Number(Sa.has("KeyA")||Sa.has("ArrowLeft")),Xt=pa+a.current.moveY,Ge=rt+a.current.moveX,Ve=Math.hypot(Xt,Ge),Gt=Ve>1?Xt/Ve:Xt,Ea=Ve>1?Ge/Ve:Ge,hs=(Sa.has("ShiftLeft")||Sa.has("ShiftRight"))&&!I&&!G&&!E.downed,Zn=E.downed?2.1:I?3.1:G?3.6:hs?8:5.3,wi=(Ea*Math.cos(ce)-Gt*Math.sin(ce))*Zn*Z,qr=(-Gt*Math.cos(ce)-Ea*Math.sin(ce))*Zn*Z,Wr=0;(!xt||O.current?.joined)&&(nr(le.position.x+wi,le.position.z)||(le.position.x+=wi,Wr+=Math.abs(wi)),nr(le.position.x,le.position.z+qr)||(le.position.z+=qr,Wr+=Math.abs(qr))),Wr>.001&&J<=.02&&!E.downed&&(tt+=Wr,tt>=(hs?2.3:1.85)&&(tt=0,Be.playFootstep(hs))),xt&&O.current?.joined&&performance.now()-Wn>85&&(Wn=performance.now(),qn(O.current,{type:"move",x:le.position.x,y:le.position.y,z:le.position.z,yaw:ce,pitch:fe})),Oe=Math.max(0,Oe-Z*6.5),M.intensity=Math.max(0,M.intensity-Z*65);let ps=G?.13:.42,Ra=(G?-.31:-.42)-Oe*.065+(Ve>.1&&J<=.02?Math.sin(we*(hs?13:9.5))*.012:0)-(E.reloading?.14:0),Gp=(G?-.68:-.83)+Oe*.11;if(A.position.x=en.lerp(A.position.x,ps,Z*14),A.position.y=en.lerp(A.position.y,Ra,Z*16),A.position.z=en.lerp(A.position.z,Gp,Z*16),A.rotation.z=en.lerp(A.rotation.z,E.reloading?-.42:Ea*-.035-(G?0:.02),Z*7),A.rotation.x=en.lerp(A.rotation.x,E.reloading?-.26:-.02+Oe*.08,Z*7),ze.rotation.z+=Z*.1,xt)ie.syncPickups(rr,we);else{for(let Xe=Ba.length-1;Xe>=0;Xe--){let Dt=Ba[Xe];Math.hypot(le.position.x-Dt.x,le.position.z-Dt.z)<=1.65&&(Ba.splice(Xe,1),Dt.kind==="medkit"?E.medkits<5?E.medkits++:E.health=Math.min(100,E.health+25):(E.ammos={rifle:Wa.rifle.magazine,shotgun:Wa.shotgun.magazine,dmr:Wa.dmr.magazine},E.ammo=E.ammos[E.weapon],E.reloading=!1,E.health=Math.min(100,E.health+15)),Be.playPickup(Dt.kind),bt(Dt.kind==="medkit"?"\u271A NH\u1EB6T B\u1ED8 C\u1EE8U TH\u01AF\u01A0NG":"\u26A1 \u0110\u1EA6Y \u0110\u1EA0N TO\xC0N B\u1ED8 V\u0168 KH\xCD (+15 HP)",1800),It())}if(ie.syncPickups(Ba,we),E.mode==="waves"&&B.filter(Dt=>!Dt.dead&&Dt.group.visible).length===0&&Xn.length===0){if(!ir)ir=we+2.3,Be.playWaveClear(),bt(`HO\xC0N TH\xC0NH \u0110\u1EE2T ${String(E.wave).padStart(2,"0")} \xB7 +1 C\u1EE8U TH\u01AF\u01A0NG`),E.medkits=Math.min(5,E.medkits+1),It();else if(we>=ir){ir=0,E.wave++;let Dt=sy(E.wave,1),ci=Dt.slice(0,6);Xn=Dt.slice(6),E.remaining=Dt.length,B.forEach((nn,_a)=>{if(_a<ci.length){let wn=jc[(_a+E.wave)%jc.length];ie.configureBotKind(nn,ci[_a]),nn.group.position.set(wn[0],0,wn[1]),nn.health=nn.maxHealth,nn.dead=!1,nn.group.visible=!0,nn.group.rotation.z=0,nn.cooldown=1.6+Math.random()}else nn.dead=!0,nn.group.visible=!1}),bt(`\u0110\u1EE2T ${String(E.wave).padStart(2,"0")} B\u1EAET \u0110\u1EA6U \xB7 ${Dt.length} M\u1EE4C TI\xCAU`),It()}}let Kn=FC[d.current];B.forEach((Xe,Dt)=>{if(ee!=="playing")return;if(Xe.dead){if(Xe.group.visible&&(Xe.group.rotation.z=Math.min(1.35,(we-Xe.deathAt)*4),we-Xe.deathAt>.8&&(Xe.group.visible=!1)),we>=Xe.cooldown){let _a="striker";if(E.mode==="waves"){if(Xn.length===0){Xe.cooldown=Number.POSITIVE_INFINITY;return}_a=Xn.shift()}else _a=kC(sr++);let wn=jc[(Dt+sr)%jc.length];ie.configureBotKind(Xe,_a),Xe.group.position.set(wn[0],0,wn[1]),Xe.health=Xe.maxHealth,Xe.dead=!1,Xe.group.visible=!0,Xe.group.rotation.z=0,Xe.cooldown=1.8}return}let ci=bl[Xe.kind];Xe.hitFlash=Math.max(0,Xe.hitFlash-Z),Xe.body.material.emissive.set(Xe.hitFlash>0?"#ff6644":"#000000"),lr.set(le.position.x-Xe.group.position.x,0,le.position.z-Xe.group.position.z);let nn=lr.length();if(Xe.group.rotation.y=Math.atan2(lr.x,lr.z),Xe.limbs.forEach((_a,wn)=>{_a.rotation.x=Math.sin(we*7+Xe.phase+(wn%2?Math.PI:0))*(nn>ci.stopDistance?.3:.04)}),nn>ci.stopDistance){let[_a,wn]=jC(Xe.group.position.x,Xe.group.position.z,le.position.x,le.position.z,.6,Dt%2===0?1:-1),wl=Xe.speed*Kn.speedMult*Z,El=Xe.group.position.x+_a*wl,Vp=Xe.group.position.z+wn*wl;nr(El,Xe.group.position.z,.6)||(Xe.group.position.x=El),nr(Xe.group.position.x,Vp,.6)||(Xe.group.position.z=Vp)}else{let _a=Xe.group.position.x+Math.cos(we*1.4+Xe.phase)*Z*.45;nr(_a,Xe.group.position.z,.6)||(Xe.group.position.x=_a)}if(Xe.cooldown-=Z,nn<ci.fireRange&&Xe.cooldown<=0){Xe.cooldown=(ci.cooldownBase+Math.random()*ci.cooldownJitter)*Kn.cooldownMult;let _a=Xe.group.position.clone().add(new k(0,1.5*ci.scale,0)),wn=le.position.clone().add(new k(0,-.1,0)),wl=wn.clone().sub(_a),El=wl.length();if(Yn.set(_a,wl.normalize()),Yn.far=El,!Yn.intersectObjects(ie.obstacleMeshes,!1).some(qp=>qp.distance<El-.25)){ie.spawnTracer(_a,wn,"#ff956c");let qp=Math.max(1,Math.round(ci.damage*Kn.damageMult));E.health=Math.max(0,E.health-qp),R(),Be.playHurt(),It()}E.health<=0&&(ee="gameover",u("gameover"),ve(E),q=!1,G=!1,document.pointerLockElement&&document.exitPointerLock(),It())}})}if(o.current.showMinimap&&e.current){let Kn=B.filter(Dt=>!Dt.dead&&Dt.group.visible).map(Dt=>({x:Dt.group.position.x,z:Dt.group.position.z,kind:Dt.kind})),Xe=Vr.filter(Dt=>Dt.health>0||Dt.downed).map(Dt=>({x:Dt.x,z:Dt.z,downed:Dt.downed}));$C(e.current,le.position.x,le.position.z,ce,Kn,Xe,xt?rr:Ba)}we-de>.2&&(de=we,It())}else ee==="ready"&&(le.rotation.y=Math.sin(performance.now()*15e-5)*.06);oe.render(st,le)}return Ct(),()=>{At=!0,cancelAnimationFrame(Le),n.current=null,i.current=null,document.removeEventListener("pointerlockchange",Ee),document.removeEventListener("mousemove",ye),document.removeEventListener("mousedown",Te),document.removeEventListener("mouseup",Ne),window.removeEventListener("wheel",je),oe.domElement.removeEventListener("contextmenu",pt),window.removeEventListener("keydown",Re),window.removeEventListener("keyup",mt),window.removeEventListener("blur",aa),window.removeEventListener("resize",Nt),document.removeEventListener("fullscreenchange",Rt),document.pointerLockElement===oe.domElement&&document.exitPointerLock(),O.current?.socket.close(),O.current=null,ie.dispose(),Be.dispose(),Wt.current&&clearTimeout(Wt.current),Ht.current&&clearTimeout(Ht.current),na.current&&clearTimeout(na.current)}},[it,R,ve,bt]),(0,at.useEffect)(()=>{"serviceWorker"in navigator&&navigator.serviceWorker.register(new URL("./sw.js",document.baseURI).href)},[]),(0,Y.jsxs)("main",{className:"app-shell",children:[(0,Y.jsx)("div",{className:"game-canvas",ref:t}),(0,Y.jsx)("div",{className:"vignette"}),(0,Y.jsx)("div",{className:`damage ${ke?"show":""}`}),(0,Y.jsxs)("header",{className:"topbar",children:[(0,Y.jsxs)("div",{className:"brand",children:[(0,Y.jsx)("div",{className:"brand-mark",children:(0,Y.jsx)(Ml,{size:21})}),(0,Y.jsxs)("div",{children:[(0,Y.jsxs)("div",{className:"brand-name",children:["AIM",(0,Y.jsx)("span",{children:"FORGE"}),(0,Y.jsx)("i",{children:"\xAE"})]}),(0,Y.jsx)("div",{className:"brand-sub",children:"TACTICAL TRAINING SYSTEM \xB7 V2.0"})]})]}),(0,Y.jsxs)("div",{className:"top-center",children:[(0,Y.jsx)("span",{className:"status-dot"})," H\u1EC6 TH\u1ED0NG S\u1EB4N S\xC0NG ",(0,Y.jsx)("span",{className:"top-divider"})," ",b?`CO-OP / ${w?.room}`:h==="waves"?" NGO\u1EA0I TUY\u1EBEN \xB7 THEO \u0110\u1EE2T":" NGO\u1EA0I TUY\u1EBEN \xB7 T\u1EF0 DO"]}),(0,Y.jsxs)("div",{className:"top-actions",children:[(0,Y.jsx)("button",{title:s.muted?"B\u1EADt \xE2m thanh":"T\u1EAFt \xE2m thanh",onClick:()=>$({...s,muted:!s.muted}),children:s.muted?(0,Y.jsx)(Yc,{size:17}):(0,Y.jsx)(Xc,{size:17})}),(0,Y.jsx)("button",{title:"C\xE0i \u0111\u1EB7t h\u1EC7 th\u1ED1ng",onClick:()=>T(!0),children:(0,Y.jsx)(li,{size:17})}),(0,Y.jsx)("button",{title:Fe?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh",onClick:()=>n.current?.fullscreen(),children:(0,Y.jsx)(Bc,{size:17})}),(0,Y.jsxs)("div",{className:"profile",onClick:()=>T(!0),title:"\u0110\u1ED5i t\xEAn \u0111\u1EB7c v\u1EE5",children:[(0,Y.jsx)("span",{children:"01"}),(0,Y.jsxs)("div",{children:[(0,Y.jsx)("b",{children:s.agentName}),(0,Y.jsx)("small",{children:"\u0110\u1EB6C V\u1EE4"})]})]})]})]}),(0,Y.jsxs)("div",{className:"side-label left-label",children:[(0,Y.jsx)("span",{children:"AF / TRAINING GROUNDS"}),(0,Y.jsx)("i",{})," ",(0,Y.jsx)("span",{children:"SECTOR 07"})]}),(0,Y.jsxs)("div",{className:"side-label right-label",children:[(0,Y.jsx)("span",{children:"SIMULATION ENVIRONMENT"}),(0,Y.jsx)("i",{})," ",(0,Y.jsx)("span",{children:"V.02"})]}),l==="playing"&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(iy,{stats:X,settings:s,onlineConnected:b,roomName:w?.room,hitState:Qe,banner:Ye,nearbyDownedName:re,tabOpen:K,roster:W,radarCanvasRef:e,onSelectWeapon:be=>n.current?.selectWeapon(be)}),s.touchControls&&(0,Y.jsx)(fy,{bridgeRef:a,ads:X.ads,crouching:X.crouching,canRevive:!!re&&!X.downed,onLook:(be,ie)=>n.current?.look(be,ie),onFireChange:be=>n.current?.setFire(be),onToggleAds:()=>n.current?.toggleAds(),onReload:()=>n.current?.reload(),onJump:()=>n.current?.jump(),onToggleCrouch:()=>n.current?.toggleCrouch(),onHeal:()=>n.current?.heal(),onRevive:()=>n.current?.revive(),onPause:()=>n.current?.pause()})]}),l!=="playing"&&(0,Y.jsxs)("div",{className:"overlay",children:[(0,Y.jsxs)("div",{className:"intro",children:[(0,Y.jsxs)("div",{className:"eyebrow",children:[(0,Y.jsx)("span",{className:"eyebrow-line"})," PH\xD2NG HU\u1EA4N LUY\u1EC6N CHI\u1EBEN THU\u1EACT"," ",(0,Y.jsx)("span",{className:"eyebrow-number",children:" / 02"})]}),(0,Y.jsx)("h1",{children:l==="gameover"?(0,Y.jsxs)(Y.Fragment,{children:["NHI\u1EC6M V\u1EE4",(0,Y.jsx)("br",{}),(0,Y.jsx)("em",{children:"K\u1EBET TH\xDAC."})]}):l==="paused"?(0,Y.jsxs)(Y.Fragment,{children:["T\u1EA0M",(0,Y.jsx)("br",{}),(0,Y.jsx)("em",{children:"D\u1EEANG."})]}):(0,Y.jsxs)(Y.Fragment,{children:["S\u1EB4N S\xC0NG",(0,Y.jsx)("br",{}),(0,Y.jsx)("em",{children:"CHI\u1EBEN \u0110\u1EA4U."})]})}),(0,Y.jsx)("p",{children:l==="gameover"?`B\u1EA1n \u0111\xE3 h\u1EA1 ${X.kills} m\u1EE5c ti\xEAu (${X.headshots} Headshot, \u0110\u1EE3t ${X.wave}) trong ${ny(X.time)}.`:l==="paused"?b?"Tr\u1EADn online v\u1EABn ti\u1EBFp di\u1EC5n khi b\u1EA1n t\u1EA1m d\u1EEBng. Quay l\u1EA1i ngay \u0111\u1EC3 y\u1EC3m tr\u1EE3 \u0111\u1ED3ng \u0111\u1ED9i.":"M\xF4 ph\u1ECFng \u0111ang t\u1EA1m d\u1EEBng. B\u1EA1n c\xF3 th\u1EC3 tinh ch\u1EC9nh \u0111\u1ED9 nh\u1EA1y chu\u1ED9t v\xE0 g\xF3c nh\xECn trong C\xE0i \u0111\u1EB7t.":"L\xE0m ch\u1EE7 3 lo\u1EA1i v\u0169 kh\xED, ng\u1EAFm chu\u1EA9n Headshot, t\u1EADn d\u1EE5ng v\u1EADt c\u1EA3n v\xE0 chinh ph\u1EE5c c\xE1c \u0111\u1EE3t t\u1EA5n c\xF4ng AI ho\u1EB7c ph\u1ED1i h\u1EE3p Co-op c\xF9ng \u0111\u1ED3ng \u0111\u1ED9i."}),(0,Y.jsxs)("div",{className:"mode-card",children:[(0,Y.jsx)("div",{className:"mode-icon",children:(0,Y.jsx)(Ml,{size:22})}),(0,Y.jsxs)("div",{className:"mode-copy",children:[(0,Y.jsx)("small",{children:"CH\u1EBE \u0110\u1ED8 \u0110\xC3 CH\u1ECCN"}),(0,Y.jsx)("b",{children:b?`CO-OP / ${w?.room}`:h==="waves"?"CHI\u1EBEN D\u1ECACH THEO \u0110\u1EE2T (WAVE)":"HU\u1EA4N LUY\u1EC6N T\u1EF0 DO"}),(0,Y.jsx)("span",{children:b?`Ph\u1ED1i h\u1EE3p t\u1ED1i \u0111a 8 ng\u01B0\u1EDDi \xB7 ${w?.mode==="waves"?"Theo \u0111\u1EE3t Wave":"T\u1EF1 do"}`:h==="waves"?"\u0110\u1ED9 kh\xF3 t\u0103ng d\u1EA7n m\u1ED7i \u0111\u1EE3t \xB7 Rusher & Titan Boss":"M\u1EE5c ti\xEAu xu\u1EA5t hi\u1EC7n li\xEAn t\u1EE5c \xB7 Luy\u1EC7n ph\u1EA3n x\u1EA1 & v\u0169 kh\xED"})]}),(0,Y.jsx)("span",{className:"mode-check",children:"\u2713"})]}),!b&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)("div",{className:"difficulty-selector",children:[(0,Y.jsx)("span",{children:"CH\u1EBE \u0110\u1ED8"}),[["waves","\u0110\u1EE2T WAVE"],["endless","T\u1EF0 DO"]].map(([be,ie])=>(0,Y.jsx)("button",{disabled:l==="paused",className:h===be?"selected":"",onClick:()=>{v.current=be,y(be)},children:ie},be))]}),(0,Y.jsxs)("div",{className:"difficulty-selector",children:[(0,Y.jsx)("span",{children:"\u0110\u1ED8 KH\xD3"}),[["easy","D\u1EC4"],["normal","TH\u01AF\u1EDCNG"],["hard","KH\xD3"]].map(([be,ie])=>(0,Y.jsx)("button",{disabled:l==="paused",className:f===be?"selected":"",onClick:()=>{d.current=be,p(be)},children:ie},be))]})]}),(0,Y.jsxs)("div",{className:"actions",children:[(0,Y.jsxs)("button",{className:"start-button",onClick:()=>n.current?.start(),disabled:Tt,children:[(0,Y.jsx)("span",{children:l==="paused"?"TI\u1EBEP T\u1EE4C":l==="gameover"?"CH\u01A0I L\u1EA0I":"B\u1EAET \u0110\u1EA6U HU\u1EA4N LUY\u1EC6N"}),(0,Y.jsx)("span",{className:"arrow",children:"\u2197"})]}),(0,Y.jsx)("button",{className:"fullscreen-button",onClick:()=>T(!0),title:"C\xE0i \u0111\u1EB7t chu\u1ED9t, FOV & t\xE2m ng\u1EAFm",children:(0,Y.jsx)(li,{size:18})}),(0,Y.jsx)("button",{className:"fullscreen-button",onClick:()=>n.current?.fullscreen(),title:"B\u1EADt / t\u1EAFt to\xE0n m\xE0n h\xECnh",children:(0,Y.jsx)(Gc,{size:18})})]}),(0,Y.jsxs)("div",{className:"intro-bottom",children:[(0,Y.jsxs)("div",{className:"offline-note",children:[(0,Y.jsx)("span",{})," 3 V\u0168 KH\xCD \xB7 HEADSHOT \xB7 OFFLINE & CO-OP"]}),l!=="paused"&&(0,Y.jsxs)("button",{className:"score-open",onClick:()=>S(!0),children:[(0,Y.jsx)(cs,{size:14})," PH\xD2NG ONLINE \u2197"]}),(0,Y.jsxs)("button",{className:"score-open",onClick:()=>c(!0),children:[(0,Y.jsx)(Hr,{size:14})," TH\xC0NH T\xCDCH \u2197"]})]}),xe&&(0,Y.jsx)("div",{className:"notice",children:xe}),Tt&&(0,Y.jsx)("div",{className:"notice",children:"Kh\xF4ng th\u1EC3 kh\u1EDFi t\u1EA1o WebGL. H\xE3y b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng ho\u1EB7c th\u1EED tr\xECnh duy\u1EC7t kh\xE1c."})]}),(0,Y.jsxs)("div",{className:"environment-tag",children:[(0,Y.jsx)("span",{className:"tag-cross",children:"\u2733"}),(0,Y.jsxs)("div",{children:[(0,Y.jsx)("small",{children:"\u0110\u1ECAA \u0110I\u1EC2M HU\u1EA4N LUY\u1EC6N"}),(0,Y.jsx)("b",{children:"THE PROVING GROUND"}),(0,Y.jsx)("span",{children:"SECTOR 07 \u2014 M\xD4 PH\u1ECENG CHI\u1EBEN THU\u1EACT"})]})]}),(0,Y.jsxs)("div",{className:"coordinates",children:[`35\xB0 41' 22.8" N`,(0,Y.jsx)("br",{}),`139\xB0 41' 30.1" E`]})]}),g&&(0,Y.jsx)(uy,{connected:b,config:w,defaultName:s.agentName,defaultDifficulty:f,defaultMode:h,onConnect:Me,onDisconnect:He,onNameChange:be=>$({...s,agentName:be}),onClose:()=>S(!1)}),m&&(0,Y.jsx)(ly,{latest:l==="gameover"?V:null,defaultName:s.agentName,onlineConfig:w,onNameChange:be=>$({...s,agentName:be}),onClose:()=>c(!1)}),_&&(0,Y.jsx)(dy,{settings:s,onChange:$,onClose:()=>T(!1)}),(0,Y.jsxs)("footer",{className:"bottom-bar",children:[(0,Y.jsxs)("div",{className:"controls",children:[(0,Y.jsxs)("div",{children:[(0,Y.jsx)(Hc,{size:17}),(0,Y.jsxs)("span",{children:[(0,Y.jsx)("b",{children:"WASD / SPACE / C"}),(0,Y.jsx)("small",{children:"DI CHUY\u1EC2N \xB7 NH\u1EA2Y \xB7 NG\u1ED2I"})]})]}),(0,Y.jsxs)("div",{children:[(0,Y.jsx)(Vc,{size:16}),(0,Y.jsxs)("span",{children:[(0,Y.jsx)("b",{children:"CHU\u1ED8T TR\xC1I / PH\u1EA2I"}),(0,Y.jsx)("small",{children:"B\u1EAEN & NG\u1EAEM ADS"})]})]}),(0,Y.jsxs)("div",{children:[(0,Y.jsx)("span",{className:"key-icon",children:"1-3"}),(0,Y.jsxs)("span",{children:[(0,Y.jsx)("b",{children:"PH\xCDM 1 \xB7 2 \xB7 3"}),(0,Y.jsx)("small",{children:"\u0110\u1ED4I V\u0168 KH\xCD"})]})]}),(0,Y.jsxs)("div",{children:[(0,Y.jsx)("span",{className:"key-icon",children:"R/Q"}),(0,Y.jsxs)("span",{children:[(0,Y.jsx)("b",{children:"N\u1EA0P \u0110\u1EA0N / M\xC1U"}),(0,Y.jsx)("small",{children:"[E] C\u1EE8U \u0110\u1ED2NG \u0110\u1ED8I"})]})]})]}),(0,Y.jsxs)("div",{className:"bottom-right",children:[(0,Y.jsx)(zc,{size:16}),(0,Y.jsx)("span",{children:"\u0110EO TAI NGHE \u0110\u1EC2 C\u1EA2M NH\u1EACN \xC2M THANH 3D"}),(0,Y.jsx)("i",{})," ",(0,Y.jsxs)("b",{children:[(0,Y.jsx)(Kc,{size:13})," AIMFORGE ENGINE 2.0"]})]})]}),!s.touchControls&&!C&&(0,Y.jsxs)("div",{className:"mobile-warning",children:[(0,Y.jsx)(Pc,{size:22}),(0,Y.jsx)("b",{children:"THI\u1EBET B\u1ECA M\xC0N H\xCCNH C\u1EA2M \u1EE8NG"}),(0,Y.jsx)("span",{children:"AimForge t\u1ED1i \u01B0u nh\u1EA5t v\u1EDBi chu\u1ED9t & b\xE0n ph\xEDm, ho\u1EB7c b\u1EA1n c\xF3 th\u1EC3 b\u1EADt b\u1ED9 \u0111i\u1EC1u khi\u1EC3n c\u1EA3m \u1EE9ng \u1EA3o ngay b\xEAn d\u01B0\u1EDBi."}),(0,Y.jsxs)("div",{className:"mobile-warning-actions",children:[(0,Y.jsx)("button",{type:"button",className:"online-action",onClick:()=>{$({...s,touchControls:!0}),x(!0)},children:"B\u1EACT \u0110I\u1EC0U KHI\u1EC2N C\u1EA2M \u1EE8NG & CH\u01A0I NGAY"}),(0,Y.jsx)("button",{type:"button",className:"online-action secondary",onClick:()=>x(!0),children:"T\xD4I \u0110ANG D\xD9NG B\xC0N PH\xCDM & CHU\u1ED8T R\u1EDCI"})]})]})]})}var n1=ia(tn(),1),t1=document.getElementById("root");t1&&(0,a1.createRoot)(t1).render((0,n1.jsx)(py,{}));})();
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
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/cloud.mjs:
lucide-react/dist/esm/icons/copy.mjs:
lucide-react/dist/esm/icons/crosshair.mjs:
lucide-react/dist/esm/icons/expand.mjs:
lucide-react/dist/esm/icons/gauge.mjs:
lucide-react/dist/esm/icons/hard-drive.mjs:
lucide-react/dist/esm/icons/headphones.mjs:
lucide-react/dist/esm/icons/keyboard.mjs:
lucide-react/dist/esm/icons/maximize.mjs:
lucide-react/dist/esm/icons/mouse-pointer-2.mjs:
lucide-react/dist/esm/icons/shield.mjs:
lucide-react/dist/esm/icons/sliders-vertical.mjs:
lucide-react/dist/esm/icons/target.mjs:
lucide-react/dist/esm/icons/trophy.mjs:
lucide-react/dist/esm/icons/users.mjs:
lucide-react/dist/esm/icons/volume-2.mjs:
lucide-react/dist/esm/icons/volume-x.mjs:
lucide-react/dist/esm/icons/wifi.mjs:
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
