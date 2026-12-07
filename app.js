!function(e,t){"object"==typeof exports&&"object"==typeof module?module.exports=t():"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?exports.supabase=t():e.supabase=t()}(self,(()=>(()=>{"use strict";var e,t,s,r,i={235:(e,t,s)=>{s.r(t),s.d(t,{AuthAdminApi:()=>ie,AuthApiError:()=>T,AuthClient:()=>ne,AuthError:()=>w,AuthImplicitGrantRedirectError:()=>x,AuthInvalidCredentialsError:()=>$,AuthInvalidTokenResponseError:()=>A,AuthPKCEGrantCodeExchangeError:()=>C,AuthRetryableFetchError:()=>R,AuthSessionMissingError:()=>j,AuthUnknownError:()=>E,AuthWeakPasswordError:()=>L,CustomAuthError:()=>O,GoTrueAdminApi:()=>K,GoTrueClient:()=>re,NavigatorLockAcquireTimeoutError:()=>X,isAuthApiError:()=>S,isAuthError:()=>k,isAuthRetryableFetchError:()=>I,isAuthSessionMissingError:()=>P,isAuthWeakPasswordError:()=>U,lockInternals:()=>Y,navigatorLock:()=>Z});const r="2.65.0",i={"X-Client-Info":`gotrue-js/${r}`},n="X-Supabase-Api-Version",o={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},a=()=>"undefined"!=typeof document,c={tested:!1,writable:!1},l=()=>{if(!a())return!1;try{if("object"!=typeof globalThis.localStorage)return!1}catch(e){return!1}if(c.tested)return c.writable;const e=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.localStorage.removeItem(e),c.tested=!0,c.writable=!0}catch(e){c.tested=!0,c.writable=!1}return c.writable};function h(e){const t={},s=new URL(e);if(s.hash&&"#"===s.hash[0])try{new URLSearchParams(s.hash.substring(1)).forEach(((e,s)=>{t[s]=e}))}catch(e){}return s.searchParams.forEach(((e,s)=>{t[s]=e})),t}const u=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},d=e=>"object"==typeof e&&null!==e&&"status"in e&&"ok"in e&&"json"in e&&"function"==typeof e.json,f=async(e,t,s)=>{await e.setItem(t,JSON.stringify(s))},p=async(e,t)=>{const s=await e.getItem(t);if(!s)return null;try{return JSON.parse(s)}catch(e){return s}},g=async(e,t)=>{await e.removeItem(t)};class y{constructor(){this.promise=new y.promiseConstructor(((e,t)=>{this.resolve=e,this.reject=t}))}}function v(e){const t=e.split(".");if(3!==t.length)throw new Error("JWT is not valid: not a JWT structure");if(!/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i.test(t[1]))throw new Error("JWT is not valid: payload is not in base64url format");const s=t[1];return JSON.parse(function(e){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";let s,r,i,n,o,a,c,l="",h=0;for(e=e.replace("-","+").replace("_","/");h<e.length;)n=t.indexOf(e.charAt(h++)),o=t.indexOf(e.charAt(h++)),a=t.indexOf(e.charAt(h++)),c=t.indexOf(e.charAt(h++)),s=n<<2|o>>4,r=(15&o)<<4|a>>2,i=(3&a)<<6|c,l+=String.fromCharCode(s),64!=a&&0!=r&&(l+=String.fromCharCode(r)),64!=c&&0!=i&&(l+=String.fromCharCode(i));return l}(s))}function m(e){return("0"+e.toString(16)).substr(-2)}async function _(e,t,s=!1){const r=function(){const e=new Uint32Array(56);if("undefined"==typeof crypto){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",t=e.length;let s="";for(let r=0;r<56;r++)s+=e.charAt(Math.floor(Math.random()*t));return s}return crypto.getRandomValues(e),Array.from(e,m).join("")}();let i=r;s&&(i+="/PASSWORD_RECOVERY"),await f(e,`${t}-code-verifier`,i);const n=await async function(e){if("undefined"==typeof crypto||void 0===crypto.subtle||"undefined"==typeof TextEncoder)return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),e;const t=await async function(e){const t=(new TextEncoder).encode(e),s=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(s);return Array.from(r).map((e=>String.fromCharCode(e))).join("")}(e);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}(r);return[n,r===n?"plain":"s256"]}y.promiseConstructor=Promise;const b=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;class w extends Error{constructor(e,t,s){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=s}}function k(e){return"object"==typeof e&&null!==e&&"__isAuthError"in e}class T extends w{constructor(e,t,s){super(e,t,s),this.name="AuthApiError",this.status=t,this.code=s}}function S(e){return k(e)&&"AuthApiError"===e.name}class E extends w{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class O extends w{constructor(e,t,s,r){super(e,s,r),this.name=t,this.status=s}}class j extends O{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function P(e){return k(e)&&"AuthSessionMissingError"===e.name}class A extends O{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class $ extends O{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class x extends O{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class C extends O{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class R extends O{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function I(e){return k(e)&&"AuthRetryableFetchError"===e.name}class L extends O{constructor(e,t,s){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=s}}function U(e){return k(e)&&"AuthWeakPasswordError"===e.name}const D=e=>e.msg||e.message||e.error_description||e.error||JSON.stringify(e),N=[502,503,504];async function F(e){var t;if(!d(e))throw new R(D(e),0);if(N.includes(e.status))throw new R(D(e),e.status);let s,r;try{s=await e.json()}catch(e){throw new E(D(e),e)}const i=function(e){const t=e.headers.get(n);if(!t)return null;if(!t.match(b))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch(e){return null}}(e);if(i&&i.getTime()>=o["2024-01-01"].timestamp&&"object"==typeof s&&s&&"string"==typeof s.code?r=s.code:"object"==typeof s&&s&&"string"==typeof s.error_code&&(r=s.error_code),r){if("weak_password"===r)throw new L(D(s),e.status,(null===(t=s.weak_password)||void 0===t?void 0:t.reasons)||[]);if("session_not_found"===r)throw new j}else if("object"==typeof s&&s&&"object"==typeof s.weak_password&&s.weak_password&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.reasons.reduce(((e,t)=>e&&"string"==typeof t),!0))throw new L(D(s),e.status,s.weak_password.reasons);throw new T(D(s),e.status||500,r)}async function M(e,t,s,r){var i;const a=Object.assign({},null==r?void 0:r.headers);a[n]||(a[n]=o["2024-01-01"].name),(null==r?void 0:r.jwt)&&(a.Authorization=`Bearer ${r.jwt}`);const c=null!==(i=null==r?void 0:r.query)&&void 0!==i?i:{};(null==r?void 0:r.redirectTo)&&(c.redirect_to=r.redirectTo);const l=Object.keys(c).length?"?"+new URLSearchParams(c).toString():"",h=await async function(e,t,s,r,i,n){const o=((e,t,s,r)=>{const i={method:e,headers:(null==t?void 0:t.headers)||{}};return"GET"===e?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},null==t?void 0:t.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),s))})(t,r,{},n);let a;try{a=await e(s,Object.assign({},o))}catch(e){throw console.error(e),new R(D(e),0)}if(a.ok||await F(a),null==r?void 0:r.noResolveJson)return a;try{return await a.json()}catch(e){await F(e)}}(e,t,s+l,{headers:a,noResolveJson:null==r?void 0:r.noResolveJson},0,null==r?void 0:r.body);return(null==r?void 0:r.xform)?null==r?void 0:r.xform(h):{data:Object.assign({},h),error:null}}function B(e){var t;let s=null;var r;return function(e){return e.access_token&&e.refresh_token&&e.expires_in}(e)&&(s=Object.assign({},e),e.expires_at||(s.expires_at=(r=e.expires_in,Math.round(Date.now()/1e3)+r))),{data:{session:s,user:null!==(t=e.user)&&void 0!==t?t:e},error:null}}function q(e){const t=B(e);return!t.error&&e.weak_password&&"object"==typeof e.weak_password&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.message&&"string"==typeof e.weak_password.message&&e.weak_password.reasons.reduce(((e,t)=>e&&"string"==typeof t),!0)&&(t.data.weak_password=e.weak_password),t}function z(e){var t;return{data:{user:null!==(t=e.user)&&void 0!==t?t:e},error:null}}function H(e){return{data:e,error:null}}function J(e){const{action_link:t,email_otp:s,hashed_token:r,redirect_to:i,verification_type:n}=e,o=function(e,t){var s={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(s[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(s[r[i]]=e[r[i]])}return s}(e,["action_link","email_otp","hashed_token","redirect_to","verification_type"]);return{data:{properties:{action_link:t,email_otp:s,hashed_token:r,redirect_to:i,verification_type:n},user:Object.assign({},o)},error:null}}function G(e){return e}class K{constructor({url:e="",headers:t={},fetch:s}){this.url=e,this.headers=t,this.fetch=u(s),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await M(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}async inviteUserByEmail(e,t={}){try{return await M(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async generateLink(e){try{const{options:t}=e,s=function(e,t){var s={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(s[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(s[r[i]]=e[r[i]])}return s}(e,["options"]),r=Object.assign(Object.assign({},s),t);return"newEmail"in s&&(r.new_email=null==s?void 0:s.newEmail,delete r.newEmail),await M(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:J,redirectTo:null==t?void 0:t.redirectTo})}catch(e){if(k(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(e){try{return await M(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async listUsers(e){var t,s,r,i,n,o,a;try{const c={nextPage:null,lastPage:0,total:0},l=await M(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:null!==(s=null===(t=null==e?void 0:e.page)||void 0===t?void 0:t.toString())&&void 0!==s?s:"",per_page:null!==(i=null===(r=null==e?void 0:e.perPage)||void 0===r?void 0:r.toString())&&void 0!==i?i:""},xform:G});if(l.error)throw l.error;const h=await l.json(),u=null!==(n=l.headers.get("x-total-count"))&&void 0!==n?n:0,d=null!==(a=null===(o=l.headers.get("link"))||void 0===o?void 0:o.split(","))&&void 0!==a?a:[];return d.length>0&&(d.forEach((e=>{const t=parseInt(e.split(";")[0].split("=")[1].substring(0,1)),s=JSON.parse(e.split(";")[1].split("=")[1]);c[`${s}Page`]=t})),c.total=parseInt(u)),{data:Object.assign(Object.assign({},h),c),error:null}}catch(e){if(k(e))return{data:{users:[]},error:e};throw e}}async getUserById(e){try{return await M(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t){try{return await M(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async deleteUser(e,t=!1){try{return await M(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async _listFactors(e){try{const{data:t,error:s}=await M(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:e=>({data:{factors:e},error:null})});return{data:t,error:s}}catch(e){if(k(e))return{data:null,error:e};throw e}}async _deleteFactor(e){try{return{data:await M(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}}const W={getItem:e=>l()?globalThis.localStorage.getItem(e):null,setItem:(e,t)=>{l()&&globalThis.localStorage.setItem(e,t)},removeItem:e=>{l()&&globalThis.localStorage.removeItem(e)}};function V(e={}){return{getItem:t=>e[t]||null,setItem:(t,s)=>{e[t]=s},removeItem:t=>{delete e[t]}}}const Y={debug:!!(globalThis&&l()&&globalThis.localStorage&&"true"===globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug"))};class Q extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class X extends Q{}async function Z(e,t,s){Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",e,t);const r=new globalThis.AbortController;return t>0&&setTimeout((()=>{r.abort(),Y.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",e)}),t),await globalThis.navigator.locks.request(e,0===t?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:r.signal},(async r=>{if(!r){if(0===t)throw Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",e),new X(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);if(Y.debug)try{const e=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(e,null,"  "))}catch(e){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",e)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await s()}Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",e,r.name);try{return await s()}finally{Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",e,r.name)}}))}!function(){if("object"!=typeof globalThis)try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch(e){"undefined"!=typeof self&&(self.globalThis=self)}}();const ee={url:"http://localhost:9999",storageKey:"supabase.auth.token",autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:i,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},te=3e4;async function se(e,t,s){return await s()}class re{constructor(e){var t,s;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=re.nextInstanceID,re.nextInstanceID+=1,this.instanceID>0&&a()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const r=Object.assign(Object.assign({},ee),e);if(this.logDebugMessages=!!r.debug,"function"==typeof r.debug&&(this.logger=r.debug),this.persistSession=r.persistSession,this.storageKey=r.storageKey,this.autoRefreshToken=r.autoRefreshToken,this.admin=new K({url:r.url,headers:r.headers,fetch:r.fetch}),this.url=r.url,this.headers=r.headers,this.fetch=u(r.fetch),this.lock=r.lock||se,this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,r.lock?this.lock=r.lock:a()&&(null===(t=null===globalThis||void 0===globalThis?void 0:globalThis.navigator)||void 0===t?void 0:t.locks)?this.lock=Z:this.lock=se,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?r.storage?this.storage=r.storage:l()?this.storage=W:(this.memoryStorage={},this.storage=V(this.memoryStorage)):(this.memoryStorage={},this.storage=V(this.memoryStorage)),a()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(e){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",e)}null===(s=this.broadcastChannel)||void 0===s||s.addEventListener("message",(async e=>{this._debug("received broadcast notification from other tab or client",e),await this._notifyAllSubscribers(e.data.event,e.data.session,!1)}))}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${r}) ${(new Date).toISOString()}`,...e),this}async initialize(){return this.initializePromise||(this.initializePromise=(async()=>await this._acquireLock(-1,(async()=>await this._initialize())))()),await this.initializePromise}async _initialize(){try{const e=!!a()&&await this._isPKCEFlow();if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.detectSessionInUrl&&this._isImplicitGrantFlow()){const{data:t,error:s}=await this._getSessionFromURL(e);if(s)return this._debug("#_initialize()","error detecting session from URL",s),"Identity is already linked"===(null==s?void 0:s.message)||"Identity is already linked to another user"===(null==s?void 0:s.message)||await this._removeSession(),{error:s};const{session:r,redirectType:i}=t;return this._debug("#_initialize()","detected session in URL",r,"redirect type",i),await this._saveSession(r),setTimeout((async()=>{"recovery"===i?await this._notifyAllSubscribers("PASSWORD_RECOVERY",r):await this._notifyAllSubscribers("SIGNED_IN",r)}),0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return k(e)?{error:e}:{error:new E("Unexpected error during initialization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,s,r;try{const i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:null!==(s=null===(t=null==e?void 0:e.options)||void 0===t?void 0:t.data)&&void 0!==s?s:{},gotrue_meta_security:{captcha_token:null===(r=null==e?void 0:e.options)||void 0===r?void 0:r.captchaToken}},xform:B}),{data:n,error:o}=i;if(o||!n)return{data:{user:null,session:null},error:o};const a=n.session,c=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signUp(e){var t,s,r;try{let i;if("email"in e){const{email:s,password:r,options:n}=e;let o=null,a=null;"pkce"===this.flowType&&([o,a]=await _(this.storage,this.storageKey)),i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:null==n?void 0:n.emailRedirectTo,body:{email:s,password:r,data:null!==(t=null==n?void 0:n.data)&&void 0!==t?t:{},gotrue_meta_security:{captcha_token:null==n?void 0:n.captchaToken},code_challenge:o,code_challenge_method:a},xform:B})}else{if(!("phone"in e))throw new $("You must provide either an email or phone number and a password");{const{phone:t,password:n,options:o}=e;i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:t,password:n,data:null!==(s=null==o?void 0:o.data)&&void 0!==s?s:{},channel:null!==(r=null==o?void 0:o.channel)&&void 0!==r?r:"sms",gotrue_meta_security:{captcha_token:null==o?void 0:o.captchaToken}},xform:B})}}const{data:n,error:o}=i;if(o||!n)return{data:{user:null,session:null},error:o};const a=n.session,c=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithPassword(e){try{let t;if("email"in e){const{email:s,password:r,options:i}=e;t=await M(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:s,password:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},xform:q})}else{if(!("phone"in e))throw new $("You must provide either an email or phone number and a password");{const{phone:s,password:r,options:i}=e;t=await M(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:s,password:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},xform:q})}}const{data:s,error:r}=t;return r?{data:{user:null,session:null},error:r}:s&&s.session&&s.user?(s.session&&(await this._saveSession(s.session),await this._notifyAllSubscribers("SIGNED_IN",s.session)),{data:Object.assign({user:s.user,session:s.session},s.weak_password?{weakPassword:s.weak_password}:null),error:r}):{data:{user:null,session:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOAuth(e){var t,s,r,i;return await this._handleProviderSignIn(e.provider,{redirectTo:null===(t=e.options)||void 0===t?void 0:t.redirectTo,scopes:null===(s=e.options)||void 0===s?void 0:s.scopes,queryParams:null===(r=e.options)||void 0===r?void 0:r.queryParams,skipBrowserRedirect:null===(i=e.options)||void 0===i?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,(async()=>this._exchangeCodeForSession(e)))}async _exchangeCodeForSession(e){const t=await p(this.storage,`${this.storageKey}-code-verifier`),[s,r]=(null!=t?t:"").split("/");try{const{data:t,error:i}=await M(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:s},xform:B});if(await g(this.storage,`${this.storageKey}-code-verifier`),i)throw i;return t&&t.session&&t.user?(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),{data:Object.assign(Object.assign({},t),{redirectType:null!=r?r:null}),error:i}):{data:{user:null,session:null,redirectType:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null,redirectType:null},error:e};throw e}}async signInWithIdToken(e){try{const{options:t,provider:s,token:r,access_token:i,nonce:n}=e,o=await M(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:s,id_token:r,access_token:i,nonce:n,gotrue_meta_security:{captcha_token:null==t?void 0:t.captchaToken}},xform:B}),{data:a,error:c}=o;return c?{data:{user:null,session:null},error:c}:a&&a.session&&a.user?(a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),{data:a,error:c}):{data:{user:null,session:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOtp(e){var t,s,r,i,n;try{if("email"in e){const{email:r,options:i}=e;let n=null,o=null;"pkce"===this.flowType&&([n,o]=await _(this.storage,this.storageKey));const{error:a}=await M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:r,data:null!==(t=null==i?void 0:i.data)&&void 0!==t?t:{},create_user:null===(s=null==i?void 0:i.shouldCreateUser)||void 0===s||s,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken},code_challenge:n,code_challenge_method:o},redirectTo:null==i?void 0:i.emailRedirectTo});return{data:{user:null,session:null},error:a}}if("phone"in e){const{phone:t,options:s}=e,{data:o,error:a}=await M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:t,data:null!==(r=null==s?void 0:s.data)&&void 0!==r?r:{},create_user:null===(i=null==s?void 0:s.shouldCreateUser)||void 0===i||i,gotrue_meta_security:{captcha_token:null==s?void 0:s.captchaToken},channel:null!==(n=null==s?void 0:s.channel)&&void 0!==n?n:"sms"}});return{data:{user:null,session:null,messageId:null==o?void 0:o.message_id},error:a}}throw new $("You must provide either an email or phone number.")}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async verifyOtp(e){var t,s;try{let r,i;"options"in e&&(r=null===(t=e.options)||void 0===t?void 0:t.redirectTo,i=null===(s=e.options)||void 0===s?void 0:s.captchaToken);const{data:n,error:o}=await M(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:B});if(o)throw o;if(!n)throw new Error("An error occurred on token verification.");const a=n.session,c=n.user;return(null==a?void 0:a.access_token)&&(await this._saveSession(a),await this._notifyAllSubscribers("recovery"==e.type?"PASSWORD_RECOVERY":"SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithSSO(e){var t,s,r;try{let i=null,n=null;return"pkce"===this.flowType&&([i,n]=await _(this.storage,this.storageKey)),await M(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:null!==(s=null===(t=e.options)||void 0===t?void 0:t.redirectTo)&&void 0!==s?s:void 0}),(null===(r=null==e?void 0:e.options)||void 0===r?void 0:r.captchaToken)?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:i,code_challenge_method:n}),headers:this.headers,xform:H})}catch(e){if(k(e))return{data:null,error:e};throw e}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._reauthenticate()))}async _reauthenticate(){try{return await this._useSession((async e=>{const{data:{session:t},error:s}=e;if(s)throw s;if(!t)throw new j;const{error:r}=await M(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:r}}))}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:s,type:r,options:i}=e,{error:n}=await M(this.fetch,"POST",t,{headers:this.headers,body:{email:s,type:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},redirectTo:null==i?void 0:i.emailRedirectTo});return{data:{user:null,session:null},error:n}}if("phone"in e){const{phone:s,type:r,options:i}=e,{data:n,error:o}=await M(this.fetch,"POST",t,{headers:this.headers,body:{phone:s,type:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}}});return{data:{user:null,session:null,messageId:null==n?void 0:n.message_id},error:o}}throw new $("You must provide either an email or phone number and a type")}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,(async()=>this._useSession((async e=>e))))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const e=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await e,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch(e){}})()),s}return await this.lock(`lock:${this.storageKey}`,e,(async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const e=t();for(this.pendingInLock.push((async()=>{try{await e}catch(e){}})()),await e;this.pendingInLock.length;){const e=[...this.pendingInLock];await Promise.all(e),this.pendingInLock.splice(0,e.length)}return await e}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}}))}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",(new Error).stack);try{let e=null;const t=await p(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),null!==t&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const s=!!e.expires_at&&e.expires_at<=Date.now()/1e3;if(this._debug("#__loadSession()",`session has${s?"":" not"} expired`,"expires_at",e.expires_at),!s){if(this.storage.isServer){let t=this.suppressGetSessionWarning;e=new Proxy(e,{get:(e,s,r)=>(t||"user"!==s||(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),t=!0,this.suppressGetSessionWarning=!0),Reflect.get(e,s,r))})}return{data:{session:e},error:null}}const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{session:null},error:i}:{data:{session:r},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,(async()=>await this._getUser())))}async _getUser(e){try{return e?await M(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:z}):await this._useSession((async e=>{var t,s,r;const{data:i,error:n}=e;if(n)throw n;return(null===(t=i.session)||void 0===t?void 0:t.access_token)||this.hasCustomAuthorizationHeader?await M(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:null!==(r=null===(s=i.session)||void 0===s?void 0:s.access_token)&&void 0!==r?r:void 0,xform:z}):{data:{user:null},error:new j}}))}catch(e){if(k(e))return P(e)&&(await this._removeSession(),await g(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:e};throw e}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._updateUser(e,t)))}async _updateUser(e,t={}){try{return await this._useSession((async s=>{const{data:r,error:i}=s;if(i)throw i;if(!r.session)throw new j;const n=r.session;let o=null,a=null;"pkce"===this.flowType&&null!=e.email&&([o,a]=await _(this.storage,this.storageKey));const{data:c,error:l}=await M(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:null==t?void 0:t.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:a}),jwt:n.access_token,xform:z});if(l)throw l;return n.user=c.user,await this._saveSession(n),await this._notifyAllSubscribers("USER_UPDATED",n),{data:{user:n.user},error:null}}))}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}_decodeJWT(e){return v(e)}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._setSession(e)))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new j;const t=Date.now()/1e3;let s=t,r=!0,i=null;const n=v(e.access_token);if(n.exp&&(s=n.exp,r=s<=t),r){const{session:t,error:s}=await this._callRefreshToken(e.refresh_token);if(s)return{data:{user:null,session:null},error:s};if(!t)return{data:{user:null,session:null},error:null};i=t}else{const{data:r,error:n}=await this._getUser(e.access_token);if(n)throw n;i={access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,token_type:"bearer",expires_in:s-t,expires_at:s},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return{data:{user:i.user,session:i},error:null}}catch(e){if(k(e))return{data:{session:null,user:null},error:e};throw e}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._refreshSession(e)))}async _refreshSession(e){try{return await this._useSession((async t=>{var s;if(!e){const{data:r,error:i}=t;if(i)throw i;e=null!==(s=r.session)&&void 0!==s?s:void 0}if(!(null==e?void 0:e.refresh_token))throw new j;const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{user:null,session:null},error:i}:r?{data:{user:r.user,session:r},error:null}:{data:{user:null,session:null},error:null}}))}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async _getSessionFromURL(e){try{if(!a())throw new x("No browser detected.");if("implicit"===this.flowType&&!this._isImplicitGrantFlow())throw new x("Not a valid implicit grant flow url.");if("pkce"==this.flowType&&!e)throw new C("Not a valid PKCE flow url.");const t=h(window.location.href);if(e){if(!t.code)throw new C("No code detected.");const{data:e,error:s}=await this._exchangeCodeForSession(t.code);if(s)throw s;const r=new URL(window.location.href);return r.searchParams.delete("code"),window.history.replaceState(window.history.state,"",r.toString()),{data:{session:e.session,redirectType:null},error:null}}if(t.error||t.error_description||t.error_code)throw new x(t.error_description||"Error in URL with unspecified error_description",{error:t.error||"unspecified_error",code:t.error_code||"unspecified_code"});const{provider_token:s,provider_refresh_token:r,access_token:i,refresh_token:n,expires_in:o,expires_at:c,token_type:l}=t;if(!(i&&o&&n&&l))throw new x("No session defined in URL");const u=Math.round(Date.now()/1e3),d=parseInt(o);let f=u+d;c&&(f=parseInt(c));const p=f-u;1e3*p<=te&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${d}s`);const g=f-d;u-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,f,u):u-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,f,u);const{data:y,error:v}=await this._getUser(i);if(v)throw v;const m={provider_token:s,provider_refresh_token:r,access_token:i,expires_in:d,expires_at:f,refresh_token:n,token_type:l,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:t.type},error:null}}catch(e){if(k(e))return{data:{session:null,redirectType:null},error:e};throw e}}_isImplicitGrantFlow(){const e=h(window.location.href);return!(!a()||!e.access_token&&!e.error_description)}async _isPKCEFlow(){const e=h(window.location.href),t=await p(this.storage,`${this.storageKey}-code-verifier`);return!(!e.code||!t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._signOut(e)))}async _signOut({scope:e}={scope:"global"}){return await this._useSession((async t=>{var s;const{data:r,error:i}=t;if(i)return{error:i};const n=null===(s=r.session)||void 0===s?void 0:s.access_token;if(n){const{error:t}=await this.admin.signOut(n,e);if(t&&(!S(t)||404!==t.status&&401!==t.status&&403!==t.status))return{error:t}}return"others"!==e&&(await this._removeSession(),await g(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}}))}onAuthStateChange(e){const t="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){const t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)})),s={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,s),(async()=>{await this.initializePromise,await this._acquireLock(-1,(async()=>{this._emitInitialSession(t)}))})(),{data:{subscription:s}}}async _emitInitialSession(e){return await this._useSession((async t=>{var s,r;try{const{data:{session:r},error:i}=t;if(i)throw i;await(null===(s=this.stateChangeEmitters.get(e))||void 0===s?void 0:s.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(t){await(null===(r=this.stateChangeEmitters.get(e))||void 0===r?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",t),console.error(t)}}))}async resetPasswordForEmail(e,t={}){let s=null,r=null;"pkce"===this.flowType&&([s,r]=await _(this.storage,this.storageKey,!0));try{return await M(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:s,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(e){if(k(e))return{data:null,error:e};throw e}}async getUserIdentities(){var e;try{const{data:t,error:s}=await this.getUser();if(s)throw s;return{data:{identities:null!==(e=t.user.identities)&&void 0!==e?e:[]},error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}async linkIdentity(e){var t;try{const{data:s,error:r}=await this._useSession((async t=>{var s,r,i,n,o;const{data:a,error:c}=t;if(c)throw c;const l=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:null===(s=e.options)||void 0===s?void 0:s.redirectTo,scopes:null===(r=e.options)||void 0===r?void 0:r.scopes,queryParams:null===(i=e.options)||void 0===i?void 0:i.queryParams,skipBrowserRedirect:!0});return await M(this.fetch,"GET",l,{headers:this.headers,jwt:null!==(o=null===(n=a.session)||void 0===n?void 0:n.access_token)&&void 0!==o?o:void 0})}));if(r)throw r;return a()&&!(null===(t=e.options)||void 0===t?void 0:t.skipBrowserRedirect)&&window.location.assign(null==s?void 0:s.url),{data:{provider:e.provider,url:null==s?void 0:s.url},error:null}}catch(t){if(k(t))return{data:{provider:e.provider,url:null},error:t};throw t}}async unlinkIdentity(e){try{return await this._useSession((async t=>{var s,r;const{data:i,error:n}=t;if(n)throw n;return await M(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:null!==(r=null===(s=i.session)||void 0===s?void 0:s.access_token)&&void 0!==r?r:void 0})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await(s=async s=>(s>0&&await async function(e){return await new Promise((t=>{setTimeout((()=>t(null)),e)}))}(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await M(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:B})),r=(e,t)=>{const s=200*Math.pow(2,e);return t&&I(t)&&Date.now()+s-i<te},new Promise(((e,t)=>{(async()=>{for(let i=0;i<1/0;i++)try{const t=await s(i);if(!r(i,null))return void e(t)}catch(e){if(!r(i,e))return void t(e)}})()})))}catch(e){if(this._debug(t,"error",e),k(e))return{data:{session:null,user:null},error:e};throw e}finally{this._debug(t,"end")}var s,r}_isValidSession(e){return"object"==typeof e&&null!==e&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const s=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",s),a()&&!t.skipBrowserRedirect&&window.location.assign(s),{data:{provider:e,url:s},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const s=await p(this.storage,this.storageKey);if(this._debug(t,"session from storage",s),!this._isValidSession(s))return this._debug(t,"session is not valid"),void(null!==s&&await this._removeSession());const r=Math.round(Date.now()/1e3),i=(null!==(e=s.expires_at)&&void 0!==e?e:1/0)<r+10;if(this._debug(t,`session has${i?"":" not"} expired with margin of 10s`),i){if(this.autoRefreshToken&&s.refresh_token){const{error:e}=await this._callRefreshToken(s.refresh_token);e&&(console.error(e),I(e)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",e),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",s)}catch(e){return this._debug(t,"error",e),void console.error(e)}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,s;if(!e)throw new j;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const r=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(r,"begin");try{this.refreshingDeferred=new y;const{data:t,error:s}=await this._refreshAccessToken(e);if(s)throw s;if(!t.session)throw new j;await this._saveSession(t.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",t.session);const r={session:t.session,error:null};return this.refreshingDeferred.resolve(r),r}catch(e){if(this._debug(r,"error",e),k(e)){const s={session:null,error:e};return I(e)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),null===(t=this.refreshingDeferred)||void 0===t||t.resolve(s),s}throw null===(s=this.refreshingDeferred)||void 0===s||s.reject(e),e}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,s=!0){const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${s}`);try{this.broadcastChannel&&s&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],i=Array.from(this.stateChangeEmitters.values()).map((async s=>{try{await s.callback(e,t)}catch(e){r.push(e)}}));if(await Promise.all(i),r.length>0){for(let e=0;e<r.length;e+=1)console.error(r[e]);throw r[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await f(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await g(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&a()&&(null===window||void 0===window?void 0:window.removeEventListener)&&window.removeEventListener("visibilitychange",e)}catch(e){console.error("removing visibilitychange callback failed",e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval((()=>this._autoRefreshTokenTick()),te);this.autoRefreshTicker=e,e&&"object"==typeof e&&"function"==typeof e.unref?e.unref():"undefined"!=typeof Deno&&"function"==typeof Deno.unrefTimer&&Deno.unrefTimer(e),setTimeout((async()=>{await this.initializePromise,await this._autoRefreshTokenTick()}),0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,(async()=>{try{const e=Date.now();try{return await this._useSession((async t=>{const{data:{session:s}}=t;if(!s||!s.refresh_token||!s.expires_at)return void this._debug("#_autoRefreshTokenTick()","no session");const r=Math.floor((1e3*s.expires_at-e)/te);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts 30000ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(s.refresh_token)}))}catch(e){console.error("Auto refresh tick failed with error. This is likely a transient error.",e)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}))}catch(e){if(!(e.isAcquireTimeout||e instanceof Q))throw e;this._debug("auto refresh token tick lock not available")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!a()||!(null===window||void 0===window?void 0:window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),null===window||void 0===window||window.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),"visible"===document.visibilityState?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,(async()=>{"visible"===document.visibilityState?await this._recoverAndRefresh():this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting")})))):"hidden"===document.visibilityState&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,s){const r=[`provider=${encodeURIComponent(t)}`];if((null==s?void 0:s.redirectTo)&&r.push(`redirect_to=${encodeURIComponent(s.redirectTo)}`),(null==s?void 0:s.scopes)&&r.push(`scopes=${encodeURIComponent(s.scopes)}`),"pkce"===this.flowType){const[e,t]=await _(this.storage,this.storageKey),s=new URLSearchParams({code_challenge:`${encodeURIComponent(e)}`,code_challenge_method:`${encodeURIComponent(t)}`});r.push(s.toString())}if(null==s?void 0:s.queryParams){const e=new URLSearchParams(s.queryParams);r.push(e.toString())}return(null==s?void 0:s.skipBrowserRedirect)&&r.push(`skip_http_redirect=${s.skipBrowserRedirect}`),`${e}?${r.join("&")}`}async _unenroll(e){try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;return i?{data:null,error:i}:await M(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _enroll(e){try{return await this._useSession((async t=>{var s,r;const{data:i,error:n}=t;if(n)return{data:null,error:n};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},"phone"===e.factorType?{phone:e.phone}:{issuer:e.issuer}),{data:a,error:c}=await M(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:null===(s=null==i?void 0:i.session)||void 0===s?void 0:s.access_token});return c?{data:null,error:c}:("phone"===e.factorType&&delete a.totp,"totp"===e.factorType&&(null===(r=null==a?void 0:a.totp)||void 0===r?void 0:r.qr_code)&&(a.totp.qr_code=`data:image/svg+xml;utf-8,${a.totp.qr_code}`),{data:a,error:null})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _verify(e){return this._acquireLock(-1,(async()=>{try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;if(i)return{data:null,error:i};const{data:n,error:o}=await M(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+n.expires_in},n)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",n),{data:n,error:o})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _challenge(e){return this._acquireLock(-1,(async()=>{try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;return i?{data:null,error:i}:await M(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _challengeAndVerify(e){const{data:t,error:s}=await this._challenge({factorId:e.factorId});return s?{data:null,error:s}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const s=(null==e?void 0:e.factors)||[],r=s.filter((e=>"totp"===e.factor_type&&"verified"===e.status)),i=s.filter((e=>"phone"===e.factor_type&&"verified"===e.status));return{data:{all:s,totp:r,phone:i},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,(async()=>await this._useSession((async e=>{var t,s;const{data:{session:r},error:i}=e;if(i)return{data:null,error:i};if(!r)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const n=this._decodeJWT(r.access_token);let o=null;n.aal&&(o=n.aal);let a=o;return(null!==(s=null===(t=r.user.factors)||void 0===t?void 0:t.filter((e=>"verified"===e.status)))&&void 0!==s?s:[]).length>0&&(a="aal2"),{data:{currentLevel:o,nextLevel:a,currentAuthenticationMethods:n.amr||[]},error:null}}))))}}re.nextInstanceID=0;const ie=K,ne=re},227:(e,t,s)=>{s.r(t),s.d(t,{FunctionRegion:()=>a,FunctionsClient:()=>c,FunctionsError:()=>r,FunctionsFetchError:()=>i,FunctionsHttpError:()=>o,FunctionsRelayError:()=>n});class r extends Error{constructor(e,t="FunctionsError",s){super(e),this.name=t,this.context=s}}class i extends r{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class n extends r{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class o extends r{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var a;!function(e){e.Any="any",e.ApNortheast1="ap-northeast-1",e.ApNortheast2="ap-northeast-2",e.ApSouth1="ap-south-1",e.ApSoutheast1="ap-southeast-1",e.ApSoutheast2="ap-southeast-2",e.CaCentral1="ca-central-1",e.EuCentral1="eu-central-1",e.EuWest1="eu-west-1",e.EuWest2="eu-west-2",e.EuWest3="eu-west-3",e.SaEast1="sa-east-1",e.UsEast1="us-east-1",e.UsWest1="us-west-1",e.UsWest2="us-west-2"}(a||(a={}));class c{constructor(e,{headers:t={},customFetch:r,region:i=a.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=(e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)})(r)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var s,r,a,c,l;return r=this,a=void 0,l=function*(){try{const{headers:r,method:a,body:c}=t;let l,h={},{region:u}=t;u||(u=this.region),u&&"any"!==u&&(h["x-region"]=u),c&&(r&&!Object.prototype.hasOwnProperty.call(r,"Content-Type")||!r)&&("undefined"!=typeof Blob&&c instanceof Blob||c instanceof ArrayBuffer?(h["Content-Type"]="application/octet-stream",l=c):"string"==typeof c?(h["Content-Type"]="text/plain",l=c):"undefined"!=typeof FormData&&c instanceof FormData?l=c:(h["Content-Type"]="application/json",l=JSON.stringify(c)));const d=yield this.fetch(`${this.url}/${e}`,{method:a||"POST",headers:Object.assign(Object.assign(Object.assign({},h),this.headers),r),body:l}).catch((e=>{throw new i(e)})),f=d.headers.get("x-relay-error");if(f&&"true"===f)throw new n(d);if(!d.ok)throw new o(d);let p,g=(null!==(s=d.headers.get("Content-Type"))&&void 0!==s?s:"text/plain").split(";")[0].trim();return p="application/json"===g?yield d.json():"application/octet-stream"===g?yield d.blob():"text/event-stream"===g?d:"multipart/form-data"===g?yield d.formData():yield d.text(),{data:p,error:null}}catch(e){return{data:null,error:e}}},new((c=void 0)||(c=Promise))((function(e,t){function s(e){try{n(l.next(e))}catch(e){t(e)}}function i(e){try{n(l.throw(e))}catch(e){t(e)}}function n(t){var r;t.done?e(t.value):(r=t.value,r instanceof c?r:new c((function(e){e(r)}))).then(s,i)}n((l=l.apply(r,a||[])).next())}))}}},907:(e,t,s)=>{s.r(t),s.d(t,{Headers:()=>o,Request:()=>a,Response:()=>c,default:()=>n,fetch:()=>i});var r=function(){if("undefined"!=typeof self)return self;if("undefined"!=typeof window)return window;if(void 0!==s.g)return s.g;throw new Error("unable to locate global object")}();const i=r.fetch,n=r.fetch.bind(r),o=r.Headers,a=r.Request,c=r.Response},660:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(907)),n=r(s(818));t.default=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=e.headers,this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle,e.fetch?this.fetch=e.fetch:"undefined"==typeof fetch?this.fetch=i.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Object.assign({},this.headers),this.headers[e]=t,this}then(e,t){void 0===this.schema||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),"GET"!==this.method&&"HEAD"!==this.method&&(this.headers["Content-Type"]="application/json");let s=(0,this.fetch)(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then((async e=>{var t,s,r;let i=null,o=null,a=null,c=e.status,l=e.statusText;if(e.ok){if("HEAD"!==this.method){const t=await e.text();""===t||(o="text/csv"===this.headers.Accept||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?t:JSON.parse(t))}const r=null===(t=this.headers.Prefer)||void 0===t?void 0:t.match(/count=(exact|planned|estimated)/),n=null===(s=e.headers.get("content-range"))||void 0===s?void 0:s.split("/");r&&n&&n.length>1&&(a=parseInt(n[1])),this.isMaybeSingle&&"GET"===this.method&&Array.isArray(o)&&(o.length>1?(i={code:"PGRST116",details:`Results contain ${o.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},o=null,a=null,c=406,l="Not Acceptable"):o=1===o.length?o[0]:null)}else{const t=await e.text();try{i=JSON.parse(t),Array.isArray(i)&&404===e.status&&(o=[],i=null,c=200,l="OK")}catch(s){404===e.status&&""===t?(c=204,l="No Content"):i={message:t}}if(i&&this.isMaybeSingle&&(null===(r=null==i?void 0:i.details)||void 0===r?void 0:r.includes("0 rows"))&&(i=null,c=200,l="OK"),i&&this.shouldThrowOnError)throw new n.default(i)}return{error:i,data:o,count:a,status:c,statusText:l}}));return this.shouldThrowOnError||(s=s.catch((e=>{var t,s,r;return{error:{message:`${null!==(t=null==e?void 0:e.name)&&void 0!==t?t:"FetchError"}: ${null==e?void 0:e.message}`,details:`${null!==(s=null==e?void 0:e.stack)&&void 0!==s?s:""}`,hint:"",code:`${null!==(r=null==e?void 0:e.code)&&void 0!==r?r:""}`},data:null,count:null,status:0,statusText:""}}))),s.then(e,t)}}},961:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(45)),n=r(s(825)),o=s(530);class a{constructor(e,{headers:t={},schema:s,fetch:r}={}){this.url=e,this.headers=Object.assign(Object.assign({},o.DEFAULT_HEADERS),t),this.schemaName=s,this.fetch=r}from(e){const t=new URL(`${this.url}/${e}`);return new i.default(t,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new a(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:s=!1,get:r=!1,count:i}={}){let o;const a=new URL(`${this.url}/rpc/${e}`);let c;s||r?(o=s?"HEAD":"GET",Object.entries(t).filter((([e,t])=>void 0!==t)).map((([e,t])=>[e,Array.isArray(t)?`{${t.join(",")}}`:`${t}`])).forEach((([e,t])=>{a.searchParams.append(e,t)}))):(o="POST",c=t);const l=Object.assign({},this.headers);return i&&(l.Prefer=`count=${i}`),new n.default({method:o,url:a,headers:l,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}}t.default=a},818:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0});class s extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}}t.default=s},825:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(261));class n extends i.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){const s=Array.from(new Set(t)).map((e=>"string"==typeof e&&new RegExp("[,()]").test(e)?`"${e}"`:`${e}`)).join(",");return this.url.searchParams.append(e,`in.(${s})`),this}contains(e,t){return"string"==typeof t?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return"string"==typeof t?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return"string"==typeof t?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:s,type:r}={}){let i="";"plain"===r?i="pl":"phrase"===r?i="ph":"websearch"===r&&(i="w");const n=void 0===s?"":`(${s})`;return this.url.searchParams.append(e,`${i}fts${n}.${t}`),this}match(e){return Object.entries(e).forEach((([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)})),this}not(e,t,s){return this.url.searchParams.append(e,`not.${t}.${s}`),this}or(e,{foreignTable:t,referencedTable:s=t}={}){const r=s?`${s}.or`:"or";return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,s){return this.url.searchParams.append(e,`${t}.${s}`),this}}t.default=n},45:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(825));t.default=class{constructor(e,{headers:t={},schema:s,fetch:r}){this.url=e,this.headers=t,this.schema=s,this.fetch=r}select(e,{head:t=!1,count:s}={}){const r=t?"HEAD":"GET";let n=!1;const o=(null!=e?e:"*").split("").map((e=>/\s/.test(e)&&!n?"":('"'===e&&(n=!n),e))).join("");return this.url.searchParams.set("select",o),s&&(this.headers.Prefer=`count=${s}`),new i.default({method:r,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,defaultToNull:s=!0}={}){const r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),t&&r.push(`count=${t}`),s||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(e)){const t=e.reduce(((e,t)=>e.concat(Object.keys(t))),[]);if(t.length>0){const e=[...new Set(t)].map((e=>`"${e}"`));this.url.searchParams.set("columns",e.join(","))}}return new i.default({method:"POST",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}upsert(e,{onConflict:t,ignoreDuplicates:s=!1,count:r,defaultToNull:n=!0}={}){const o=[`resolution=${s?"ignore":"merge"}-duplicates`];if(void 0!==t&&this.url.searchParams.set("on_conflict",t),this.headers.Prefer&&o.push(this.headers.Prefer),r&&o.push(`count=${r}`),n||o.push("missing=default"),this.headers.Prefer=o.join(","),Array.isArray(e)){const t=e.reduce(((e,t)=>e.concat(Object.keys(t))),[]);if(t.length>0){const e=[...new Set(t)].map((e=>`"${e}"`));this.url.searchParams.set("columns",e.join(","))}}return new i.default({method:"POST",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}update(e,{count:t}={}){const s=[];return this.headers.Prefer&&s.push(this.headers.Prefer),t&&s.push(`count=${t}`),this.headers.Prefer=s.join(","),new i.default({method:"PATCH",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}delete({count:e}={}){const t=[];return e&&t.push(`count=${e}`),this.headers.Prefer&&t.unshift(this.headers.Prefer),this.headers.Prefer=t.join(","),new i.default({method:"DELETE",url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}},261:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(660));class n extends i.default{select(e){let t=!1;const s=(null!=e?e:"*").split("").map((e=>/\s/.test(e)&&!t?"":('"'===e&&(t=!t),e))).join("");return this.url.searchParams.set("select",s),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(e,{ascending:t=!0,nullsFirst:s,foreignTable:r,referencedTable:i=r}={}){const n=i?`${i}.order`:"order",o=this.url.searchParams.get(n);return this.url.searchParams.set(n,`${o?`${o},`:""}${e}.${t?"asc":"desc"}${void 0===s?"":s?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:s=t}={}){const r=void 0===s?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:s,referencedTable:r=s}={}){const i=void 0===r?"offset":`${r}.offset`,n=void 0===r?"limit":`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(n,""+(t-e+1)),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return"GET"===this.method?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:e=!1,verbose:t=!1,settings:s=!1,buffers:r=!1,wal:i=!1,format:n="text"}={}){var o;const a=[e?"analyze":null,t?"verbose":null,s?"settings":null,r?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=null!==(o=this.headers.Accept)&&void 0!==o?o:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${n}; for="${c}"; options=${a};`,this}rollback(){var e;return(null!==(e=this.headers.Prefer)&&void 0!==e?e:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}t.default=n},530:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_HEADERS=void 0;const r=s(519);t.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${r.version}`}},279:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.PostgrestBuilder=t.PostgrestTransformBuilder=t.PostgrestFilterBuilder=t.PostgrestQueryBuilder=t.PostgrestClient=void 0;const i=r(s(961));t.PostgrestClient=i.default;const n=r(s(45));t.PostgrestQueryBuilder=n.default;const o=r(s(825));t.PostgrestFilterBuilder=o.default;const a=r(s(261));t.PostgrestTransformBuilder=a.default;const c=r(s(660));t.PostgrestBuilder=c.default,t.default={PostgrestClient:i.default,PostgrestQueryBuilder:n.default,PostgrestFilterBuilder:o.default,PostgrestTransformBuilder:a.default,PostgrestBuilder:c.default}},519:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.version=void 0,t.version="2.45.4"},932:(e,t,s)=>{s.r(t),s.d(t,{REALTIME_CHANNEL_STATES:()=>P,REALTIME_LISTEN_TYPES:()=>E,REALTIME_POSTGRES_CHANGES_LISTEN_EVENT:()=>S,REALTIME_PRESENCE_LISTEN_EVENTS:()=>T,REALTIME_SUBSCRIBE_STATES:()=>O,RealtimeChannel:()=>A,RealtimeClient:()=>C,RealtimePresence:()=>j});const r={"X-Client-Info":"realtime-js/2.10.2"};var i,n,o,a,c,l;!function(e){e[e.connecting=0]="connecting",e[e.open=1]="open",e[e.closing=2]="closing",e[e.closed=3]="closed"}(i||(i={})),function(e){e.closed="closed",e.errored="errored",e.joined="joined",e.joining="joining",e.leaving="leaving"}(n||(n={})),function(e){e.close="phx_close",e.error="phx_error",e.join="phx_join",e.reply="phx_reply",e.leave="phx_leave",e.access_token="access_token"}(o||(o={})),function(e){e.websocket="websocket"}(a||(a={})),function(e){e.Connecting="connecting",e.Open="open",e.Closing="closing",e.Closed="closed"}(c||(c={}));class h{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t("string"==typeof e?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),s=new TextDecoder;return this._decodeBroadcast(e,t,s)}_decodeBroadcast(e,t,s){const r=t.getUint8(1),i=t.getUint8(2);let n=this.HEADER_LENGTH+2;const o=s.decode(e.slice(n,n+r));n+=r;const a=s.decode(e.slice(n,n+i));return n+=i,{ref:null,topic:o,event:a,payload:JSON.parse(s.decode(e.slice(n,e.byteLength)))}}}class u{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout((()=>{this.tries=this.tries+1,this.callback()}),this.timerCalc(this.tries+1))}}!function(e){e.abstime="abstime",e.bool="bool",e.date="date",e.daterange="daterange",e.float4="float4",e.float8="float8",e.int2="int2",e.int4="int4",e.int4range="int4range",e.int8="int8",e.int8range="int8range",e.json="json",e.jsonb="jsonb",e.money="money",e.numeric="numeric",e.oid="oid",e.reltime="reltime",e.text="text",e.time="time",e.timestamp="timestamp",e.timestamptz="timestamptz",e.timetz="timetz",e.tsrange="tsrange",e.tstzrange="tstzrange"}(l||(l={}));const d=(e,t,s={})=>{var r;const i=null!==(r=s.skipTypes)&&void 0!==r?r:[];return Object.keys(t).reduce(((s,r)=>(s[r]=f(r,e,t,i),s)),{})},f=(e,t,s,r)=>{const i=t.find((t=>t.name===e)),n=null==i?void 0:i.type,o=s[e];return n&&!r.includes(n)?p(n,o):g(o)},p=(e,t)=>{if("_"===e.charAt(0)){const s=e.slice(1,e.length);return _(t,s)}switch(e){case l.bool:return y(t);case l.float4:case l.float8:case l.int2:case l.int4:case l.int8:case l.numeric:case l.oid:return v(t);case l.json:case l.jsonb:return m(t);case l.timestamp:return b(t);case l.abstime:case l.date:case l.daterange:case l.int4range:case l.int8range:case l.money:case l.reltime:case l.text:case l.time:case l.timestamptz:case l.timetz:case l.tsrange:case l.tstzrange:default:return g(t)}},g=e=>e,y=e=>{switch(e){case"t":return!0;case"f":return!1;default:return e}},v=e=>{if("string"==typeof e){const t=parseFloat(e);if(!Number.isNaN(t))return t}return e},m=e=>{if("string"==typeof e)try{return JSON.parse(e)}catch(t){return console.log(`JSON parse error: ${t}`),e}return e},_=(e,t)=>{if("string"!=typeof e)return e;const s=e.length-1,r=e[s];if("{"===e[0]&&"}"===r){let r;const i=e.slice(1,s);try{r=JSON.parse("["+i+"]")}catch(e){r=i?i.split(","):[]}return r.map((e=>p(t,e)))}return e},b=e=>"string"==typeof e?e.replace(" ","T"):e,w=e=>{let t=e;return t=t.replace(/^ws/i,"http"),t=t.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),t.replace(/\/+$/,"")};class k{constructor(e,t,s={},r=1e4){this.channel=e,this.event=t,this.payload=s,this.timeout=r,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var s;return this._hasReceived(e)&&t(null===(s=this.receivedResp)||void 0===s?void 0:s.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){this.timeoutTimer||(this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref),this.channel._on(this.refEvent,{},(e=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=e,this._matchReceive(e)})),this.timeoutTimer=setTimeout((()=>{this.trigger("timeout",{})}),this.timeout))}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter((t=>t.status===e)).forEach((e=>e.callback(t)))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var T,S,E,O;!function(e){e.SYNC="sync",e.JOIN="join",e.LEAVE="leave"}(T||(T={}));class j{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const s=(null==t?void 0:t.events)||{state:"presence_state",diff:"presence_diff"};this.channel._on(s.state,{},(e=>{const{onJoin:t,onLeave:s,onSync:r}=this.caller;this.joinRef=this.channel._joinRef(),this.state=j.syncState(this.state,e,t,s),this.pendingDiffs.forEach((e=>{this.state=j.syncDiff(this.state,e,t,s)})),this.pendingDiffs=[],r()})),this.channel._on(s.diff,{},(e=>{const{onJoin:t,onLeave:s,onSync:r}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(e):(this.state=j.syncDiff(this.state,e,t,s),r())})),this.onJoin(((e,t,s)=>{this.channel._trigger("presence",{event:"join",key:e,currentPresences:t,newPresences:s})})),this.onLeave(((e,t,s)=>{this.channel._trigger("presence",{event:"leave",key:e,currentPresences:t,leftPresences:s})})),this.onSync((()=>{this.channel._trigger("presence",{event:"sync"})}))}static syncState(e,t,s,r){const i=this.cloneDeep(e),n=this.transformState(t),o={},a={};return this.map(i,((e,t)=>{n[e]||(a[e]=t)})),this.map(n,((e,t)=>{const s=i[e];if(s){const r=t.map((e=>e.presence_ref)),i=s.map((e=>e.presence_ref)),n=t.filter((e=>i.indexOf(e.presence_ref)<0)),c=s.filter((e=>r.indexOf(e.presence_ref)<0));n.length>0&&(o[e]=n),c.length>0&&(a[e]=c)}else o[e]=t})),this.syncDiff(i,{joins:o,leaves:a},s,r)}static syncDiff(e,t,s,r){const{joins:i,leaves:n}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return s||(s=()=>{}),r||(r=()=>{}),this.map(i,((t,r)=>{var i;const n=null!==(i=e[t])&&void 0!==i?i:[];if(e[t]=this.cloneDeep(r),n.length>0){const s=e[t].map((e=>e.presence_ref)),r=n.filter((e=>s.indexOf(e.presence_ref)<0));e[t].unshift(...r)}s(t,n,r)})),this.map(n,((t,s)=>{let i=e[t];if(!i)return;const n=s.map((e=>e.presence_ref));i=i.filter((e=>n.indexOf(e.presence_ref)<0)),e[t]=i,r(t,i,s),0===i.length&&delete e[t]})),e}static map(e,t){return Object.getOwnPropertyNames(e).map((s=>t(s,e[s])))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce(((t,s)=>{const r=e[s];return t[s]="metas"in r?r.metas.map((e=>(e.presence_ref=e.phx_ref,delete e.phx_ref,delete e.phx_ref_prev,e))):r,t}),{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}!function(e){e.ALL="*",e.INSERT="INSERT",e.UPDATE="UPDATE",e.DELETE="DELETE"}(S||(S={})),function(e){e.BROADCAST="broadcast",e.PRESENCE="presence",e.POSTGRES_CHANGES="postgres_changes"}(E||(E={})),function(e){e.SUBSCRIBED="SUBSCRIBED",e.TIMED_OUT="TIMED_OUT",e.CLOSED="CLOSED",e.CHANNEL_ERROR="CHANNEL_ERROR"}(O||(O={}));const P=n;class A{constructor(e,t={config:{}},s){this.topic=e,this.params=t,this.socket=s,this.bindings={},this.state=n.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new k(this,o.join,this.params,this.timeout),this.rejoinTimer=new u((()=>this._rejoinUntilConnected()),this.socket.reconnectAfterMs),this.joinPush.receive("ok",(()=>{this.state=n.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach((e=>e.send())),this.pushBuffer=[]})),this._onClose((()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=n.closed,this.socket._remove(this)})),this._onError((e=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,e),this.state=n.errored,this.rejoinTimer.scheduleTimeout())})),this.joinPush.receive("timeout",(()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=n.errored,this.rejoinTimer.scheduleTimeout())})),this._on(o.reply,{},((e,t)=>{this._trigger(this._replyEventName(t),e)})),this.presence=new j(this),this.broadcastEndpointURL=w(this.socket.endPoint)+"/api/broadcast"}subscribe(e,t=this.timeout){var s,r;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:i,presence:n,private:o}}=this.params;this._onError((t=>e&&e("CHANNEL_ERROR",t))),this._onClose((()=>e&&e("CLOSED")));const a={},c={broadcast:i,presence:n,postgres_changes:null!==(r=null===(s=this.bindings.postgres_changes)||void 0===s?void 0:s.map((e=>e.filter)))&&void 0!==r?r:[],private:o};this.socket.accessToken&&(a.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:c},a)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",(({postgres_changes:t})=>{var s;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),void 0!==t){const r=this.bindings.postgres_changes,i=null!==(s=null==r?void 0:r.length)&&void 0!==s?s:0,n=[];for(let s=0;s<i;s++){const i=r[s],{filter:{event:o,schema:a,table:c,filter:l}}=i,h=t&&t[s];if(!h||h.event!==o||h.schema!==a||h.table!==c||h.filter!==l)return this.unsubscribe(),void(e&&e("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes")));n.push(Object.assign(Object.assign({},i),{id:h.id}))}return this.bindings.postgres_changes=n,void(e&&e("SUBSCRIBED"))}e&&e("SUBSCRIBED")})).receive("error",(t=>{e&&e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(t).join(", ")||"error")))})).receive("timeout",(()=>{e&&e("TIMED_OUT")}))}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,s){return this._on(e,t,s)}async send(e,t={}){var s,r;if(this._canPush()||"broadcast"!==e.type)return new Promise((s=>{var r,i,n;const o=this._push(e.type,e,t.timeout||this.timeout);"broadcast"!==e.type||(null===(n=null===(i=null===(r=this.params)||void 0===r?void 0:r.config)||void 0===i?void 0:i.broadcast)||void 0===n?void 0:n.ack)||s("ok"),o.receive("ok",(()=>s("ok"))),o.receive("error",(()=>s("error"))),o.receive("timeout",(()=>s("timed out")))}));{const{event:i,payload:n}=e,o={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:i,payload:n}]})};try{const e=await this._fetchWithTimeout(this.broadcastEndpointURL,o,null!==(s=t.timeout)&&void 0!==s?s:this.timeout);return await(null===(r=e.body)||void 0===r?void 0:r.cancel()),e.ok?"ok":"error"}catch(e){return"AbortError"===e.name?"timed out":"error"}}}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=n.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(o.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise((s=>{const r=new k(this,o.leave,{},e);r.receive("ok",(()=>{t(),s("ok")})).receive("timeout",(()=>{t(),s("timed out")})).receive("error",(()=>{s("error")})),r.send(),this._canPush()||r.trigger("ok",{})}))}async _fetchWithTimeout(e,t,s){const r=new AbortController,i=setTimeout((()=>r.abort()),s),n=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),n}_push(e,t,s=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let r=new k(this,e,t,s);return this._canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}_onMessage(e,t,s){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,s){var r,i;const n=e.toLocaleLowerCase(),{close:a,error:c,leave:l,join:h}=o;if(s&&[a,c,l,h].indexOf(n)>=0&&s!==this._joinRef())return;let u=this._onMessage(n,t,s);if(t&&!u)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(n)?null===(r=this.bindings.postgres_changes)||void 0===r||r.filter((e=>{var t,s,r;return"*"===(null===(t=e.filter)||void 0===t?void 0:t.event)||(null===(r=null===(s=e.filter)||void 0===s?void 0:s.event)||void 0===r?void 0:r.toLocaleLowerCase())===n})).map((e=>e.callback(u,s))):null===(i=this.bindings[n])||void 0===i||i.filter((e=>{var s,r,i,o,a,c;if(["broadcast","presence","postgres_changes"].includes(n)){if("id"in e){const n=e.id,o=null===(s=e.filter)||void 0===s?void 0:s.event;return n&&(null===(r=t.ids)||void 0===r?void 0:r.includes(n))&&("*"===o||(null==o?void 0:o.toLocaleLowerCase())===(null===(i=t.data)||void 0===i?void 0:i.type.toLocaleLowerCase()))}{const s=null===(a=null===(o=null==e?void 0:e.filter)||void 0===o?void 0:o.event)||void 0===a?void 0:a.toLocaleLowerCase();return"*"===s||s===(null===(c=null==t?void 0:t.event)||void 0===c?void 0:c.toLocaleLowerCase())}}return e.type.toLocaleLowerCase()===n})).map((e=>{if("object"==typeof u&&"ids"in u){const e=u.data,{schema:t,table:s,commit_timestamp:r,type:i,errors:n}=e,o={schema:t,table:s,commit_timestamp:r,eventType:i,new:{},old:{},errors:n};u=Object.assign(Object.assign({},o),this._getPayloadRecords(e))}e.callback(u,s)}))}_isClosed(){return this.state===n.closed}_isJoined(){return this.state===n.joined}_isJoining(){return this.state===n.joining}_isLeaving(){return this.state===n.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,s){const r=e.toLocaleLowerCase(),i={type:r,filter:t,callback:s};return this.bindings[r]?this.bindings[r].push(i):this.bindings[r]=[i],this}_off(e,t){const s=e.toLocaleLowerCase();return this.bindings[s]=this.bindings[s].filter((e=>{var r;return!((null===(r=e.type)||void 0===r?void 0:r.toLocaleLowerCase())===s&&A.isEqual(e.filter,t))})),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const s in e)if(e[s]!==t[s])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(o.close,{},e)}_onError(e){this._on(o.error,{},(t=>e(t)))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=n.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return"INSERT"!==e.type&&"UPDATE"!==e.type||(t.new=d(e.columns,e.record)),"UPDATE"!==e.type&&"DELETE"!==e.type||(t.old=d(e.columns,e.old_record)),t}}const $=()=>{},x="undefined"!=typeof WebSocket;class C{constructor(e,t){var i;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=r,this.params={},this.timeout=1e4,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=$,this.conn=null,this.sendBuffer=[],this.serializer=new h,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},this.endPoint=`${e}/${a.websocket}`,this.httpEndpoint=w(e),(null==t?void 0:t.transport)?this.transport=t.transport:this.transport=null,(null==t?void 0:t.params)&&(this.params=t.params),(null==t?void 0:t.headers)&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),(null==t?void 0:t.timeout)&&(this.timeout=t.timeout),(null==t?void 0:t.logger)&&(this.logger=t.logger),(null==t?void 0:t.heartbeatIntervalMs)&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const n=null===(i=null==t?void 0:t.params)||void 0===i?void 0:i.apikey;n&&(this.accessToken=n,this.apiKey=n),this.reconnectAfterMs=(null==t?void 0:t.reconnectAfterMs)?t.reconnectAfterMs:e=>[1e3,2e3,5e3,1e4][e-1]||1e4,this.encode=(null==t?void 0:t.encode)?t.encode:(e,t)=>t(JSON.stringify(e)),this.decode=(null==t?void 0:t.decode)?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new u((async()=>{this.disconnect(),this.connect()}),this.reconnectAfterMs),this.fetch=this._resolveFetch(null==t?void 0:t.fetch)}connect(){if(!this.conn)if(this.transport)this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});else{if(x)return this.conn=new WebSocket(this._endPointURL()),void this.setupConnection();this.conn=new R(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),s.e(591).then(s.t.bind(s,591,23)).then((({default:e})=>{this.conn=new e(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()}))}}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,null!=t?t:""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return 0===this.channels.length&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map((e=>e.unsubscribe())));return this.disconnect(),e}log(e,t,s){this.logger(e,t,s)}connectionState(){switch(this.conn&&this.conn.readyState){case i.connecting:return c.Connecting;case i.open:return c.Open;case i.closing:return c.Closing;default:return c.Closed}}isConnected(){return this.connectionState()===c.Open}channel(e,t={config:{}}){const s=new A(`realtime:${e}`,t,this);return this.channels.push(s),s}push(e){const{topic:t,event:s,payload:r,ref:i}=e,n=()=>{this.encode(e,(e=>{var t;null===(t=this.conn)||void 0===t||t.send(e)}))};this.log("push",`${t} ${s} (${i})`,r),this.isConnected()?n():this.sendBuffer.push(n)}setAuth(e){this.accessToken=e,this.channels.forEach((t=>{e&&t.updateJoinPayload({access_token:e}),t.joinedOnce&&t._isJoined()&&t._push(o.access_token,{access_token:e})}))}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find((t=>t.topic===e&&(t._isJoined()||t._isJoining())));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter((t=>t._joinRef()!==e._joinRef()))}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:"1.0.0"}))}_onConnMessage(e){this.decode(e.data,(e=>{let{topic:t,event:s,payload:r,ref:i}=e;(i&&i===this.pendingHeartbeatRef||s===(null==r?void 0:r.type))&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${t} ${s} ${i&&"("+i+")"||""}`,r),this.channels.filter((e=>e._isMember(t))).forEach((e=>e._trigger(s,r,i))),this.stateChangeCallbacks.message.forEach((t=>t(e)))}))}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval((()=>this._sendHeartbeat()),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach((e=>e()))}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach((t=>t(e)))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach((t=>t(e)))}_triggerChanError(){this.channels.forEach((e=>e._trigger(o.error)))}_appendParams(e,t){if(0===Object.keys(t).length)return e;const s=e.match(/\?/)?"&":"?";return`${e}${s}${new URLSearchParams(t)}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach((e=>e())),this.sendBuffer=[])}_sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef)return this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),void(null===(e=this.conn)||void 0===e||e.close(1e3,"hearbeat timeout"));this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}}class R{constructor(e,t,s){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=i.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=s.close}}},623:(e,t,s)=>{s.r(t),s.d(t,{StorageApiError:()=>n,StorageClient:()=>S,StorageError:()=>r,StorageUnknownError:()=>o,isStorageError:()=>i});class r extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function i(e){return"object"==typeof e&&null!==e&&"__isStorageError"in e}class n extends r{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class o extends r{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}const a=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},c=e=>{if(Array.isArray(e))return e.map((e=>c(e)));if("function"==typeof e||e!==Object(e))return e;const t={};return Object.entries(e).forEach((([e,s])=>{const r=e.replace(/([-_][a-z])/gi,(e=>e.toUpperCase().replace(/[-_]/g,"")));t[r]=c(s)})),t};var l=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};const h=e=>e.msg||e.message||e.error_description||e.error||JSON.stringify(e),u=(e,t,r)=>l(void 0,void 0,void 0,(function*(){const i=yield(a=void 0,c=void 0,l=void 0,u=function*(){return"undefined"==typeof Response?(yield Promise.resolve().then(s.bind(s,907))).Response:Response},new(l||(l=Promise))((function(e,t){function s(e){try{i(u.next(e))}catch(e){t(e)}}function r(e){try{i(u.throw(e))}catch(e){t(e)}}function i(t){var i;t.done?e(t.value):(i=t.value,i instanceof l?i:new l((function(e){e(i)}))).then(s,r)}i((u=u.apply(a,c||[])).next())})));var a,c,l,u;e instanceof i&&!(null==r?void 0:r.noResolveJson)?e.json().then((s=>{t(new n(h(s),e.status||500))})).catch((e=>{t(new o(h(e),e))})):t(new o(h(e),e))})),d=(e,t,s,r)=>{const i={method:e,headers:(null==t?void 0:t.headers)||{}};return"GET"===e?i:(i.headers=Object.assign({"Content-Type":"application/json"},null==t?void 0:t.headers),r&&(i.body=JSON.stringify(r)),Object.assign(Object.assign({},i),s))};function f(e,t,s,r,i,n){return l(this,void 0,void 0,(function*(){return new Promise(((o,a)=>{e(s,d(t,r,i,n)).then((e=>{if(!e.ok)throw e;return(null==r?void 0:r.noResolveJson)?e:e.json()})).then((e=>o(e))).catch((e=>u(e,a,r)))}))}))}function p(e,t,s,r){return l(this,void 0,void 0,(function*(){return f(e,"GET",t,s,r)}))}function g(e,t,s,r,i){return l(this,void 0,void 0,(function*(){return f(e,"POST",t,r,i,s)}))}function y(e,t,s,r,i){return l(this,void 0,void 0,(function*(){return f(e,"DELETE",t,r,i,s)}))}var v=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};const m={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},_={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class b{constructor(e,t={},s,r){this.url=e,this.headers=t,this.bucketId=s,this.fetch=a(r)}uploadOrUpdate(e,t,s,r){return v(this,void 0,void 0,(function*(){try{let i;const n=Object.assign(Object.assign({},_),r);let o=Object.assign(Object.assign({},this.headers),"POST"===e&&{"x-upsert":String(n.upsert)});const a=n.metadata;"undefined"!=typeof Blob&&s instanceof Blob?(i=new FormData,i.append("cacheControl",n.cacheControl),i.append("",s),a&&i.append("metadata",this.encodeMetadata(a))):"undefined"!=typeof FormData&&s instanceof FormData?(i=s,i.append("cacheControl",n.cacheControl),a&&i.append("metadata",this.encodeMetadata(a))):(i=s,o["cache-control"]=`max-age=${n.cacheControl}`,o["content-type"]=n.contentType,a&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(a)))),(null==r?void 0:r.headers)&&(o=Object.assign(Object.assign({},o),r.headers));const c=this._removeEmptyFolders(t),l=this._getFinalPath(c),h=yield this.fetch(`${this.url}/object/${l}`,Object.assign({method:e,body:i,headers:o},(null==n?void 0:n.duplex)?{duplex:n.duplex}:{})),u=yield h.json();return h.ok?{data:{path:c,id:u.Id,fullPath:u.Key},error:null}:{data:null,error:u}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}upload(e,t,s){return v(this,void 0,void 0,(function*(){return this.uploadOrUpdate("POST",e,t,s)}))}uploadToSignedUrl(e,t,s,r){return v(this,void 0,void 0,(function*(){const n=this._removeEmptyFolders(e),o=this._getFinalPath(n),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let e;const t=Object.assign({upsert:_.upsert},r),i=Object.assign(Object.assign({},this.headers),{"x-upsert":String(t.upsert)});"undefined"!=typeof Blob&&s instanceof Blob?(e=new FormData,e.append("cacheControl",t.cacheControl),e.append("",s)):"undefined"!=typeof FormData&&s instanceof FormData?(e=s,e.append("cacheControl",t.cacheControl)):(e=s,i["cache-control"]=`max-age=${t.cacheControl}`,i["content-type"]=t.contentType);const o=yield this.fetch(a.toString(),{method:"PUT",body:e,headers:i}),c=yield o.json();return o.ok?{data:{path:n,fullPath:c.Key},error:null}:{data:null,error:c}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUploadUrl(e,t){return v(this,void 0,void 0,(function*(){try{let s=this._getFinalPath(e);const i=Object.assign({},this.headers);(null==t?void 0:t.upsert)&&(i["x-upsert"]="true");const n=yield g(this.fetch,`${this.url}/object/upload/sign/${s}`,{},{headers:i}),o=new URL(this.url+n.url),a=o.searchParams.get("token");if(!a)throw new r("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}update(e,t,s){return v(this,void 0,void 0,(function*(){return this.uploadOrUpdate("PUT",e,t,s)}))}move(e,t,s){return v(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:null==s?void 0:s.destinationBucket},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}copy(e,t,s){return v(this,void 0,void 0,(function*(){try{return{data:{path:(yield g(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:null==s?void 0:s.destinationBucket},{headers:this.headers})).Key},error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUrl(e,t,s){return v(this,void 0,void 0,(function*(){try{let r=this._getFinalPath(e),i=yield g(this.fetch,`${this.url}/object/sign/${r}`,Object.assign({expiresIn:t},(null==s?void 0:s.transform)?{transform:s.transform}:{}),{headers:this.headers});const n=(null==s?void 0:s.download)?`&download=${!0===s.download?"":s.download}`:"";return i={signedUrl:encodeURI(`${this.url}${i.signedURL}${n}`)},{data:i,error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUrls(e,t,s){return v(this,void 0,void 0,(function*(){try{const r=yield g(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),i=(null==s?void 0:s.download)?`&download=${!0===s.download?"":s.download}`:"";return{data:r.map((e=>Object.assign(Object.assign({},e),{signedUrl:e.signedURL?encodeURI(`${this.url}${e.signedURL}${i}`):null}))),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}download(e,t){return v(this,void 0,void 0,(function*(){const s=void 0!==(null==t?void 0:t.transform)?"render/image/authenticated":"object",r=this.transformOptsToQueryString((null==t?void 0:t.transform)||{}),n=r?`?${r}`:"";try{const t=this._getFinalPath(e),r=yield p(this.fetch,`${this.url}/${s}/${t}${n}`,{headers:this.headers,noResolveJson:!0});return{data:yield r.blob(),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}info(e){return v(this,void 0,void 0,(function*(){const t=this._getFinalPath(e);try{const e=yield p(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:c(e),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}exists(e){return v(this,void 0,void 0,(function*(){const t=this._getFinalPath(e);try{return yield function(e,t,s){return l(this,void 0,void 0,(function*(){return f(e,"HEAD",t,Object.assign(Object.assign({},s),{noResolveJson:!0}),undefined)}))}(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(e){if(i(e)&&e instanceof o){const t=e.originalError;if([400,404].includes(null==t?void 0:t.status))return{data:!1,error:e}}throw e}}))}getPublicUrl(e,t){const s=this._getFinalPath(e),r=[],i=(null==t?void 0:t.download)?`download=${!0===t.download?"":t.download}`:"";""!==i&&r.push(i);const n=void 0!==(null==t?void 0:t.transform)?"render/image":"object",o=this.transformOptsToQueryString((null==t?void 0:t.transform)||{});""!==o&&r.push(o);let a=r.join("&");return""!==a&&(a=`?${a}`),{data:{publicUrl:encodeURI(`${this.url}/${n}/public/${s}${a}`)}}}remove(e){return v(this,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}list(e,t,s){return v(this,void 0,void 0,(function*(){try{const r=Object.assign(Object.assign(Object.assign({},m),t),{prefix:e||""});return{data:yield g(this.fetch,`${this.url}/object/list/${this.bucketId}`,r,{headers:this.headers},s),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return"undefined"!=typeof Buffer?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const w={"X-Client-Info":"storage-js/2.7.0"};var k=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};class T{constructor(e,t={},s){this.url=e,this.headers=Object.assign(Object.assign({},w),t),this.fetch=a(s)}listBuckets(){return k(this,void 0,void 0,(function*(){try{return{data:yield p(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}getBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield p(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createBucket(e,t={public:!1}){return k(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}updateBucket(e,t){return k(this,void 0,void 0,(function*(){try{const s=yield function(e,t,s,r){return l(this,void 0,void 0,(function*(){return f(e,"PUT",t,r,undefined,s)}))}(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers});return{data:s,error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}emptyBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}deleteBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}}class S extends T{constructor(e,t={},s){super(e,t,s)}from(e){return new b(this.url,this.headers,e,this.fetch)}}},787:function(e,t,s){var r=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0});const i=s(227),n=s(279),o=s(932),a=s(623),c=s(985),l=s(720),h=s(793),u=s(689);t.default=class{constructor(e,t,s){var r,i,o;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const a=(0,h.stripTrailingSlash)(e);this.realtimeUrl=`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${a}/auth/v1`,this.storageUrl=`${a}/storage/v1`,this.functionsUrl=`${a}/functions/v1`;const u=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,d={db:c.DEFAULT_DB_OPTIONS,realtime:c.DEFAULT_REALTIME_OPTIONS,auth:Object.assign(Object.assign({},c.DEFAULT_AUTH_OPTIONS),{storageKey:u}),global:c.DEFAULT_GLOBAL_OPTIONS},f=(0,h.applySettingDefaults)(null!=s?s:{},d);this.storageKey=null!==(r=f.auth.storageKey)&&void 0!==r?r:"",this.headers=null!==(i=f.global.headers)&&void 0!==i?i:{},f.accessToken?(this.accessToken=f.accessToken,this.auth=new Proxy({},{get:(e,t)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)}})):this.auth=this._initSupabaseAuthClient(null!==(o=f.auth)&&void 0!==o?o:{},this.headers,f.global.fetch),this.fetch=(0,l.fetchWithAuth)(t,this._getAccessToken.bind(this),f.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},f.realtime)),this.rest=new n.PostgrestClient(`${a}/rest/v1`,{headers:this.headers,schema:f.db.schema,fetch:this.fetch}),f.accessToken||this._listenForAuthEvents()}get functions(){return new i.FunctionsClient(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new a.StorageClient(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},s={}){return this.rest.rpc(e,t,s)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return r(this,void 0,void 0,(function*(){if(this.accessToken)return yield this.accessToken();const{data:s}=yield this.auth.getSession();return null!==(t=null===(e=s.session)||void 0===e?void 0:e.access_token)&&void 0!==t?t:null}))}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,storageKey:i,flowType:n,lock:o,debug:a},c,l){var h;const d={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new u.SupabaseAuthClient({url:this.authUrl,headers:Object.assign(Object.assign({},d),c),storageKey:i,autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,flowType:n,lock:o,debug:a,fetch:l,hasCustomAuthorizationHeader:null!==(h="Authorization"in this.headers)&&void 0!==h&&h})}_initRealtimeClient(e){return new o.RealtimeClient(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},null==e?void 0:e.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange(((e,t)=>{this._handleTokenChanged(e,"CLIENT",null==t?void 0:t.access_token)}))}_handleTokenChanged(e,t,s){"TOKEN_REFRESHED"!==e&&"SIGNED_IN"!==e||this.changedAccessToken===s?"SIGNED_OUT"===e&&(this.realtime.setAuth(this.supabaseKey),"STORAGE"==t&&this.auth.signOut(),this.changedAccessToken=void 0):(this.realtime.setAuth(null!=s?s:null),this.changedAccessToken=s)}}},440:function(e,t,s){var r=this&&this.__createBinding||(Object.create?function(e,t,s,r){void 0===r&&(r=s);var i=Object.getOwnPropertyDescriptor(t,s);i&&!("get"in i?!t.__esModule:i.writable||i.configurable)||(i={enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,r,i)}:function(e,t,s,r){void 0===r&&(r=s),e[r]=t[s]}),i=this&&this.__exportStar||function(e,t){for(var s in e)"default"===s||Object.prototype.hasOwnProperty.call(t,s)||r(t,e,s)},n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.createClient=t.SupabaseClient=t.FunctionRegion=t.FunctionsError=t.FunctionsRelayError=t.FunctionsFetchError=t.FunctionsHttpError=void 0;const o=n(s(787));i(s(235),t);var a=s(227);Object.defineProperty(t,"FunctionsHttpError",{enumerable:!0,get:function(){return a.FunctionsHttpError}}),Object.defineProperty(t,"FunctionsFetchError",{enumerable:!0,get:function(){return a.FunctionsFetchError}}),Object.defineProperty(t,"FunctionsRelayError",{enumerable:!0,get:function(){return a.FunctionsRelayError}}),Object.defineProperty(t,"FunctionsError",{enumerable:!0,get:function(){return a.FunctionsError}}),Object.defineProperty(t,"FunctionRegion",{enumerable:!0,get:function(){return a.FunctionRegion}}),i(s(932),t);var c=s(787);Object.defineProperty(t,"SupabaseClient",{enumerable:!0,get:function(){return n(c).default}}),t.createClient=(e,t,s)=>new o.default(e,t,s)},689:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SupabaseAuthClient=void 0;const r=s(235);class i extends r.AuthClient{constructor(e){super(e)}}t.SupabaseAuthClient=i},985:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_REALTIME_OPTIONS=t.DEFAULT_AUTH_OPTIONS=t.DEFAULT_DB_OPTIONS=t.DEFAULT_GLOBAL_OPTIONS=t.DEFAULT_HEADERS=void 0;const r=s(560);let i="";i="undefined"!=typeof Deno?"deno":"undefined"!=typeof document?"web":"undefined"!=typeof navigator&&"ReactNative"===navigator.product?"react-native":"node",t.DEFAULT_HEADERS={"X-Client-Info":`supabase-js-${i}/${r.version}`},t.DEFAULT_GLOBAL_OPTIONS={headers:t.DEFAULT_HEADERS},t.DEFAULT_DB_OPTIONS={schema:"public"},t.DEFAULT_AUTH_OPTIONS={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},t.DEFAULT_REALTIME_OPTIONS={}},720:function(e,t,s){var r=this&&this.__createBinding||(Object.create?function(e,t,s,r){void 0===r&&(r=s);var i=Object.getOwnPropertyDescriptor(t,s);i&&!("get"in i?!t.__esModule:i.writable||i.configurable)||(i={enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,r,i)}:function(e,t,s,r){void 0===r&&(r=s),e[r]=t[s]}),i=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),n=this&&this.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var s in e)"default"!==s&&Object.prototype.hasOwnProperty.call(e,s)&&r(t,e,s);return i(t,e),t},o=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0}),t.fetchWithAuth=t.resolveHeadersConstructor=t.resolveFetch=void 0;const a=n(s(907));t.resolveFetch=e=>{let t;return t=e||("undefined"==typeof fetch?a.default:fetch),(...e)=>t(...e)},t.resolveHeadersConstructor=()=>"undefined"==typeof Headers?a.Headers:Headers,t.fetchWithAuth=(e,s,r)=>{const i=(0,t.resolveFetch)(r),n=(0,t.resolveHeadersConstructor)();return(t,r)=>o(void 0,void 0,void 0,(function*(){var o;const a=null!==(o=yield s())&&void 0!==o?o:e;let c=new n(null==r?void 0:r.headers);return c.has("apikey")||c.set("apikey",e),c.has("Authorization")||c.set("Authorization",`Bearer ${a}`),i(t,Object.assign(Object.assign({},r),{headers:c}))}))}},793:function(e,t){var s=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0}),t.applySettingDefaults=t.isBrowser=t.stripTrailingSlash=t.uuid=void 0,t.uuid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)}))},t.stripTrailingSlash=function(e){return e.replace(/\/$/,"")},t.isBrowser=()=>"undefined"!=typeof window,t.applySettingDefaults=function(e,t){const{db:r,auth:i,realtime:n,global:o}=e,{db:a,auth:c,realtime:l,global:h}=t,u={db:Object.assign(Object.assign({},a),r),auth:Object.assign(Object.assign({},c),i),realtime:Object.assign(Object.assign({},l),n),global:Object.assign(Object.assign({},h),o),accessToken:()=>s(this,void 0,void 0,(function*(){return""}))};return e.accessToken?u.accessToken=e.accessToken:delete u.accessToken,u}},560:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.version=void 0,t.version="2.45.4"}},n={};function o(e){var t=n[e];if(void 0!==t)return t.exports;var s=n[e]={exports:{}};return i[e].call(s.exports,s,s.exports,o),s.exports}return o.m=i,t=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,o.t=function(s,r){if(1&r&&(s=this(s)),8&r)return s;if("object"==typeof s&&s){if(4&r&&s.__esModule)return s;if(16&r&&"function"==typeof s.then)return s}var i=Object.create(null);o.r(i);var n={};e=e||[null,t({}),t([]),t(t)];for(var a=2&r&&s;"object"==typeof a&&!~e.indexOf(a);a=t(a))Object.getOwnPropertyNames(a).forEach((e=>n[e]=()=>s[e]));return n.default=()=>s,o.d(i,n),i},o.d=(e,t)=>{for(var s in t)o.o(t,s)&&!o.o(e,s)&&Object.defineProperty(e,s,{enumerable:!0,get:t[s]})},o.f={},o.e=e=>Promise.all(Object.keys(o.f).reduce(((t,s)=>(o.f[s](e,t),t)),[])),o.u=e=>e+".supabase.js",o.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),o.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),s={},r="supabase:",o.l=(e,t,i,n)=>{if(s[e])s[e].push(t);else{var a,c;if(void 0!==i)for(var l=document.getElementsByTagName("script"),h=0;h<l.length;h++){var u=l[h];if(u.getAttribute("src")==e||u.getAttribute("data-webpack")==r+i){a=u;break}}a||(c=!0,(a=document.createElement("script")).charset="utf-8",a.timeout=120,o.nc&&a.setAttribute("nonce",o.nc),a.setAttribute("data-webpack",r+i),a.src=e),s[e]=[t];var d=(t,r)=>{a.onerror=a.onload=null,clearTimeout(f);var i=s[e];if(delete s[e],a.parentNode&&a.parentNode.removeChild(a),i&&i.forEach((e=>e(r))),t)return t(r)},f=setTimeout(d.bind(null,void 0,{type:"timeout",target:a}),12e4);a.onerror=d.bind(null,a.onerror),a.onload=d.bind(null,a.onload),c&&document.head.appendChild(a)}},o.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},(()=>{var e;o.g.importScripts&&(e=o.g.location+"");var t=o.g.document;if(!e&&t&&(t.currentScript&&"SCRIPT"===t.currentScript.tagName.toUpperCase()&&(e=t.currentScript.src),!e)){var s=t.getElementsByTagName("script");if(s.length)for(var r=s.length-1;r>-1&&(!e||!/^http(s?):/.test(e));)e=s[r--].src}if(!e)throw new Error("Automatic publicPath is not supported in this browser");e=e.replace(/#.*$/,"").replace(/\?.*$/,"").replace(/\/[^\/]+$/,"/"),o.p=e})(),(()=>{var e={792:0};o.f.j=(t,s)=>{var r=o.o(e,t)?e[t]:void 0;if(0!==r)if(r)s.push(r[2]);else{var i=new Promise(((s,i)=>r=e[t]=[s,i]));s.push(r[2]=i);var n=o.p+o.u(t),a=new Error;o.l(n,(s=>{if(o.o(e,t)&&(0!==(r=e[t])&&(e[t]=void 0),r)){var i=s&&("load"===s.type?"missing":s.type),n=s&&s.target&&s.target.src;a.message="Loading chunk "+t+" failed.\n("+i+": "+n+")",a.name="ChunkLoadError",a.type=i,a.request=n,r[1](a)}}),"chunk-"+t,t)}};var t=(t,s)=>{var r,i,[n,a,c]=s,l=0;if(n.some((t=>0!==e[t]))){for(r in a)o.o(a,r)&&(o.m[r]=a[r]);c&&c(o)}for(t&&t(s);l<n.length;l++)i=n[l],o.o(e,i)&&e[i]&&e[i][0](),e[i]=0},s=self.webpackChunksupabase=self.webpackChunksupabase||[];s.forEach(t.bind(null,0)),s.push=t.bind(null,s.push.bind(s))})(),o(440)})()));
;
(() => {
'use strict';
const LOGO = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzBBMEIwRiIvPgo8ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwLjEiIHkxPSIwIiB4Mj0iMC45IiB5Mj0iMSI+CjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0YyRENBRSIvPjxzdG9wIG9mZnNldD0iLjQ1IiBzdG9wLWNvbG9yPSIjRDlCMjZBIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjQTg3QzNBIi8+CjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPgo8cGF0aCBkPSJNIDM5MC45NSAzMTcuODIgQyAzODUuNzAgMzI0Ljk0IDM3Mi40MiAzNDkuMzEgMzU5LjQ4IDM2MC41NyBDIDM0Ni41NCAzNzEuODMgMzI5LjM4IDM4MC4yMiAzMTMuMzAgMzg1LjM3IEMgMjk3LjIyIDM5MC41MiAyNzkuNzUgMzkwLjkwIDI2My4wMSAzOTEuNDkgQyAyNDYuMjYgMzkyLjA4IDIyOS4yNCAzOTIuNTggMjEyLjgzIDM4OC45MiBDIDE5Ni40MiAzODUuMjcgMTc4LjU0IDM3OS4yOSAxNjQuNTYgMzY5LjU3IEMgMTUwLjU4IDM1OS44NSAxMzguNjcgMzQ1LjE5IDEyOC45NSAzMzAuNjIgQyAxMTkuMjQgMzE2LjA1IDExMC43MyAyOTkuMjkgMTA2LjI3IDI4Mi4xMiBDIDEwMS44MSAyNjQuOTYgOTguOTggMjQ0Ljg5IDEwMi4yMCAyMjcuNjQgQyAxMDUuNDIgMjEwLjM5IDExNS40MyAxOTIuODAgMTI1LjYwIDE3OC42MCBDIDEzNS43NyAxNjQuNDAgMTQ5LjY4IDE1Mi44MCAxNjMuMjQgMTQyLjQyIEMgMTc2LjgwIDEzMi4wNCAxOTEuMjggMTIxLjk1IDIwNi45NSAxMTYuMzIgQyAyMjIuNjIgMTEwLjY5IDI0MC42MCAxMDguMjcgMjU3LjI1IDEwOC42NSBDIDI3My45MCAxMDkuMDQgMjkwLjYwIDExMy41NCAzMDYuODYgMTE4LjY1IEMgMzIzLjExIDEyMy43NiAzNDAuNTMgMTI5LjQwIDM1NC44MSAxMzkuMzMgQyAzNjkuMDggMTQ5LjI3IDM4My44NCAxNjMuMDMgMzkyLjQ5IDE3OC4yOCBDIDQwMS4xNCAxOTMuNTIgNDA0LjM0IDIyMi4wNiA0MDYuNzEgMjMwLjgyICIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2cpIiBzdHJva2Utd2lkdGg9IjI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPGcgZmlsbD0iI0Q5QjI2QSI+PGNpcmNsZSBjeD0iMjA0IiBjeT0iMjU4IiByPSIxMyIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI2OCIgcj0iMTAiLz48Y2lyY2xlIGN4PSIzMDYiIGN5PSIyNTUiIHI9IjcuNSIvPjwvZz4KPC9zdmc+';
  const $app = document.getElementById('app'); { const f = document.getElementById('fail'); if (f) f.remove(); }
const cfg0 = window.LAMMA_CONFIG || {};
const APP_NAME = String(cfg0.APP_NAME || 'الشلة الفرفوشة').trim();
function normCfg(c) {
  const strip = v => String(v || '').trim().replace(/^["'`]+|["'`,;]+$/g, '').trim();
  let url = strip(c.SUPABASE_URL), key = strip(c.SUPABASE_ANON_KEY), problem = null;
  const dash = url.match(/supabase\.com\/dashboard\/project\/([a-z0-9]{15,25})/i);
  if (dash) url = 'https://' + dash[1].toLowerCase() + '.supabase.co';
  else if (/^[a-z0-9]{15,25}$/i.test(url)) url = 'https://' + url.toLowerCase() + '.supabase.co';
  else if (url) {
    try { const u = new URL(/^https?:\/\//i.test(url) ? url : 'https://' + url);
      if (/^[a-z0-9]{15,25}\.supabase\.co$/i.test(u.hostname)) url = 'https://' + u.hostname.toLowerCase();
      else problem = 'SUPABASE_URL لازم يبقى شكله https://xxxxxxxx.supabase.co (من Project Settings > API > Project URL)'; }
    catch (_) { problem = 'SUPABASE_URL مش رابط صحيح'; }
  }
  if (key) {
    if (/^sb_secret_/.test(key)) problem = 'ده Secret key وده سري! استخدم الـ anon / publishable key بس';
    else if (key.split('.').length === 3) {
      try { const pl = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); if (pl.role === 'service_role') problem = 'ده service_role key وده سري جدا! استخدم الـ anon public key بس'; } catch (_) {}
    } else if (!/^sb_publishable_/.test(key)) problem = problem || 'الـ anon key شكله غلط: لازم يبدأ بـ eyJ أو sb_publishable_';
  }
  return { url, key, problem };
}
const nc = normCfg(cfg0);
const cfg = { SUPABASE_URL: nc.url, SUPABASE_ANON_KEY: nc.key };
const COLORS = ['#7c5cff','#4f7bff','#22d3ee','#2ee59d','#ffb020','#ff6b6b','#ff4d9d','#a3e635'];
const DOMAIN = '@lamma.app';
const RING_SECONDS = 60;
const ICE = Object.assign({ iceCandidatePoolSize: 2 }, window.ICE_CONFIG || { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] });
const AUDIO_BPS = 24000;   // سقف الصوت في المكالمة (مونو Opus) — بيوفر في باقة الريلاي
function tune(d) { return { type: d.type, sdp: d.sdp.replace(/a=fmtp:(\d+) ([^\r\n]*useinbandfec=1[^\r\n]*)/g, (m, pt, r) => /maxaveragebitrate/.test(r) ? m : `a=fmtp:${pt} ${r};maxaveragebitrate=${AUDIO_BPS};stereo=0;usedtx=1`) }; }
function tuneSender(s) {
  if (!s || !s.track || s.track.kind !== 'audio') return;
  try {
    const p = s.getParameters(); if (!p.encodings || !p.encodings.length) p.encodings = [{}];
    p.encodings[0].maxBitrate = AUDIO_BPS;
    try { p.encodings[0].dtx = 'enabled'; } catch (_) {}
    const r = s.setParameters(p); if (r && r.catch) r.catch(() => {});
  } catch (_) {}
}
// ---------- helpers ----------
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v;
    else if (k === 'style') n.setAttribute('style', v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v === true) n.setAttribute(k, '');
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c)));
  return n;
}
const ICONS = {
  back: [['path', { d: 'M14 5l7 7-7 7M21 12H3' }]],
  phone: [['path', { d: 'M15.5 21C8.6 21 3 15.4 3 8.5V7a2 2 0 0 1 2-2h1.6c.5 0 .9.3 1 .8l.7 2.6c.1.4 0 .8-.3 1.1l-1 1a12 12 0 0 0 4.5 4.5l1-1c.3-.3.7-.4 1.1-.3l2.6.7c.5.1.8.5.8 1V19a2 2 0 0 1-2 2z' }]],
  video: [['path', { d: 'M15 10.5 21 7v10l-6-3.5' }], ['rect', { x: 3, y: 5, width: 12, height: 14, rx: 2.5 }]],
  search: [['circle', { cx: 10.5, cy: 10.5, r: 6.5 }], ['path', { d: 'M20 20l-4.8-4.8' }]],
  bell: [['path', { d: 'M18 15.5V11a6 6 0 1 0-12 0v4.5L4 18h16z' }], ['path', { d: 'M10 21h4' }]],
  more: [['circle', { cx: 5, cy: 12, r: 1.5, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 12, cy: 12, r: 1.5, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 19, cy: 12, r: 1.5, fill: 'currentColor', stroke: 'none' }]],
  clip: [['path', { d: 'M20 11.5 12.6 19a4.5 4.5 0 0 1-6.4-6.4l8-8a3 3 0 0 1 4.3 4.3l-8 8a1.5 1.5 0 0 1-2.1-2.1l7.4-7.4' }]],
  smile: [['circle', { cx: 12, cy: 12, r: 8.6 }], ['path', { d: 'M8.4 14.1c.9 1.2 2.2 1.8 3.6 1.8s2.7-.6 3.6-1.8' }], ['circle', { cx: 9.2, cy: 9.9, r: 0.95, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 14.8, cy: 9.9, r: 0.95, fill: 'currentColor', stroke: 'none' }]],
  mic: [['rect', { x: 9, y: 3, width: 6, height: 11, rx: 3 }], ['path', { d: 'M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3' }]],
  send: [['path', { d: 'M21 3 3 10.6l7.6 3 3 7.6z' }], ['path', { d: 'M21 3 10.6 13.6' }]],
  check1: [['path', { d: 'M5 12.5l4.5 4.5L19 7.5' }]],
  check2: [['path', { d: 'M2.5 12.5l4.5 4.5L16 7.5' }], ['path', { d: 'M12.2 15.7l1.3 1.3L22 7.5' }]],
  pause: [['rect', { x: 6, y: 5, width: 4, height: 14, rx: 1.2, fill: 'currentColor', stroke: 'none' }], ['rect', { x: 14, y: 5, width: 4, height: 14, rx: 1.2, fill: 'currentColor', stroke: 'none' }]],
  play: [['path', { d: 'M8 5.2v13.6a.6.6 0 0 0 .9.5l10.6-6.8a.6.6 0 0 0 0-1L8.9 4.7a.6.6 0 0 0-.9.5z', fill: 'currentColor', stroke: 'none' }]],
  trash: [['path', { d: 'M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3' }]],
  stop: [['rect', { x: 7, y: 7, width: 10, height: 10, rx: 2.5, fill: 'currentColor', stroke: 'none' }]],
  screen: [['rect', { x: 3, y: 4.5, width: 18, height: 12, rx: 2 }], ['path', { d: 'M8 20h8M12 16.5V20' }]],
  people: [['circle', { cx: 9, cy: 8.2, r: 3.2 }], ['path', { d: 'M2.6 19c.6-3.4 3.3-5.3 6.4-5.3s5.8 1.9 6.4 5.3' }], ['path', { d: 'M16.2 5.4a3.2 3.2 0 0 1 0 5.9' }], ['path', { d: 'M17.6 13.9c2.2.6 3.5 2.3 3.9 5.1' }]],
  edit: [['path', { d: 'M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z' }], ['path', { d: 'M14.5 7.5l3 3' }]],
  checks: [['rect', { x: 4, y: 4, width: 16, height: 16, rx: 3 }], ['path', { d: 'M8.5 12.2l2.4 2.4 4.6-5' }]],
  lock: [['rect', { x: 4.6, y: 10.6, width: 14.8, height: 9.8, rx: 2.6 }], ['path', { d: 'M8 10.6V7.6a4 4 0 0 1 8 0v3' }]],
  hang: [['path', { d: 'M4 9.5c4.5-3 11.5-3 16 0v3.2l-3.6 1.1-1.1-2.6c-2.1-.6-4.5-.6-6.6 0L7.6 13.8 4 12.7z' }]],
  micoff: [['path', { d: 'M9 9.5V6a3 3 0 0 1 6 0v4' }], ['path', { d: 'M5.5 11.5a6.5 6.5 0 0 0 10.3 5.4M12 18v3' }], ['path', { d: 'M3.5 3.5l17 17' }]],
  speaker: [['path', { d: 'M11 5 6.5 9H3v6h3.5L11 19z' }], ['path', { d: 'M15.2 9.6a3.4 3.4 0 0 1 0 4.8' }], ['path', { d: 'M17.8 6.8a7.2 7.2 0 0 1 0 10.4' }]],
  speakeroff: [['path', { d: 'M11 5 6.5 9H3v6h3.5L11 19z' }], ['path', { d: 'M16 9.8l4.6 4.6M20.6 9.8 16 14.4' }]],
  camoff: [['path', { d: 'M15 10.5 21 7v10l-6-3.5' }], ['rect', { x: 3, y: 5, width: 12, height: 14, rx: 2.5 }], ['path', { d: 'M3.5 3.5l17 17' }]],
  chev: [['path', { d: 'M6 9.5l6 6 6-6' }]]
};
function ico(name, size) {
  const NS = 'http://www.w3.org/2000/svg';
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('width', size || 20); s.setAttribute('height', size || 20);
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '1.9'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
  s.setAttribute('aria-hidden', 'true');
  for (const [tag, at] of (ICONS[name] || [])) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(at)) n.setAttribute(k, v);
    s.append(n);
  }
  return s;
}
// splash safety: never leave the opening screen hanging if the network stalls
setTimeout(() => { const sp = document.getElementById('splash'); if (sp) sp.classList.add('out'); }, 6000);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const safeColor = c => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : '#7c5cff');
const safeAvatar = a => (typeof a === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a) ? a : null);
const initial = p => ((p && (p.display_name || p.username)) || '؟').trim().charAt(0).toUpperCase();

// حظر: لو الطرف التاني عامل عليا حظر -> صورة بديلة
function avatar(p, cls = '') {
  const blocked = !!(p && me && blockedBy(p.id));
  const a = blocked ? null : safeAvatar(p && p.avatar);
  return el('div', {
    class: 'av ' + cls + (blocked ? ' blk' : ''),
    style: `background-color:${blocked ? '#2a2f4d' : safeColor(p && p.color)};${a ? `background-image:url(${a})` : ''}`
  }, blocked ? ico('lock', 18) : (a ? '' : initial(p)));
}
const onlineIds = new Set();
let presenceCh = null;
function isOnline(p) { if (p && onlineIds.has(p.id)) return true; return !!(p && p.last_seen && Date.now() - new Date(p.last_seen).getTime() < 60000); }
function seenText(p) {
  if (!p || !p.last_seen) return '';
  if (isOnline(p)) return 'متصل الآن';
  const d = new Date(p.last_seen), now = new Date();
  const t = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return 'آخر ظهور اليوم ' + t;
  const y = new Date(now); y.setDate(y.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return 'آخر ظهور امبارح ' + t;
  return 'آخر ظهور ' + d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) + ' ' + t;
}
function avatarDot(p) { const a = avatar(p); if (isOnline(p)) a.append(el('i', { class: 'dot' })); return a; }
function groupAvatar(av, cls = '') {
  const a = safeAvatar(av);
  return el('div', { class: 'av gav ' + cls, style: a ? `background-image:url(${a});color:transparent` : '' }, a ? '' : ico('people', 22));
}
function toast(t) { const n = el('div', { class: 'toast' }, t); document.body.append(n); setTimeout(() => n.remove(), 3000); }
function fmtTime(d) { return new Date(d).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }); }
function fmtDay(d) { return new Date(d).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); }
function fmtSize(n) { return !n ? '' : n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
function durText(s) { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function sheet(content) {
  const m = el('div', { class: 'modal', onclick: e => { if (e.target === m) m.remove(); } }, el('div', { class: 'sheet' }, content));
  document.body.append(m); return m;
}
function confirmBox(text, okLabel) {
  return new Promise(res => {
    const m = sheet([el('h3', {}, text), el('div', { class: 'bar' },
      el('button', { class: 'btn', onclick: () => { m.remove(); res(true); } }, okLabel || 'تأكيد'),
      el('button', { class: 'btn sec', onclick: () => { m.remove(); res(false); } }, 'إلغاء'))]);
  });
}
const STICKERS = ['heart', 'sparkle', 'confetti', 'rings', 'check', 'dots', 'moon', 'arrow', 'burst', 'gift'];
const stickerName = b => { const n = String(b || '').replace(/^gif:/, '').replace(/\.gif$/, ''); return STICKERS.includes(n) ? n : null; };
function previewText(m) {
  if (m.kind === 'call') return '📞 ' + (m.body || 'مكالمة');
  if (m.kind === 'sticker') return '🎞 ملصق';
  if (m.kind === 'audio') return '🎤 رسالة صوتية';
  return m.file_path ? ({ image: '📷 صورة', video: '🎬 فيديو' }[m.kind] || '📎 ' + (m.file_name || 'ملف')) : m.body;
}

// ---------- splash ----------
const NAME = APP_NAME;
document.title = NAME;
(function splash() {
  const s = document.getElementById('sname'); if (s) s.append(NAME);
  const sp = document.getElementById('splash'); if (!sp) return;
  let done = false;
  const go = () => { if (done) return; done = true; sp.classList.add('out'); setTimeout(() => sp.remove(), 420); };
  const t = setTimeout(go, 1900);
  sp.addEventListener('pointerdown', () => { clearTimeout(t); go(); }, { once: true });
})();

// ---------- setup screen ----------
if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || nc.problem) {
  $app.append(el('div', { class: 'auth' }, el('div', { class: 'panel' },
    el('img', { class: 'lg', src: LOGO, alt: '' }),
    el('h1', {}, NAME),
    el('p', { class: 'sub' }, nc.problem ? 'مشكلة في config.js: ' + nc.problem : 'الموقع شغال، ناقص ربطه بقاعدة البيانات. افتح ملف config.js وحط بيانات Supabase (الخطوات في ملف الشرح).'))));
  return;
}

const sb = supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
const MAX_FILE = 200 * 1024 * 1024;    // حد الملف الواحد على R2
let me = null;                          // بروفايلي
let profiles = {};                      // id -> profile
let convs = [];                         // محادثات
let blocks = [];                        // [{blocker_id,blocked_id,created_at}]
let noV5 = false;                       // فشل قراءة جدول الحظر = ملف SQL v5 لسه ما اتشغّلش
// قدرات القاعدة: بتتظبط لوحدها مع كل قراءة، فلو ملف v5 اتشغّل بترجع كاملة تلقائي
const CAP = { convExtra: true, memberRead: true, msgExtra: true, reactions: true, blocks: true };
let activeId = null;
let selectMode = false;
let selected = new Set();
let filter = '';
let msgChannel = null, inbox = null;
let audioCtx = null;
const msgCache = new Map();             // cid -> [rows]
const pendMsgs = new Map();             // cid -> [tmp]
const reactions = new Map();            // msgId -> [{user_id,emoji}]
let hidden = new Set();                 // رسائل ممسوحة عندي بس
try { hidden = new Set(JSON.parse(localStorage.getItem('sila_hidden') || '[]')); } catch (_) {}
let replyTo = null, chatSearch = '', searchOpen = false, typeCh = null, typeTick = null;
const peerTyping = {};
let rec = null, recChunks = [], recStart = 0;

const blockedBy = id => blocks.find(b => b.blocker_id === id && b.blocked_id === me.id) || null;
const iBlocked = id => blocks.find(b => b.blocker_id === me.id && b.blocked_id === id) || null;
const anyBlock = id => blockedBy(id) || iBlocked(id);
const hiddenUser = id => !!(me && (iBlocked(id) || blockedBy(id)));

document.addEventListener('pointerdown', () => { if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {} } if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); }, { capture: true });

// ---------- auth ----------
function authView() {
  let mode = 'login', color = COLORS[0];
  const root = el('div', { class: 'auth' });
  const render = () => {
    root.replaceChildren();
    const u = el('input', { type: 'text', autocomplete: 'username', autocapitalize: 'none', placeholder: 'اسم المستخدم (إنجليزي)' });
    const p = el('input', { type: 'password', autocomplete: mode === 'login' ? 'current-password' : 'new-password', placeholder: 'كلمة المرور' });
    const dn = el('input', { type: 'text', placeholder: 'اسمك اللي يظهر للناس', maxlength: '40' });
    const err = el('div', { class: 'err' });
    const submit = async () => {
      err.textContent = '';
      const un = u.value.trim().toLowerCase();
      if (!/^[a-z0-9_]{3,20}$/.test(un)) return err.textContent = 'اسم المستخدم 3 لـ 20 حرف إنجليزي أو أرقام أو _';
      if (p.value.length < 8) return err.textContent = 'كلمة المرور لازم 8 حروف على الأقل';
      btn.disabled = true;
      let r;
      if (mode === 'login') r = await sb.auth.signInWithPassword({ email: un + DOMAIN, password: p.value });
      else r = await sb.auth.signUp({ email: un + DOMAIN, password: p.value, options: { data: { username: un, display_name: dn.value.trim() || un, color } } });
      btn.disabled = false;
      if (r.error) {
        const m = r.error.message || '';
        err.textContent = /already|registered|exists/i.test(m) ? 'الاسم ده مستخدم، جرب اسم تاني'
          : /invalid login|invalid credentials/i.test(m) ? 'الاسم أو كلمة المرور غلط'
          : /rate|too many|seconds/i.test(m) ? 'محاولات كتير، استنى شوية وجرب تاني'
          : /password/i.test(m) ? 'كلمة المرور قصيرة أو ضعيفة، جرب واحدة أقوى'
          : 'مش قادر أكمل دلوقتي، جرب تاني بعد شوية';
        return;
      }
      if (mode === 'signup' && !r.data.session) err.textContent = 'الحساب اتعمل. جرب تدخل دلوقتي';
    };
    const btn = el('button', { class: 'btn', onclick: submit }, mode === 'login' ? 'دخول' : 'إنشاء حساب');
    const ic = d => { const w = document.createElement('span'); w.className = 'ic'; w.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; return w; };
    [u, p, dn].forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); }));
    const brand = el('aside', { class: 'brand' },
      el('img', { class: 'mk6', src: LOGO, alt: '' }),
      el('h2', {}, NAME),
      el('p', {}, 'مكان واحد للشلة كلها: رسايل وصور وفيديوهات ومكالمات صوت وفيديو. من غير إعلانات، ومن غير ما تسيب حد.'),
      el('ul', {},
        el('li', {}, el('em', {}, '✓'), el('span', {}, el('b', {}, 'كل حاجة في مكانها'), ' — رسايل، ملفات لحد ٥٠ ميجا، ملصقات ومقاطع متحركة.')),
        el('li', {}, el('em', {}, '✓'), el('span', {}, el('b', {}, 'مكالمات ومجموعات'), ' — صوت وفيديو، ومكالمة جماعية للشلة كلها.')),
        el('li', {}, el('em', {}, '✓'), el('span', {}, el('b', {}, 'على كل الأجهزة'), ' — موبايل وكمبيوتر بنفس الحساب، وشكل واحد.'))));
    root.append(el('div', { class: 'auth-grid' },
      brand,
      el('div', { class: 'side-form' }, el('div', { class: 'panel' },
        el('img', { class: 'lg', src: LOGO, alt: '' }),
        el('h1', {}, mode === 'login' ? 'أهلاً بيك' : 'حساب جديد'),
        el('p', { class: 'sub' }, mode === 'login' ? 'ادخل بحسابك وكمّل الكلام' : 'اعمل حسابك في ثواني'),
        el('label', {}, 'اسم المستخدم'), u,
        mode === 'signup' ? [el('label', {}, 'الاسم'), dn, el('label', {}, 'لونك'),
          el('div', { class: 'colors' }, COLORS.map(c => el('i', { class: c === color ? 'on' : '', style: `background:${c}`, onclick: e => { color = c; e.target.parentNode.querySelectorAll('i').forEach(i => i.classList.remove('on')); e.target.classList.add('on'); } })))] : null,
        el('label', {}, 'كلمة المرور'), p, err, btn,
        el('button', { class: 'link', onclick: () => { mode = mode === 'login' ? 'signup' : 'login'; render(); } }, mode === 'login' ? 'معنديش حساب، سجل' : 'عندي حساب، ادخل'),
        el('div', { class: 'install' },
          el('a', { href: DL.apk, download: 'shilla-android.apk' }, ic('<rect x="6" y="9" width="12" height="10" rx="3"/><path d="M8.6 9 7 5.6M15.4 9 17 5.6M9.8 13h.01M14.2 13h.01"/>'), 'أندرويد'),
          el('button', { onclick: () => downloadSheet('pc') }, ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6"/>'), 'كمبيوتر'),
          el('button', { onclick: () => downloadSheet('ios') }, ic('<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M11 5.4h2"/>'), 'آيفون')),
        el('div', { class: 'foot' }, 'مجاني بالكامل · بدون إعلانات · v1.2.07')))));
  };
  render();
  return root;
}

// ---------- data ----------
async function loadProfiles(ids) {
  const need = [...new Set(ids.filter(i => i && !profiles[i]))];
  if (!need.length) return;
  const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').in('id', need);
  (data || []).forEach(p => profiles[p.id] = p);
}
const blockSig = () => blocks.map(b => b.blocker_id + '>' + b.blocked_id + b.created_at).sort().join('|');
async function loadBlocks() {
  const before = blockSig();
  const { data, error } = await sb.from('blocks').select('blocker_id,blocked_id,created_at');
  if (error) { noV5 = true; blocks = []; return blockSig() !== before; }
  noV5 = false;
  blocks = data || [];
  return blockSig() !== before;
}
async function loadConvs() {
  // كل قراءة بتحاول بالأعمدة الكاملة، ولو العمود مش موجود بترجع للأعمدة الأساسية بدل ما القايمة تفضل فاضية
  let cs = await sb.from('conversations').select('id,is_group,name,created_by,created_at,avatar,about');
  CAP.convExtra = !cs.error;
  if (cs.error) cs = await sb.from('conversations').select('id,is_group,name,created_by,created_at');
  let ms = await sb.from('members').select('conversation_id,user_id,muted,muted_until,last_read_at');
  CAP.memberRead = !ms.error;
  if (ms.error) ms = await sb.from('members').select('conversation_id,user_id,muted');
  let last = await sb.from('messages').select('id,conversation_id,sender_id,body,created_at,kind,file_path,file_name').order('created_at', { ascending: false }).limit(300);
  CAP.msgExtra = !last.error;
  if (last.error) last = await sb.from('messages').select('id,conversation_id,sender_id,body,created_at').order('created_at', { ascending: false }).limit(300);
  const members = ms.data || [];
  await loadProfiles([...new Set(members.map(m => m.user_id).concat((last.data || []).map(m => m.sender_id)))]);
  convs = (cs.data || []).map(c => ({
    ...c,
    members: members.filter(m => m.conversation_id === c.id),
    last: (last.data || []).find(m => m.conversation_id === c.id)
  }));
  convs.sort((a, b) => new Date((b.last || b).created_at) - new Date((a.last || a).created_at));
  if (typeof syncGroupChannels === 'function' && me) syncGroupChannels();
}
const conv = id => convs.find(c => c.id === id);
const other = c => profiles[(c.members.find(m => m.user_id !== me.id) || {}).user_id];
const convName = c => c.is_group ? (c.name || 'جروب') : ((other(c) || {}).display_name || 'مستخدم');
const isMuted = c => { const m = c.members.find(x => x.user_id === me.id) || {}; return !!m.muted || !!(m.muted_until && new Date(m.muted_until) > new Date()); };
async function setMute(ids, ms) {   // ms: null = unmute, 0 = until I turn it on, number = duration
  if (!CAP.memberRead && ms !== null) { toast('الكتم ده مش متاح دلوقتي، جرب تاني'); return false; }
  const patch = !CAP.memberRead ? { muted: ms === 0 } : ms === null ? { muted: false, muted_until: null } : ms === 0 ? { muted: true, muted_until: null } : { muted: false, muted_until: new Date(Date.now() + ms).toISOString() };
  const { data, error } = await sb.from('members').update(patch).eq('user_id', me.id).in('conversation_id', ids).select('conversation_id');
  if (error || !data || !data.length) { toast('الكتم ما اشتغلش، جرب تاني'); return false; }
  await loadConvs(); renderSide(); renderMain(); toast(ms === null ? 'اتفتح الصوت' : 'اتكتم'); return true;
}
function muteSheet(ids, muted) {
  const m = sheet([el('h3', {}, 'كتم الإشعارات والمكالمات'),
    ...[['ساعة', 3600e3], ['8 ساعات', 8 * 3600e3], ['يوم', 24 * 3600e3], ['لحد ما أفتحه', 0]].map(([t, ms]) => el('button', { class: 'btn sec', onclick: async () => { m.remove(); await setMute(ids, ms); } }, '🔕 ' + t)),
    muted ? el('button', { class: 'btn', onclick: async () => { m.remove(); await setMute(ids, null); } }, '🔔 إلغاء الكتم') : null]);
}

// ---------- main UI ----------
function shell() {
  $app.replaceChildren();
  const root = el('div', { class: 'shell' + (activeId ? ' chat' : ''), id: 'shell' });
  const side = el('div', { class: 'side', id: 'side' });
  const main = el('div', { class: 'main', id: 'main' });
  root.append(side, main); $app.append(root);
  renderSide(); renderMain();
}
function renderSide() {
  const side = document.getElementById('side'); if (!side) return;
  const list = el('div', { class: 'list' });
  const q = filter.trim().toLowerCase();
  const items = convs.filter(c => !q || convName(c).toLowerCase().includes(q));
  if (!items.length) list.append(el('div', { class: 'empty' }, el('img', { src: LOGO, alt: '' }), el('div', {}, convs.length ? 'مفيش نتائج' : 'ابدأ محادثة جديدة بزرار «جديد»')));
  items.forEach((c, i) => {
    const o = c.is_group ? null : other(c);
    const blk = !!(o && blockedBy(o.id));
    const row = el('div', { class: 'row' + (c.id === activeId && !selectMode ? ' on' : ''), style: `animation-delay:${Math.min(i, 10) * 30}ms`, onclick: () => selectMode ? toggleSel(c.id) : openConv(c.id) },
      selectMode ? el('div', { class: 'chk' + (selected.has(c.id) ? ' on' : '') }, selected.has(c.id) ? '✓' : '') : null,
      c.is_group ? groupAvatar(c.avatar) : avatarDot(o),
      el('div', { class: 'mid' }, el('b', {}, convName(c), isMuted(c) ? el('span', { class: 'mute' }, '🔕') : null),
        el('small', blk || (o && iBlocked(o.id)) ? { class: 'blkl' } : gActiveCount(c.id) ? { style: 'color:var(--grn)' } : {},
          blk ? '🔒 حظرك' : (o && iBlocked(o.id)) ? '🚫 محظور عندك' : gActiveCount(c.id) ? `📞 مكالمة شغالة (${gActiveCount(c.id)})`
            : c.last ? (c.last.kind === 'call' ? previewText(c.last) : (c.last.sender_id === me.id ? 'أنت: ' : (c.is_group && profiles[c.last.sender_id] ? profiles[c.last.sender_id].display_name + ': ' : '')) + previewText(c.last)) : 'ابدأ المحادثة')),
      c.last ? el('span', { class: 't' }, fmtTime(c.last.created_at)) : null);
    list.append(row);
  });
  side.replaceChildren(
    el('div', { class: 'top' },
      el('div', { onclick: profileSheet, style: 'cursor:pointer' }, avatar(me, 'sm')),
      el('h2', {}, selectMode ? `تم تحديد ${selected.size}` : 'الدردشات'),
      selectMode ? el('button', { class: 'ib', title: 'خروج', onclick: () => { selectMode = false; selected.clear(); renderSide(); } }, '✕')
        : [el('button', { class: 'ib', title: 'تحديد', onclick: () => { selectMode = true; renderSide(); } }, ico('checks', 18)), el('button', { class: 'ib', title: 'جديد', onclick: newSheet }, ico('edit', 18))]),
    selectMode ? el('div', { class: 'bar' },
      el('button', { class: 'btn sec', onclick: () => bulkMute(true) }, '🔕 كتم'),
      el('button', { class: 'btn sec', onclick: () => bulkMute(false) }, '🔔 إلغاء الكتم'),
      el('button', { class: 'btn', style: 'background:var(--red)', onclick: bulkDelete }, '🗑 مسح')) :
      el('div', { class: 'search' }, el('input', { type: 'search', placeholder: 'بحث...', value: filter, oninput: e => { filter = e.target.value; const pos = e.target.selectionStart; renderSide(); const i = document.querySelector('.search input'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } } })),
    list);
}
function toggleSel(id) { selected.has(id) ? selected.delete(id) : selected.add(id); renderSide(); }
async function bulkMute(v) {
  if (!selected.size) return toast('حدد محادثة الأول');
  const ids = [...selected];
  if (v) { muteSheet(ids, false); return; }
  if (await setMute(ids, null)) { selectMode = false; selected.clear(); renderSide(); }
}
async function bulkDelete() {
  if (!selected.size) return toast('حدد محادثة الأول');
  const ids = [...selected];
  if (!await confirmBox(`مسح ${ids.length} محادثة؟ اللي أنت صاحبها بتتمسح للكل، والباقي بتخرج منه.`, 'مسح')) return;
  for (const id of ids) {
    const c = conv(id);
    if (c && c.created_by === me.id) await sb.from('conversations').delete().eq('id', id);
    else await sb.from('members').delete().eq('conversation_id', id).eq('user_id', me.id);
  }
  if (ids.includes(activeId)) activeId = null;
  selectMode = false; selected.clear(); await loadConvs(); shell();
}
function renderMain() {
  const main = document.getElementById('main'); if (!main) return;
  const sh = document.getElementById('shell'); if (sh) sh.classList.toggle('chat', !!activeId);
  const c = conv(activeId);
  if (!c) { main.replaceChildren(el('div', { class: 'empty' }, el('img', { src: LOGO, alt: '' }), el('div', {}, 'اختار محادثة أو ابدأ واحدة جديدة'))); return; }
  const o = other(c);
  const byThem = o && blockedBy(o.id);
  const byMe = o && iBlocked(o.id);
  const blocked = !!(byThem || byMe);
  const canCall = !c.is_group && !blocked;

  main.replaceChildren(...[
    el('div', { class: 'chead' },
      el('button', { class: 'ib back', onclick: () => { activeId = null; document.getElementById('shell').classList.remove('chat'); renderSide(); renderMain(); } }, ico('back', 19)),
      c.is_group ? groupAvatar(c.avatar, 'sm') : avatar(o, 'sm'),
      el('div', { class: 'mid', id: 'hmid', style: c.is_group ? 'cursor:pointer' : '', onclick: () => c.is_group && membersSheet(c) }, el('b', {}, convName(c)), el('small', { id: 'hsub' }, headSub(c))),
      c.is_group
        ? [el('button', { class: 'ib', title: 'مكالمة جروب صوت', onclick: () => startGroupCall(c, false) }, ico('phone', 19)), el('button', { class: 'ib', title: 'مكالمة جروب فيديو', onclick: () => startGroupCall(c, true) }, ico('video', 19))]
        : [canCall ? el('button', { class: 'ib', title: 'مكالمة صوت', onclick: () => startCall(o, false, c) }, ico('phone', 19)) : null,
           canCall ? el('button', { class: 'ib', title: 'مكالمة فيديو', onclick: () => startCall(o, true, c) }, ico('video', 19)) : null],
      el('button', { class: 'ib hsearch', title: 'بحث', onclick: () => { searchOpen = !searchOpen; chatSearch = ''; renderMain(); } }, ico('search', 19)),
      el('button', { class: 'ib hmute', title: 'كتم', onclick: () => muteSheet([c.id], isMuted(c)) }, ico('bell', 19)),
      el('button', { class: 'ib', title: 'خيارات', onclick: () => convMenu(c) }, ico('more', 19))),
    blocked ? el('div', { class: 'gb red' }, el('span', {}, byThem
      ? `${convName(c)} عملت لك حظر يوم ${fmtDay(byThem.created_at)}، ${fmtTime(byThem.created_at)}. مش هتقدر تبعت رسالة ولا تكلم.`
      : `أنت عامل حظر لـ ${convName(c)}. مش هيقدر يبعتلك ولا يكلمك.`),
      byMe ? el('button', { class: 'btn sec', onclick: () => unblock(o.id) }, 'إلغاء الحظر') : null) : null,
    el('div', { id: 'gbanner' }),
    searchOpen ? el('div', { class: 'search', style: 'padding:10px 14px 0' }, el('input', { type: 'search', placeholder: 'دور في الرسائل...', value: chatSearch, oninput: e => { chatSearch = e.target.value; renderMsgs(c.id); } })) : null,
    el('div', { class: 'msgs', id: 'msgs' }),
    blocked ? el('div', { class: 'comp' }, el('div', { class: 'blockedbar' }, byThem ? 'مش قادر تبعت رسالة' : 'افتح الحظر عشان تبعت رسالة'))
      : el('div', { class: 'comp' },
        replyTo ? el('div', { class: 'repbar' }, el('div', {}, el('b', {}, 'رد على ' + (replyTo.sender_id === me.id ? 'نفسك' : ((profiles[replyTo.sender_id] || {}).display_name || 'رسالة'))), el('span', {}, previewText(replyTo).slice(0, 60))),
          el('button', { class: 'ib', style: 'width:30px;height:30px', onclick: () => { replyTo = null; renderMain(); } }, '✕')) : null,
        el('input', { type: 'file', id: 'fpick', class: 'hidden', multiple: true, onchange: async e => { for (const f of [...e.target.files]) await sendFile(c, f); e.target.value = ''; } }),
        el('input', { type: 'file', id: 'cpick', class: 'hidden', accept: 'image/*,video/*', capture: 'environment', onchange: async e => { for (const f of [...e.target.files]) await sendFile(c, f); e.target.value = ''; } }),
        el('button', { class: 'ib', title: 'ملف', onclick: () => document.getElementById('fpick').click() }, ico('clip', 19)),
        el('button', { class: 'ib', title: 'إيموجي وملصقات', onclick: () => mediaSheet(c) }, ico('smile', 19)),
        el('input', { type: 'text', placeholder: 'اكتب رسالة...', maxlength: '2000', autocomplete: 'off', id: 'mtext' }),
        el('button', { class: 'ib', id: 'micbtn', title: 'تسجيل صوتي', onclick: () => toggleRecord(c) }, ico('mic', 19)),
        el('button', { class: 'ib sendb', onclick: sendText }, ico('send', 19)))].filter(x => x != null));
  const inp = document.getElementById('mtext');
  if (inp) {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') sendText(); });
    inp.addEventListener('input', sendTyping);
  }
  renderMsgs(c.id);
  drawBanner();
  if (rec) buildRecUI();
}
function headSub(c) {
  if (!c.is_group) {
    const o = other(c);
    if (o && blockedBy(o.id)) return 'عملت لك حظر';
    if (o && iBlocked(o.id)) return 'أنت عامل حظر';
    return seenText(o) || ('@' + ((o || {}).username || ''));
  }
  const on = c.members.filter(m => isOnline(profiles[m.user_id]) || m.user_id === me.id).length;
  return `${c.members.length} أعضاء، ${on} متصل`;
}
function convMenu(c) {
  const o = c.is_group ? null : other(c);
  const items = [];
  if (c.is_group) {
    items.push(el('button', { class: 'btn sec', onclick: () => { m.remove(); addMembersSheet(c); } }, '➕ ضيف أعضاء'));
    items.push(el('button', { class: 'btn sec', onclick: () => { m.remove(); membersSheet(c); } }, '👥 الأعضاء'));
    if (c.created_by === me.id) items.push(el('button', { class: 'btn sec', onclick: () => { m.remove(); renameGroup(c); } }, ico('edit', 16), ' غيّر اسم الجروب'));
    items.push(el('button', { class: 'btn sec', onclick: () => { m.remove(); muteSheet([c.id], isMuted(c)); } }, '🔕 كتم'));
  } else if (o) {
    const bm = iBlocked(o.id);
    items.push(bm
      ? el('button', { class: 'btn sec', onclick: () => { m.remove(); unblock(o.id); } }, '✅ إلغاء الحظر')
      : el('button', { class: 'btn sec', style: 'color:var(--red)', onclick: () => { m.remove(); blockUser(o); } }, '🚫 حظر ' + o.display_name));
    items.push(el('button', { class: 'btn sec', onclick: () => { m.remove(); muteSheet([c.id], isMuted(c)); } }, '🔕 كتم'));
  }
  const m = sheet([el('h3', {}, convName(c)), ...items]);
}
function drawBanner() {
  const b = document.getElementById('gbanner'); if (!b) return; b.replaceChildren();
  const c = conv(activeId); if (!c || !c.is_group) return;
  const n = gActiveCount(c.id);
  if (n && !(gcall && gcall.cid === c.id)) b.append(el('div', { class: 'gb' }, el('span', {}, `📞 في مكالمة شغالة في الجروب (${n})`), el('button', { class: 'btn', onclick: () => joinGroupCall(c, false, false) }, 'انضم'), el('button', { class: 'btn sec', onclick: () => joinGroupCall(c, true, false) }, '📹')));
}
async function refreshSeen() {
  const ids = [...new Set(convs.flatMap(c => c.members.map(m => m.user_id)))].filter(i => i !== me.id);
  if (!ids.length) return;
  const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').in('id', ids);
  (data || []).forEach(p => profiles[p.id] = p);
  renderSide(); const h = document.getElementById('hsub'), c = conv(activeId); if (h && c) h.textContent = headSub(c);
}
function membersSheet(c) {
  const list = c.members.map(m => profiles[m.user_id]).filter(Boolean).map(p => el('div', { class: 'row' }, avatarDot(p), el('div', { class: 'mid' }, el('b', {}, p.display_name + (p.id === me.id ? ' (أنت)' : '')), el('small', { style: isOnline(p) || p.id === me.id ? 'color:var(--grn)' : '' }, p.id === me.id ? 'متصل الآن' : seenText(p)))));
  const canEdit = c.created_by === me.id;
  const avPick = el('input', { type: 'file', accept: 'image/*', class: 'hidden', onchange: async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const d = await resizeImage(f, 320); const { error } = await sb.from('conversations').update({ avatar: d }).eq('id', c.id);
      if (error) { CAP.convExtra = false; return toast('صورة الجروب ما اتحفظتش، جرب تاني'); } await loadConvs(); renderSide(); renderMain(); toast('اتحفظت صورة الجروب'); } catch (_) { toast('الصورة مش شغالة'); }
  } });
  const about = el('input', { type: 'text', value: c.about || '', maxlength: '120', placeholder: 'وصف قصير للجروب' });
  const m = sheet([
    el('div', { style: 'display:flex;gap:12px;align-items:center;margin-bottom:10px' }, groupAvatar(c.avatar), el('div', { style: 'flex:1' }, el('h3', { style: 'margin:0' }, convName(c)), el('small', { style: 'color:var(--mut)' }, c.members.length + ' أعضاء'))),
    canEdit ? el('button', { class: 'btn sec', style: 'margin-top:0', onclick: () => avPick.click() }, '🖼 غيّر صورة الجروب') : null, avPick,
    canEdit ? [el('label', {}, 'وصف الجروب'), about, el('button', { class: 'btn sec', onclick: async () => { const { error } = await sb.from('conversations').update({ about: about.value.trim() }).eq('id', c.id); if (error) { CAP.convExtra = false; return toast('وصف الجروب ما اتحفظش، جرب تاني'); } await loadConvs(); m.remove(); toast('اتحفظ'); } }, 'حفظ الوصف')] : (c.about ? el('p', { style: 'color:var(--mut);font-size:13px;margin:0 0 8px' }, c.about) : null),
    ...list,
    el('button', { class: 'btn sec', onclick: () => { m.remove(); addMembersSheet(c); } }, '➕ ضيف أعضاء'),
    canEdit ? el('button', { class: 'btn sec', onclick: () => { m.remove(); renameGroup(c); } }, ico('edit', 16), ' غيّر اسم الجروب') : null,
    el('button', { class: 'btn sec', style: 'color:var(--red)', onclick: async () => { m.remove(); if (await confirmBox('تخرج من الجروب؟', 'خروج')) { await sb.from('members').delete().eq('conversation_id', c.id).eq('user_id', me.id); activeId = null; await loadConvs(); shell(); } } }, '🚪 خروج من الجروب')]);
}
async function openConv(id) {
  activeId = id; replyTo = null; chatSearch = ''; searchOpen = false;
  document.getElementById('shell').classList.add('chat');
  renderSide(); renderMain();
  loadMessages(id).then(() => loadReactions(id)).then(() => { if (activeId === id) renderMsgs(id); });
  openTyping(id); markRead(id);
}
async function markRead(cid) {
  if (!cid || !me) return;
  const c = conv(cid); if (!c) return;
  if (!CAP.memberRead) return;
  const now = new Date().toISOString();
  const { error } = await sb.from('members').update({ last_read_at: now }).eq('conversation_id', cid).eq('user_id', me.id);
  if (error) { CAP.memberRead = false; return; }
  const row = c.members.find(x => x.user_id === me.id); if (row) row.last_read_at = now;
}
function openTyping(cid) {
  if (typeCh) { sb.removeChannel(typeCh); typeCh = null; }
  clearInterval(typeTick);
  Object.keys(peerTyping).forEach(k => delete peerTyping[k]);
  typeCh = sb.channel('type:' + cid).on('broadcast', { event: 't' }, ({ payload }) => {
    if (payload && payload.from !== me.id) peerTyping[payload.from] = Date.now() + 4000;
  }).subscribe();
  typeTick = setInterval(updateTyping, 1200);
}
function sendTyping() { if (typeCh) typeCh.send({ type: 'broadcast', event: 't', payload: { from: me.id } }); }
function updateTyping() {
  const c = conv(activeId); if (!c) return;
  const h = document.getElementById('hsub'); if (!h) return;
  const now = Date.now();
  const who = Object.keys(peerTyping).filter(k => peerTyping[k] > now && c.members.some(m => m.user_id === k));
  if (!who.length) { h.textContent = headSub(c); return; }
  const p = profiles[who[0]];
  h.textContent = c.is_group && p ? p.display_name + ' بيكتب...' : 'بيكتب...';
}

// ---------- messages ----------
function cacheMerge(cid, rows) {
  const arr = msgCache.get(cid) || [];
  const byId = new Map(arr.map(m => [String(m.id), m]));
  rows.forEach(m => byId.set(String(m.id), { ...(byId.get(String(m.id)) || {}), ...m }));
  const out = [...byId.values()].filter(m => !m._tmp).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  msgCache.set(cid, out);
  return out;
}
const allMsgs = cid => [...(msgCache.get(cid) || []), ...(pendMsgs.get(cid) || [])];
async function loadMessages(cid, before) {
  let q = sb.from('messages').select('*').eq('conversation_id', cid).order('created_at', { ascending: false }).limit(60);
  if (before) q = q.lt('created_at', before);
  const { data } = await q;
  if (!data) return;
  cacheMerge(cid, data.slice().reverse());
  if (activeId === cid) renderMsgs(cid);
}
function renderMsgs(cid) {
  const box = document.getElementById('msgs'); if (!box || activeId !== cid) return;
  const near = box.scrollHeight - box.scrollTop - box.clientHeight < 160;
  const c = conv(cid); if (!c) return;
  const q = chatSearch.trim().toLowerCase();
  const arr = allMsgs(cid).filter(m => !hidden.has(String(m.id)) && (!q || String(m.body || '').toLowerCase().includes(q)));
  const kids = [];
  const cached = msgCache.get(cid) || [];
  if (cached.length >= 60) kids.push(el('button', { class: 'more', onclick: async () => { const b = kids[0]; b.textContent = '...'; await loadMessages(cid, cached[0].created_at); } }, 'تحميل رسائل أقدم'));
  lastOwnId = ([...arr].reverse().find(x => x.sender_id === me.id && x.kind !== 'call' && !x._tmp) || {}).id;
  let lastDay = '';
  arr.forEach(m => {
    const d = new Date(m.created_at).toDateString();
    if (d !== lastDay) { lastDay = d; kids.push(el('div', { class: 'day' }, fmtDay(m.created_at))); }
    kids.push(msgNode(m, c));
  });
  if (!arr.length) kids.push(el('div', { class: 'empty' }, el('div', {}, msgCache.has(cid) ? 'ابدأ المحادثة بأول رسالة 👋' : '⏳')));
  box.replaceChildren(...kids);
  if (near || arr.some(m => m._tmp)) box.scrollTop = box.scrollHeight;
}
const urlCache = new Map();
async function signed(path, dl) {
  if (/^https?:\/\//i.test(path)) return path;
  const key = path + (dl ? '|d' : '');
  if (path.startsWith('r2:')) {
    const c0 = urlCache.get(key); if (c0 && c0.exp > Date.now()) return c0.url;
    const { data: { session } } = await sb.auth.getSession();
    if (!session) throw new Error('no session');
    const r = await fetch(cfg.SUPABASE_URL + '/functions/v1/media-url', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + session.access_token, apikey: cfg.SUPABASE_ANON_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ key: path.slice(3), dl: dl || '' })
    });
    if (!r.ok) throw new Error('media ' + r.status);
    const jd = await r.json();
    if (!jd.url) throw new Error('media no url');
    urlCache.set(key, { url: jd.url, exp: Date.now() + Math.min(3300000, (jd.expires || 3600) * 800) });
    return jd.url;
  } const c = urlCache.get(key); if (c && c.exp > Date.now()) return c.url;
  const { data, error } = await sb.storage.from('attachments').createSignedUrl(path, 3600, dl ? { download: dl } : undefined);
  if (error) throw error; urlCache.set(key, { url: data.signedUrl, exp: Date.now() + 3300000 }); return data.signedUrl;
}
function viewer(src) {
  const v = el('div', { class: 'viewer', onclick: () => v.remove() }, el('img', { src, alt: '' }), el('button', { class: 'ib', style: 'position:absolute;top:16px;inset-inline-start:16px' }, '✕'));
  document.body.append(v);
}
let voiceNow = null;
function voicePlayer(m, fail) {
  const a = new Audio(); a.preload = 'metadata';
  const mt = /-(\d+)s\.(webm|m4a|mp4)$/.exec(m.file_name || '');
  let total = mt ? +mt[1] : 0;
  const N = 34, bs = [];
  const wave = el('div', { class: 'vp-wave' }); for (let i = 0; i < N; i++) { const b = el('i'); bs.push(b); wave.append(b); }
  const btn = el('button', { class: 'vp-btn', title: 'تشغيل · Play' }, ico('play', 17));
  const time = el('span', { class: 'vp-time' }, total ? durText(total) : '--:--');
  const setPeaks = pk => pk.forEach((v, i) => { bs[i].style.height = Math.max(3, Math.round(v * 24)) + 'px'; });
  setPeaks(new Array(N).fill(0.1));
  const paint = f => bs.forEach((b, i) => b.classList.toggle('on', (i + 0.5) / N <= f));
  const len = () => total || (isFinite(a.duration) ? a.duration : 0);
  const setIcon = playing => { btn.replaceChildren(ico(playing ? 'pause' : 'play', 17)); btn.title = playing ? 'إيقاف · Pause' : 'تشغيل · Play'; };
  btn.onclick = () => {
    if (!a.src) return;
    if (a.paused) { if (voiceNow && voiceNow !== a) voiceNow.pause(); voiceNow = a; a.play().catch(() => toast('مش قادر يشغّل الصوت')); } else a.pause();
  };
  a.onplay = () => setIcon(true); a.onpause = () => setIcon(false);
  a.onended = () => { setIcon(false); paint(0); time.textContent = durText(len()); a.currentTime = 0; };
  a.ontimeupdate = () => { const L = len(); if (L) { paint(a.currentTime / L); time.textContent = durText(a.paused && a.currentTime === 0 ? L : a.currentTime); } };
  wave.onclick = e => {
    const L = len(); if (!L) return; const r = wave.getBoundingClientRect();
    const rtl = getComputedStyle(wave).direction === 'rtl';
    const f = Math.min(1, Math.max(0, (rtl ? r.right - e.clientX : e.clientX - r.left) / r.width)); a.currentTime = f * L; paint(f);
  };
  signed(m.file_path).then(async u => {
    a.src = u;
    try {
      const ab = await (await fetch(u)).arrayBuffer(); const ac = new (window.AudioContext || window.webkitAudioContext)();
      const dec = await ac.decodeAudioData(ab); try { ac.close(); } catch (_) {}
      if (!total) { total = Math.round(dec.duration); time.textContent = durText(total); }
      const ch = dec.getChannelData(0), step = Math.max(1, Math.floor(ch.length / N)), pk = [];
      for (let i = 0; i < N; i++) { let mx = 0; for (let k = i * step; k < Math.min(ch.length, (i + 1) * step); k += 8) mx = Math.max(mx, Math.abs(ch[k])); pk.push(mx); }
      const top = Math.max(...pk, 0.001); setPeaks(pk.map(v => 0.12 + 0.88 * v / top));
    } catch (_) {}
  }).catch(fail);
  return el('div', { class: 'vp' }, btn, wave, time);
}
function attachNode(m) {
  const box = el('div', { class: 'att' });
  const fail = () => box.replaceChildren('⚠️ الملف مش متاح');
  if (m.kind === 'image') {
    const img = el('img', { class: 'aimg', alt: '' });
    img.onload = () => { const b = document.getElementById('msgs'); if (b && b.scrollHeight - b.scrollTop - b.clientHeight < 500) b.scrollTop = b.scrollHeight; };
    signed(m.file_path).then(u => { img.src = u; }).catch(fail); img.onclick = () => img.src && viewer(img.src); box.append(img);
  } else if (m.kind === 'video') {
    const v = el('video', { class: 'avid', controls: true, loop: true, autoplay: true, muted: true, preload: 'metadata', playsinline: true });
    const snd = el('button', { class: 'sndb', title: 'صوت', onclick: e => { v.muted = !v.muted; e.target.textContent = v.muted ? '🔇' : '🔊'; } }, '🔇');
    signed(m.file_path).then(u => { v.src = u; }).catch(fail); box.append(el('div', { class: 'vidwrap' }, v, snd));
  } else if (m.kind === 'audio') {
    box.append(voicePlayer(m, fail));
  } else {
    box.append(el('button', { class: 'afile', onclick: async () => { try { const u = await signed(m.file_path, m.file_name || 'file'); const a = document.createElement('a'); a.href = u; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); } catch (_) { toast('الملف مش متاح'); } } },
      el('span', { class: 'fi' }, '📄'), el('span', { class: 'fn' }, m.file_name || 'ملف', el('small', {}, fmtSize(m.file_size)))));
  }
  return box;
}
let lastOwnId = null;
function rcState(m, c) {
  if (!c || !c.members) return 'sent';
  const others = c.members.filter(x => x.user_id !== me.id);
  if (!others.length) return 'sent';
  if (others.every(x => x.last_read_at && new Date(x.last_read_at) >= new Date(m.created_at))) return 'read';
  if (others.some(x => isOnline(profiles[x.user_id]))) return 'dlv';
  return 'sent';
}
const RC = { sent: ['سنت', 'Sent', 'check1'], dlv: ['وصلت', 'Delivered', 'check2'], read: ['اتشافت', 'Read', 'check2'] };
function rcNode(m, c) {
  const st = rcState(m, c), r = RC[st];
  const kids = [el('span', { class: 'rci', title: r[0] + ' · ' + r[1] }, ico(r[2], 15))];
  if (m.id === lastOwnId) {
    kids.push(el('span', { class: 'rcl' }, r[0] + ' · ' + r[1]));
    if (st === 'read' && c && !c.is_group) { const o = c.members.find(x => x.user_id !== me.id); const p = o && profiles[o.user_id]; if (p) kids.push(avatar(p, 'xs')); }
  }
  return el('span', { class: 'rc ' + st }, kids);
}
function replyQuote(m, c) {
  const src = allMsgs(m.conversation_id).find(x => String(x.id) === String(m.reply_to));
  if (!src) return null;
  const p = profiles[src.sender_id];
  return el('div', { class: 'quote' }, el('b', {}, src.sender_id === me.id ? 'أنت' : (p ? p.display_name : 'رسالة')), el('span', {}, previewText(src).slice(0, 70)));
}
function reactRow(rs) {
  const counts = {};
  rs.forEach(r => { counts[r.emoji] = (counts[r.emoji] || 0) + 1; });
  const mineEmoji = (rs.find(r => r.user_id === me.id) || {}).emoji;
  return el('div', { class: 'reacts' }, Object.entries(counts).map(([e, n]) => el('span', { class: 'react' + (e === mineEmoji ? ' on' : '') }, e + (n > 1 ? n : ''))));
}
function bindMsgActions(node, m, c) {
  let t = null;
  node.addEventListener('pointerdown', () => { t = setTimeout(() => { t = null; openMsgActions(m, c); }, 480); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => node.addEventListener(ev, () => { if (t) { clearTimeout(t); t = null; } }));
  node.addEventListener('contextmenu', e => { e.preventDefault(); openMsgActions(m, c); });
}
function msgNode(m, c) {
  const mine = m.sender_id === me.id, p = profiles[m.sender_id];
  if (m.kind === 'call') return el('div', { class: 'callmsg', 'data-id': m.id }, el('span', {}, m.body), el('time', {}, fmtTime(m.created_at)));
  const rs = reactions.get(String(m.id)) || [];
  const stk = m.kind === 'sticker' ? stickerName(m.body) : null;
  if (stk) {
    const b2 = el('div', { class: 'm sticker-msg' + (mine ? ' me' : '') }, el('img', { class: 'sticker', src: 'gifs/' + stk + '.gif', alt: '' }), el('time', {}, fmtTime(m.created_at)));
    const w2 = el('div', { class: 'mrow' + (mine ? ' me' : ''), 'data-id': m.id }, b2, rs.length ? reactRow(rs) : null);
    bindMsgActions(w2, m, c);
    return w2;
  }
  const bubble = el('div', { class: 'm' + (mine ? ' me' : '') + (m.file_path ? ' media' : '') + (m._tmp ? ' pend' : '') },
    !mine && c && c.is_group ? el('div', { class: 'who', style: `color:${safeColor(p && p.color)}` }, p ? p.display_name : '') : null,
    m.reply_to ? replyQuote(m, c) : null,
    m.file_path ? attachNode(m) : m.body,
    m.file_path && m.body && m.body !== m.file_name ? el('div', {}, m.body) : null,
    el('time', {}, m._tmp ? (m._up != null ? `⏳ ${m._up}%` : '⏳') : [mine ? rcNode(m, c) : null, ' ', fmtTime(m.created_at)]));
  const wrap = el('div', { class: 'mrow' + (mine ? ' me' : ''), 'data-id': m.id }, bubble, rs.length ? reactRow(rs) : null);
  bindMsgActions(wrap, m, c);
  return wrap;
}
async function openMsgActions(m, c) {
  if (m._tmp) return;
  const EMO = ['❤️', '😂', '👍', '😮', '😢', '🔥'];
  const close = () => box.remove();
  const box = sheet([
    el('div', { class: 'erow' }, EMO.map(e => el('button', { class: 'emo', onclick: async () => { close(); await reactTo(m, e); } }, e))),
    el('button', { class: 'btn sec', onclick: () => { close(); setReply(m); } }, '↩️ رد'),
    el('button', { class: 'btn sec', onclick: () => { close(); forwardSheet(m); } }, '↗️ توجيه'),
    el('button', { class: 'btn sec', onclick: async () => { close(); try { await navigator.clipboard.writeText(m.body || ''); toast('اتنقل'); } catch (_) { toast('مش قادر أنسخ'); } } }, '📋 نسخ'),
    m.sender_id === me.id ? el('button', { class: 'btn sec', style: 'color:var(--red)', onclick: async () => { close(); await deleteMsg(m, true); } }, '🗑 مسح للكل') : null,
    el('button', { class: 'btn sec', onclick: async () => { close(); await deleteMsg(m, false); } }, '🙈 مسح عندي'),
    el('button', { class: 'btn sec', onclick: close }, 'إلغاء')]);
}
async function reactTo(m, emoji) {
  const mine = (reactions.get(String(m.id)) || []).find(r => r.user_id === me.id);
  const { error } = (mine && mine.emoji === emoji)
    ? await sb.from('reactions').delete().eq('message_id', m.id).eq('user_id', me.id)
    : await sb.from('reactions').upsert({ message_id: m.id, user_id: me.id, emoji });
  if (error) { CAP.reactions = false; toast('التفاعل ما اشتغلش، جرب تاني'); return; }
  await loadReactions(m.conversation_id);
  renderMsgs(activeId);
}
async function loadReactions(cid) {
  if (!cid) return;
  const { data, error } = await sb.from('reactions').select('message_id,user_id,emoji,messages!inner(conversation_id)').eq('messages.conversation_id', cid);
  CAP.reactions = !error;
  if (error || !data) return;
  const ids = new Set(allMsgs(cid).map(m => String(m.id)));
  [...reactions.keys()].forEach(k => { if (ids.has(k)) reactions.delete(k); });
  data.forEach(r => { const k = String(r.message_id); const a = reactions.get(k) || []; a.push({ user_id: r.user_id, emoji: r.emoji }); reactions.set(k, a); });
}
async function deleteMsg(m, everyone) {
  if (everyone) {
    const { error } = await sb.from('messages').delete().eq('id', m.id).eq('sender_id', me.id);
    if (error) return toast('المسح ما اشتغلش');
    const arr = (msgCache.get(m.conversation_id) || []).filter(x => String(x.id) !== String(m.id));
    msgCache.set(m.conversation_id, arr);
  } else {
    hidden.add(String(m.id));
    try { localStorage.setItem('sila_hidden', JSON.stringify([...hidden])); } catch (_) {}
  }
  renderMsgs(activeId);
}
function setReply(m) { replyTo = m; renderMain(); setTimeout(() => { const i = document.getElementById('mtext'); if (i) i.focus(); }, 60); }
function forwardSheet(m) {
  const rows = convs.map(c => el('div', { class: 'row', onclick: async () => {
    const payload = { conversation_id: c.id, body: (m.body || '').slice(0, 2000), kind: m.kind || 'text' };
    if (m.file_path) { payload.file_path = m.file_path; payload.file_name = m.file_name; payload.file_size = m.file_size; payload.mime = m.mime; }
    const { error } = await sb.from('messages').insert(payload);
    box.remove();
    toast(error ? 'التوجيه فشل' : 'اتوجه لـ ' + convName(c));
  } }, c.is_group ? groupAvatar(c.avatar, 'sm') : avatar(other(c), 'sm'), el('div', { class: 'mid' }, el('b', {}, convName(c)))));
  const box = sheet([el('h3', {}, 'توجيه الرسالة'), ...rows]);
}
async function compressImage(file) {
  const bmp = await createImageBitmap(file); const r = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * r); c.height = Math.round(bmp.height * r); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const b = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.82)); return b && b.size < file.size ? new File([b], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : file;
}
async function sendText() {
  const inp = document.getElementById('mtext'); if (!inp) return;
  const c = conv(activeId); if (!c) return;
  const t = inp.value.trim(); if (!t) return;
  const o = c.is_group ? null : other(c);
  if (o && anyBlock(o.id)) return toast('مش قادر تبعت رسالة');
  inp.value = '';
  const tmp = { id: 'tmp-' + uid(), _tmp: true, sender_id: me.id, body: t, created_at: new Date().toISOString(), kind: 'text', reply_to: replyTo ? replyTo.id : null };
  const p = pendMsgs.get(c.id) || []; p.push(tmp); pendMsgs.set(c.id, p); renderMsgs(c.id);
  const payload = { conversation_id: c.id, body: t };
  if (replyTo) payload.reply_to = replyTo.id;
  replyTo = null;
  let sent = await sb.from('messages').insert(payload).select('*').single();
  if (sent.error && payload.reply_to) { delete payload.reply_to; sent = await sb.from('messages').insert(payload).select('*').single(); if (!sent.error) toast('الرد ما اشتغلش، جرب تاني'); }
  const { data, error } = sent;
  const p2 = (pendMsgs.get(c.id) || []).filter(x => x.id !== tmp.id); pendMsgs.set(c.id, p2);
  if (error) { toast('الرسالة ما اتبعتتش'); inp.value = t; renderMsgs(c.id); return; }
  if (data) { cacheMerge(c.id, [data]); const cc = conv(c.id); if (cc) cc.last = data; }
  renderMsgs(c.id); renderSide();
}
function b64(s) { return btoa(unescape(encodeURIComponent(s))); }
async function tusUpload(cid, file, onProgress) {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) throw new Error('no session');
  const token = session.access_token;
  const objectName = `${cid}/${uid()}${((file.name || '').match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0]}`;
  const md = [['bucketName', 'attachments'], ['objectName', objectName], ['contentType', file.type || 'application/octet-stream'], ['cacheControl', '3600']]
    .map(([k, v]) => `${k} ${b64(v)}`).join(',');
  const base = cfg.SUPABASE_URL + '/storage/v1/upload/resumable';
  const init = await fetch(base, {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token, apikey: cfg.SUPABASE_ANON_KEY, 'tus-resumable': '1.0.0', 'upload-length': String(file.size), 'upload-metadata': md, 'x-upsert': 'false' }
  });
  if (!init.ok) throw new Error('tus init ' + init.status);
  const loc = init.headers.get('location');
  if (!loc) throw new Error('tus no location');
  const url = /^https?:/i.test(loc) ? loc : new URL(loc, cfg.SUPABASE_URL).toString();
  const CHUNK = 6 * 1024 * 1024;
  let off = 0;
  while (off < file.size) {
    const chunk = file.slice(off, Math.min(off + CHUNK, file.size));
    const start = off;
    off = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PATCH', url, true);
      xhr.setRequestHeader('authorization', 'Bearer ' + token);
      xhr.setRequestHeader('apikey', cfg.SUPABASE_ANON_KEY);
      xhr.setRequestHeader('tus-resumable', '1.0.0');
      xhr.setRequestHeader('upload-offset', String(start));
      xhr.setRequestHeader('content-type', 'application/octet-stream');
      xhr.upload.onprogress = e => onProgress && onProgress(Math.min(file.size, start + e.loaded));
      xhr.onload = () => {
        const o = Number(xhr.getResponseHeader('upload-offset'));
        if (xhr.status >= 200 && xhr.status < 300 && !isNaN(o)) resolve(o); else reject(new Error('tus ' + xhr.status));
      };
      xhr.onerror = () => reject(new Error('tus net'));
      xhr.send(chunk);
    });
    onProgress && onProgress(off);
  }
  return objectName;
}
async function r2Upload(cid, file, onProgress) {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) throw new Error('no session');
  try { console.error('r2 req', cid, file && file.name, file && file.type, file && file.size, typeof file); } catch (_) {}
  const r = await fetch(cfg.SUPABASE_URL + '/functions/v1/upload-url', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + session.access_token, apikey: cfg.SUPABASE_ANON_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ cid, name: file.name || 'file', type: file.type || 'application/octet-stream', size: file.size })
  });
  const jd = await r.json().catch(() => ({}));
  if (!r.ok || !jd.upload_url) { const err = new Error('r2 ' + (jd.code || r.status)); err.code = jd.code || ('http' + r.status); throw err; }
  await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', jd.upload_url, true);
    xhr.setRequestHeader('content-type', file.type || 'application/octet-stream');
    xhr.upload.onprogress = e => onProgress && onProgress(Math.min(file.size, e.loaded));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error('put ' + xhr.status)));
    xhr.onerror = () => reject(new Error('put net'));
    xhr.send(file);
  });
  if (jd.key) return 'r2:' + jd.key;
  throw new Error('no key');
}
async function sendFile(c, file, forceKind) {
  if (!file) return;
  if (file.size > MAX_FILE) return toast('الملف أكبر من ٢٠٠ ميجا، جرب ملف أصغر');
  const o = c.is_group ? null : other(c);
  if (o && anyBlock(o.id)) return toast('مش قادر تبعت — في حظر');
  let f = file;
  const isHeic = /heic|heif/i.test(file.type + ' ' + file.name);
  const kind = forceKind || (/^image\//i.test(file.type) && !isHeic ? 'image' : /^video\//i.test(file.type) ? 'video' : 'file');
  if (kind === 'image' && !/gif/i.test(file.type) && file.size > 1.5 * 1048576) { try { f = await compressImage(file); } catch (_) {} }
  const tmp = { id: 'tmp-' + uid(), _tmp: true, sender_id: me.id, body: (file.name || 'ملف').slice(0, 200), created_at: new Date().toISOString(), kind, file_name: (file.name || 'ملف').slice(0, 200), file_size: f.size, _up: 0 };
  const p = pendMsgs.get(c.id) || []; p.push(tmp); pendMsgs.set(c.id, p); renderMsgs(c.id);
  const upd = n => { tmp._up = Math.round(n / f.size * 100); const node = document.querySelector(`[data-id="${tmp.id}"] time`); if (node) node.textContent = `⏳ ${tmp._up}%`; };
  const drop = () => { const p2 = (pendMsgs.get(c.id) || []).filter(x => x.id !== tmp.id); pendMsgs.set(c.id, p2); renderMsgs(c.id); };
  let path = null;
  try {
    path = await r2Upload(c.id, f, upd);
  } catch (e) {
    const code = String((e && e.code) || '');
    try { window.__r2err = code + ' | ' + String((e && (e.message || e)) || ''); console.error('r2 upload failed:', window.__r2err); } catch (_) {}
    if (code === 'quota') { drop(); return toast('مساحة الملفات على الموقع خلصت، جرب ملف أصغر أو امسح ملفات قديمة'); }
    if (code === 'too_big') { drop(); return toast('الملف أكبر من ٢٠٠ ميجا، جرب ملف أصغر'); }
    try {
      if (f.size > 6 * 1048576) { try { path = await tusUpload(c.id, f, upd); } catch (_) { path = null; } }
      if (!path) {
        const ext = ((f.name || '').match(/\.[A-Za-z0-9]{1,8}$/) || [''])[0];
        path = `${c.id}/${uid()}${ext}`;
        const { error } = await sb.storage.from('attachments').upload(path, f, { contentType: f.type || 'application/octet-stream', upsert: false });
        if (error) throw error;
      }
    } catch (e2) {
      drop();
      const msg = String((e2 && (e2.message || e2.error || e2.statusCode)) || '');
      if (/storage_full|exceeded|too large|payload/i.test(msg)) return toast('مساحة الملفات قربت تخلص، جرب ملف أصغر');
      return toast('الملف ما اترفعش، جرب تاني');
    }
  }
  const { data, error: e2 } = await sb.from('messages').insert({ conversation_id: c.id, body: (file.name || 'ملف').slice(0, 200), kind, file_path: path, file_name: (file.name || 'ملف').slice(0, 200), file_size: f.size, mime: (f.type || '').slice(0, 100) }).select('*').single();
  const p2 = (pendMsgs.get(c.id) || []).filter(x => x.id !== tmp.id); pendMsgs.set(c.id, p2);
  if (e2) { toast('الملف اترفع بس الرسالة ما اتبعتتش'); renderMsgs(c.id); return; }
  if (data) { cacheMerge(c.id, [data]); const cc = conv(c.id); if (cc) cc.last = data; }
  renderMsgs(c.id); renderSide();
}

// ---------- profile ----------
function resizeImage(file, size) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
      const s = Math.min(img.width, img.height); x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.82)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); }; img.src = url;
  });
}
function profileSheet() {
  let color = me.color, avatarData = me.avatar;
  const dn = el('input', { type: 'text', value: me.display_name, maxlength: '40' });
  const prev = el('div', {}, avatar(me));
  const file = el('input', { type: 'file', accept: 'image/*', class: 'hidden', onchange: async e => {
    const f = e.target.files[0]; if (!f) return;
    try { avatarData = await resizeImage(f, 320); prev.replaceChildren(avatar({ ...me, avatar: avatarData, color })); toast('اتظبطت، اضغط حفظ'); } catch (_) { toast('الصورة مش شغالة، جرب صورة تانية'); } } });
  const m = sheet([el('h3', {}, 'ملفي'),
    el('div', { style: 'display:flex;gap:12px;align-items:center' }, prev, el('div', { style: 'display:flex;flex-direction:column;gap:6px' },
      el('button', { class: 'btn sec', style: 'margin:0', onclick: () => file.click() }, 'غيّر الصورة'),
      avatarData ? el('button', { class: 'btn sec', style: 'margin:0', onclick: () => { avatarData = null; prev.replaceChildren(avatar({ ...me, avatar: null, color })); } }, 'مسح الصورة') : null), file),
    el('label', {}, 'الاسم اللي يظهر للناس'), dn,
    el('label', {}, 'اللون'),
    el('div', { class: 'colors' }, COLORS.map(c => el('i', { class: c === color ? 'on' : '', style: `background:${c}`, onclick: e => { color = c; e.target.parentNode.querySelectorAll('i').forEach(i => i.classList.remove('on')); e.target.classList.add('on'); prev.replaceChildren(avatar({ ...me, avatar: avatarData, color })); } }))),
    el('button', { class: 'btn', onclick: async () => {
      const name = dn.value.trim() || me.username;
      const { error } = await sb.from('profiles').update({ display_name: name, color, avatar: avatarData }).eq('id', me.id);
      if (error) return toast('حصل خطأ');
      me = { ...me, display_name: name, color, avatar: avatarData }; profiles[me.id] = me; m.remove(); renderSide(); renderMain(); toast('اتحفظ');
    } }, 'حفظ'),
    el('button', { class: 'btn sec', onclick: () => { m.remove(); downloadSheet('android'); } }, '⬇️ حمّل التطبيق على جهازك'),
    el('button', { class: 'btn sec', onclick: () => { m.remove(); blockedListSheet(); } }, 'المحظورين'),
    el('button', { class: 'btn sec', id: 'pushToggle', onclick: async () => {
      const on = await pushState();
      if (on) { await pushUnsubscribe(); toast('الإشعارات اتوقفت'); }
      else { const ok = await pushSubscribe(false); toast(ok ? 'الإشعارات اتفعّلت' : 'المتصفح رفض الإشعارات'); }
      const b = document.getElementById('pushToggle'); if (b) b.textContent = (await pushState()) ? '🔕 إيقاف الإشعارات' : '🔔 تفعيل الإشعارات';
    } }, '🔔 الإشعارات'),
    installRow(),
    el('button', { class: 'btn sec', onclick: async () => { m.remove(); await sb.auth.signOut(); } }, 'تسجيل خروج')]);
  pushState().then(on => { const b = document.getElementById('pushToggle'); if (b) b.textContent = on ? '🔕 إيقاف الإشعارات' : '🔔 تفعيل الإشعارات'; });
}
function blockedListSheet() {
  const mine = blocks.filter(b => b.blocker_id === me.id);
  const rows = mine.map(b => {
    const p = profiles[b.blocked_id] || { display_name: 'مستخدم' };
    return el('div', { class: 'row' }, avatar(p), el('div', { class: 'mid' }, el('b', {}, p.display_name), el('small', {}, 'من ' + fmtDay(b.created_at))),
      el('button', { class: 'btn sec', style: 'width:auto;margin:0;padding:8px 12px', onclick: async () => { await unblock(b.blocked_id); m.remove(); blockedListSheet(); } }, 'إلغاء الحظر'));
  });
  const m = sheet([el('h3', {}, 'المحظورين'), ...(rows.length ? rows : [el('div', { class: 'empty' }, 'مفيش حد محظور')])]);
}
async function blockUser(p) {
  if (!await confirmBox(`تحظر ${p.display_name}؟ مش هيقدر يبعتلك ولا يكلمك، وصورته هتتشال من عنده.`, 'حظر')) return;
  const { error } = await sb.from('blocks').insert({ blocker_id: me.id, blocked_id: p.id });
  if (error) return toast('الحظر ما اشتغلش، جرب تاني');
  await loadBlocks(); renderSide(); renderMain(); toast('اتحظر');
}
async function unblock(id) {
  const { error } = await sb.from('blocks').delete().eq('blocker_id', me.id).eq('blocked_id', id);
  if (error) return toast('حصل خطأ');
  await loadBlocks(); renderSide(); renderMain(); toast('اتفك الحظر');
}

// ---------- new chat / group ----------
function userRow(p, onclick) {
  return el('div', { class: 'row', onclick }, avatar(p), el('div', { class: 'mid' }, el('b', {}, p.display_name), el('small', {}, '@' + p.username)));
}
function newSheet() {
  const res = el('div', {});
  const q = el('input', { type: 'search', placeholder: 'دور على اسم مستخدم...', autocapitalize: 'none' });
  let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(async () => {
    const s = q.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    res.replaceChildren(); if (s.length < 2) return;
    const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').ilike('username', s + '%').neq('id', me.id).limit(15);
    const list = (data || []).filter(p => !hiddenUser(p.id));
    list.forEach(p => { profiles[p.id] = p; res.append(userRow(p, async () => {
      const { data: cid, error } = await sb.rpc('start_dm', { other: p.id }); if (error) return toast('حصل خطأ');
      m.remove(); await loadConvs(); await openConv(cid); })); });
    if (!list.length) res.append(el('div', { class: 'empty' }, 'مفيش حد بالاسم ده'));
  }, 250); });
  const m = sheet([el('h3', {}, 'محادثة جديدة'), q, res, el('button', { class: 'btn sec', onclick: () => { m.remove(); groupSheet(); } }, '👥 جروب جديد')]);
}
function groupSheet() {
  const picked = new Map();
  const name = el('input', { type: 'text', placeholder: 'اسم الجروب', maxlength: '60' });
  const q = el('input', { type: 'search', placeholder: 'ضيف أعضاء بالاسم...', autocapitalize: 'none' });
  const res = el('div', {}), chips = el('div', { style: 'color:var(--mut);margin:8px 4px;min-height:20px;font-size:13px' });
  const drawChips = () => chips.textContent = picked.size ? 'الأعضاء: ' + [...picked.values()].map(p => p.display_name).join('، ') : 'لسه ما ضفتش حد';
  drawChips(); let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(async () => {
    const s = q.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''); res.replaceChildren(); if (s.length < 2) return;
    const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').ilike('username', s + '%').neq('id', me.id).limit(15);
    (data || []).filter(p => !hiddenUser(p.id)).forEach(p => { profiles[p.id] = p; res.append(userRow(p, () => { picked.set(p.id, p); drawChips(); toast('اتضاف ' + p.display_name); })); });
  }, 250); });
  const m = sheet([el('h3', {}, 'جروب جديد'), name, el('div', { style: 'height:8px' }), q, chips, res,
    el('button', { class: 'btn', onclick: async () => {
      if (!name.value.trim()) return toast('اكتب اسم الجروب'); if (!picked.size) return toast('ضيف عضو واحد على الأقل');
      const { data: cid, error } = await sb.rpc('create_group', { gname: name.value.trim(), ids: [...picked.keys()] });
      if (error) return toast('حصل خطأ'); m.remove(); await loadConvs(); await openConv(cid); } }, 'إنشاء')]);
}
function addMembersSheet(c) {
  const picked = new Map();
  const inGroup = new Set(c.members.map(m => m.user_id));
  const q = el('input', { type: 'search', placeholder: 'دور بالاسم وضيفه...', autocapitalize: 'none' });
  const res = el('div', {});
  const chips = el('div', { style: 'color:var(--mut);margin:8px 4px;min-height:20px;font-size:13px' }, 'لسه ما اخترتش حد');
  const drawChips = () => chips.textContent = picked.size ? 'هيضاف: ' + [...picked.values()].map(p => p.display_name).join('، ') : 'لسه ما اخترتش حد';
  let t;
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(async () => {
    const s = q.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''); res.replaceChildren(); if (s.length < 2) return;
    const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').ilike('username', s + '%').neq('id', me.id).limit(15);
    const list = (data || []).filter(p => !inGroup.has(p.id) && !hiddenUser(p.id));
    list.forEach(p => { profiles[p.id] = p; res.append(userRow(p, () => { picked.set(p.id, p); drawChips(); })); });
    if (!list.length) res.append(el('div', { class: 'empty' }, 'مفيش حد بالاسم ده'));
  }, 250); });
  const m = sheet([el('h3', {}, 'ضيف أعضاء لـ ' + convName(c)), q, chips, res,
    el('button', { class: 'btn', onclick: async () => {
      if (!picked.size) return toast('اختار حد الأول');
      const { data: n, error } = await sb.rpc('add_members', { cid: c.id, ids: [...picked.keys()] });
      if (error) return toast('حصل خطأ، جرب تاني');
      m.remove(); await loadConvs(); renderSide(); renderMain(); toast('اتضافوا' + (n ? ` (${n})` : ''));
    } }, 'ضيف')]);
}
function renameGroup(c) {
  const inp = el('input', { type: 'text', value: c.name || '', maxlength: '60' });
  const m = sheet([el('h3', {}, 'اسم الجروب'), inp, el('button', { class: 'btn', onclick: async () => {
    const v = inp.value.trim(); if (!v) return toast('اكتب اسم');
    const { error } = await sb.from('conversations').update({ name: v }).eq('id', c.id);
    if (error) return toast('حصل خطأ');
    m.remove(); await loadConvs(); renderSide(); renderMain(); toast('اتغير');
  } }, 'حفظ')]);
}

// ---------- voice notes ----------
let recPaused = false, recAcc = 0, recSeg = 0, recTimer = null, recCancel = false, recUI = null, recLv = new Array(36).fill(0.05);
const recElapsed = () => recAcc + (recPaused ? 0 : Date.now() - recSeg);
function buildRecUI() {
  const comp = document.querySelector('.comp'); if (!comp || !rec) return;
  const old = comp.querySelector('.recbar'); if (old) old.remove();
  comp.classList.add('recording');
  const wave = el('div', { class: 'rwave' }); const bars = recLv.map(() => el('i')); wave.append(...bars);
  const time = el('span', { class: 'rtime' }, '00:00');
  const stt = el('span', { class: 'rstate' }, 'بيسجّل · Recording');
  const bPause = el('button', { class: 'ib', onclick: togglePauseRec }, ico('pause', 19));
  const bar = el('div', { class: 'recbar' },
    el('button', { class: 'ib', title: 'إلغاء · Cancel', onclick: () => { recCancel = true; rec.stop(); } }, ico('trash', 19)),
    el('div', { class: 'rmid' }, el('span', { class: 'rdot' }), time, wave, stt),
    bPause,
    el('button', { class: 'ib sendb', title: 'إرسال · Send', onclick: () => rec.stop() }, ico('send', 19)));
  comp.append(bar);
  recUI = { bar, bars, time, stt, bPause };
  paintRecUI();
}
function paintRecUI() {
  if (!recUI) return;
  recUI.bar.classList.toggle('paused', recPaused);
  recUI.stt.textContent = recPaused ? 'متوقف مؤقتاً · Paused' : 'بيسجّل · Recording';
  recUI.bPause.title = recPaused ? 'كمّل التسجيل · Resume' : 'إيقاف مؤقت · Pause';
  recUI.bPause.replaceChildren(ico(recPaused ? 'mic' : 'pause', 19));
}
function togglePauseRec() {
  if (!rec) return;
  if (recPaused) { rec.resume(); recSeg = Date.now(); recPaused = false; }
  else { rec.pause(); recAcc += Date.now() - recSeg; recPaused = true; }
  paintRecUI();
}
async function toggleRecord(c) {
  if (rec) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) return toast('الجهاز ده مش بيسجل صوت');
  let st;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, sampleRate: { ideal: 48000 }, echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); } catch (_) { return toast('لازم تسمح بالميكروفون'); }
  const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
  const rOpt = { audioBitsPerSecond: 64000 };
  rec = mime ? new MediaRecorder(st, { mimeType: mime, ...rOpt }) : new MediaRecorder(st, rOpt);
  recChunks = []; recAcc = 0; recSeg = Date.now(); recPaused = false; recCancel = false; recStart = Date.now();
  let ac = null, an = null, buf = null;
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(st).connect(an); buf = new Uint8Array(an.fftSize); } catch (_) { ac = null; }
  rec.ondataavailable = e => { if (e.data.size) recChunks.push(e.data); };
  rec.onstop = async () => {
    const dur = recElapsed();
    clearInterval(recTimer); st.getTracks().forEach(t => t.stop()); if (ac) { try { ac.close(); } catch (_) {} }
    const type = rec.mimeType || 'audio/webm';
    const blob = new Blob(recChunks, { type });
    const cancelled = recCancel;
    rec = null; recPaused = false; recUI = null;
    const comp = document.querySelector('.comp'); if (comp) { comp.classList.remove('recording'); const b = comp.querySelector('.recbar'); if (b) b.remove(); }
    if (cancelled || dur < 700) return;
    const ext = type.includes('mp4') ? '.m4a' : '.webm';
    await sendFile(c, new File([blob], 'رسالة صوتية-' + Math.max(1, Math.round(dur / 1000)) + 's' + ext, { type }), 'audio');
  };
  rec.start(250);
  buildRecUI();
  recTimer = setInterval(() => {
    if (!recUI) return;
    recUI.time.textContent = durText(recElapsed() / 1000);
    if (!recPaused && an) { an.getByteTimeDomainData(buf); let mx = 0; for (const v of buf) mx = Math.max(mx, Math.abs(v - 128)); recLv.push(Math.min(1, mx / 90)); recLv.shift(); }
    recUI.bars.forEach((b, i) => { b.style.height = Math.max(3, Math.round(recLv[i] * 22)) + 'px'; });
  }, 90);
}
const EMOJIS = '😀 😁 😂 🤣 😊 😍 😘 😎 🤔 😅 😭 😡 👍 👏 🙏 💪 ❤️ 🔥 ✨ 🎉 😴 🤝 👀 💯 🌙 ☕ 🍕 ⚽ 🎮 📚 🥰 😇 🤗 😂 👌 ✌️ 🤙 🫶 💛 🖤 ⭐️ 🌟 💫 🎈 🎁 🍀 🌹 ☀️ 🌈'.split(' ');
async function sendSticker(c, name) {
  const { data, error } = await sb.from('messages').insert({ conversation_id: c.id, body: 'gif:' + name, kind: 'sticker' }).select('*').single();
  if (error) return toast('الملصقات مش متاحة دلوقتي');
  if (data) { cacheMerge(c.id, [data]); const cc = conv(c.id); if (cc) cc.last = data; renderMsgs(c.id); renderSide(); }
}
function mediaSheet(c) {
  let tab = 'gif';
  const box = sheet([]);
  const draw = () => {
    box.querySelector('.sheet').replaceChildren(
      el('div', { class: 'erow', style: 'margin-bottom:10px' },
        el('button', { class: 'ib', style: 'width:auto;padding:0 14px;height:34px;font-size:13px;' + (tab === 'gif' ? 'background:var(--gold);color:#141208' : ''), onclick: () => { tab = 'gif'; draw(); } }, 'ملصقات'),
        el('button', { class: 'ib', style: 'width:auto;padding:0 14px;height:34px;font-size:13px;' + (tab === 'emo' ? 'background:var(--gold);color:#141208' : ''), onclick: () => { tab = 'emo'; draw(); } }, '😊 إيموجي'),
        el('button', { class: 'ib', style: 'width:auto;padding:0 14px;height:34px;font-size:13px;' + (tab === 'up' ? 'background:var(--gold);color:#141208' : ''), onclick: () => { tab = 'up'; draw(); } }, '⬆️ ارفع')),
      tab === 'gif' ? el('div', { class: 'gifgrid' }, STICKERS.map(n => el('button', { class: 'gifcell', onclick: () => { box.remove(); sendSticker(c, n); } }, el('img', { src: 'gifs/' + n + '.gif', alt: n }))))
        : tab === 'emo' ? el('div', { class: 'erow' }, EMOJIS.map(e => el('button', { class: 'emo', onclick: () => { const i = document.getElementById('mtext'); if (i) { i.value += e; i.focus(); } } }, e)))
        : el('div', {},
            el('p', { style: 'color:var(--mut);font-size:13px;line-height:1.9;margin:0 0 10px' }, 'ارفع GIF متحرك، أو GIF بصوت (فيديو قصير بيلف لوحده زي واتساب). الحد 50 ميجا.'),
            el('input', { type: 'file', accept: 'image/gif,image/webp,video/mp4,video/webm,video/quicktime', class: 'hidden', id: 'gifpick', onchange: async e => {
              const f = e.target.files[0]; if (!f) return;
              const isVid = /^video\//i.test(f.type);
              box.remove();
              await sendFile(c, f, isVid ? 'video' : 'image');
            } }),
            el('button', { class: 'btn', onclick: () => document.getElementById('gifpick').click() }, '📂 اختار GIF أو فيديو قصير'),
            el('div', { class: 'hint' }, 'الـ GIF العادي بيتحرك لوحده. اللي فيه صوت بيتشغل مكتوم أول مرة (قواعد المتصفحات)، اضغط 🔊 تسمعه.')));
  };
  draw();
}

// ---------- download ----------
const DL = { apk: 'shilla-android.apk', pc: '' };
function downloadSheet(which) {
  const steps = (t) => el('p', { style: 'color:var(--mut);font-size:13px;line-height:2;margin:6px 0;white-space:pre-line' }, t);
  const tab = k => el('button', { class: 'ib', style: 'width:auto;padding:0 14px;height:34px;font-size:13px;' + (which === k ? 'background:var(--gold);color:#141208' : ''), onclick: () => { box.remove(); downloadSheet(k); } }, k === 'android' ? 'أندرويد' : k === 'pc' ? 'كمبيوتر' : 'آيفون');
  const big = { class: 'btn', style: 'display:block;text-align:center;text-decoration:none' };
  const body = [];
  if (which === 'android') {
    body.push(el('h3', {}, NAME + ' على الأندرويد'));
    body.push(el('a', Object.assign({ href: DL.apk, download: 'shilla-android.apk' }, big), '⬇️ نزّل ملف التثبيت (APK)'));
    body.push(steps('١) اضغط الزرار اللي فوق، الملف هينزل في التنزيلات.\n٢) افتحه واضغط «تثبيت».\n٣) لو ظهر تحذير «مصادر غير معروفة» أو Play Protect، اختار «تثبيت على أي حال» — الملف موقّع ومش من متجر.'));
    body.push(el('div', { class: 'hint' }, 'التطبيق بيفتح نفس الموقع، وبياخد الكاميرا والميك ورفع الملفات.'));
  } else if (which === 'pc') {
    body.push(el('h3', {}, NAME + ' على الكمبيوتر'));
    if (DL.pc) {
      body.push(el('a', Object.assign({ href: DL.pc, target: '_blank', rel: 'noopener' }, big), '⬇️ نزّل نسخة ويندوز'));
      body.push(steps('١) الملف مضغوط، فك الضغط في أي مكان.\n٢) شغّل Sila.exe — مش محتاج تثبيت ولا صلاحيات أدمن.\n٣) لو ويندوز ظهر تحذير SmartScreen: More info ← Run anyway.'));
    } else {
      body.push(el('div', { class: 'hint' }, 'نسخة ويندوز المحمولة لسه بترفع على لينك تحميل. لحد ما تجهز، تقدر تثبّت الموقع كتطبيق من المتصفح — نفس النافذة ونفس الأيقونة.'));
      if (installEvt) body.push(el('button', { class: 'btn', onclick: async () => { installEvt.prompt(); installEvt = null; box.remove(); } }, '⬇️ ثبّت من المتصفح دلوقتي'));
      body.push(steps('١) افتح الموقع في Chrome أو Edge على الكمبيوتر.\n٢) من أيقونة التثبيت ⊕ اللي في شريط العنوان اضغط «تثبيت».\n٣) التطبيق هيتفتح في نافذة لوحده وله أيقونة في قايمة ابدأ.'));
    }
  } else {
    body.push(el('h3', {}, NAME + ' على الآيفون'));
    body.push(steps('١) افتح الموقع في Safari (مش Chrome).\n٢) اضغط زرار المشاركة ⬆️ تحت.\n٣) اختار «إضافة إلى الشاشة الرئيسية».'));
    body.push(el('div', { class: 'hint' }, 'مفيش تطبيق على App Store: نشر تطبيق iOS محتاج حساب مطور بـ ٩٩ دولار في السنة، وإحنا مجانيين بالكامل. الإضافة للشاشة الرئيسية بتدي نفس التجربة تقريبًا.'));
  }
  body.push(el('button', { class: 'btn sec', onclick: () => { box.remove(); copyLink(); } }, 'انسخ لينك الموقع'));
  const box = sheet([el('div', { class: 'erow', style: 'margin-bottom:8px' }, tab('android'), tab('pc'), tab('ios')), ...body]);
}
function copyLink() {
  const u = location.origin + location.pathname;
  if (navigator.share) { navigator.share({ title: NAME, url: u }).catch(() => {}); return; }
  try { navigator.clipboard.writeText(u); toast('اتنسخ اللينك'); } catch (_) { toast(u); }
}
window.__dl = downloadSheet;

// ---------- sounds ----------
let ringTimer = null, ringTimer2 = null;
function tone(freq, dur, when = 0, vol = 0.15) {
  if (!audioCtx) return; const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'sine'; o.frequency.value = freq; o.connect(g); g.connect(audioCtx.destination);
  const t = audioCtx.currentTime + when; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.start(t); o.stop(t + dur + 0.05);
}
// نغمات جاهزة كملفات في الريبو (audio/) — مش مولّدة وقت التشغيل
const SND = { in: 'audio/ring.mp3', out: 'audio/ringback.mp3', msg: 'audio/msg.mp3' };
const sndEls = {};
function snd(name, loop) {
  try {
    let a = sndEls[name];
    if (!a) { a = new Audio(SND[name]); a.preload = 'auto'; sndEls[name] = a; }
    a.loop = !!loop; a.volume = name === 'msg' ? 0.85 : 1; try { a.currentTime = 0; } catch (_) {}
    const p = a.play(); if (p && p.catch) p.catch(() => {});
    return a;
  } catch (_) { return null; }
}
function sndStop(name) { const a = sndEls[name]; if (a) { try { a.pause(); a.currentTime = 0; } catch (_) {} } }
function ringOnce() { [0, 0.25, 0.5, 0.75].forEach(w => { tone(880, 0.18, w); tone(1100, 0.18, w + 0.02, 0.08); }); }
function startRing(incoming) {
  stopRing();
  const a = snd(incoming ? 'in' : 'out', true);
  const buzz = () => { if (incoming && navigator.vibrate) navigator.vibrate([400, 200, 400]); };
  buzz();
  ringTimer = setInterval(buzz, 4000);
  // لو الملف مشتغلش (متصفح بيمنع التشغيل التلقائي) نرجع لنغمة مولّدة
  setTimeout(() => {
    if (ringTimer === null) return;
    if (!a || a.paused) { const f = incoming ? ringOnce : () => { tone(440, 0.8, 0, 0.08); tone(480, 0.8, 0, 0.08); }; f(); ringTimer2 = setInterval(f, incoming ? 2000 : 3000); }
  }, 600);
}
function stopRing() { clearInterval(ringTimer); clearInterval(ringTimer2); ringTimer = null; ringTimer2 = null; sndStop('in'); sndStop('out'); if (navigator.vibrate) navigator.vibrate(0); }
function pingSound() { if (!snd('msg')) { tone(660, 0.12); tone(990, 0.16, 0.1); } }

// ---------- calls (WebRTC, 1:1) ----------
let call = null;
async function sendOnce(channelName, payload) {
  const ch = sb.channel(channelName);
  await new Promise(r => ch.subscribe(s => { if (s === 'SUBSCRIBED' || s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') r(); }));
  await ch.send({ type: 'broadcast', event: 'sig', payload });
  setTimeout(() => sb.removeChannel(ch), 1500);
}
function callStateText(c) {
  if (c.state === 'incoming') return c.video ? 'مكالمة فيديو واردة...' : 'مكالمة صوت واردة...';
  if (c.state === 'calling') return 'بيرن...';
  if (c.state === 'connecting') return 'بيتصل...';
  return 'متصل';
}
function renderCall() {
  const c = call; if (!c) return;
  let n = document.getElementById('callui'); if (n) n.remove();
  n = el('div', { class: 'call', id: 'callui' });
  const p = c.peer;
  if (c.state === 'connected' && (c.video || c.peerSharing)) {
    const rv = el('video', { id: 'rv', autoplay: true, playsinline: true });
    const lv = el('video', { id: 'lv', class: 'local', autoplay: true, playsinline: true });
    rv.srcObject = c.remote; lv.srcObject = c.local; lv.muted = true;
    if (c.inMuted) rv.muted = true;
    if (c.peerSharing) { rv.classList.add('sharevid'); rv.onclick = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else rv.requestFullscreen && rv.requestFullscreen(); } catch (_) {} }; }
    c.remoteVid = rv; c.remoteEl = null;
    if (c.outId) applySink(rv, c.outId);
    n.append(rv);
    if (c.video) n.append(lv);
    n.append(el('div', { class: 'info' }, el('h2', {}, p.display_name), el('p', { id: 'ctimer' }, '00:00'), el('p', { class: 'ok' }, c.peerSharing ? '🖥 بيشارك الشاشة' : '✅ اتوصلت')));
  } else {
    n.append(avatar(p), el('h2', {}, p.display_name), el('p', { id: 'cstate' }, callStateText(c)));
    if (c.state === 'connected') {
      const a = el('audio', { autoplay: true }); a.srcObject = c.remote;
      if (c.inMuted) a.muted = true;
      c.remoteEl = a; c.remoteVid = null;
      if (c.outId) applySink(a, c.outId);
      n.append(a, el('p', { id: 'ctimer' }, '00:00'), el('p', { class: 'ok' }, '✅ اتوصلت'));
    }
  }
  const live = c.state === 'connected';
  const acts = el('div', { class: (live && (c.video || c.peerSharing) ? 'ov ' : 'acts ') + 'cbar' });
  if (c.state === 'incoming') acts.append(el('button', { class: 'ib red', title: 'رفض', onclick: () => endCall(true, 'decline') }, ico('hang', 22)), el('button', { class: 'ib grn', title: 'رد', onclick: acceptCall }, ico('phone', 22)));
  else {
    if (live) {
      if (c.sharing) acts.append(cbtn('screen', 'اقفل الشير', stopShare1, true));
      else acts.append(hiBtn('screen', 'شير الشاشة', () => { if (!canShare()) return toast('الشير مش مدعوم على المتصفح ده — بيشتغل على أندرويد وكمبيوتر، مش على آيفون'); shareSheet1(); }));
      acts.append(cbtn(c.micOn === false ? 'micoff' : 'mic', 'كتم المايك', toggleMic, c.micOn === false));
      acts.append(cbtn(c.inMuted ? 'speakeroff' : 'speaker', 'كتم الصوت', toggleInMute, !!c.inMuted));
      if (c.shareAudio) acts.append(cbtn(c.shareAudio.enabled === false ? 'speakeroff' : 'speaker', 'صوت الشير', toggleShareAudio, c.shareAudio.enabled === false));
      acts.append(cbtn('chev', 'الأجهزة', deviceSheet, false));
      acts.append(cbtn(c.camOn === false ? 'camoff' : 'video', 'الكاميرا', cameraBtn, c.camOn === false));
      if (c.video) acts.append(cbtn('stop', 'اقلب', flipCam, false));
      acts.append(cbtn('chat', 'الشات', minimizeCall, false));
    }
    acts.append(el('button', { class: 'ib red', title: 'إنهاء', onclick: () => endCall(true, 'hangup') }, ico('hang', 22)));
  }
  n.append(acts); document.body.append(n);
  if (c.minimized) n.classList.add('min');
  if (c.state === 'connected') { c.t0 = c.t0 || Date.now(); clearInterval(c.tick); c.tick = setInterval(() => { const t = document.getElementById('ctimer'); if (t) t.textContent = durText((Date.now() - c.t0) / 1000); }, 1000); }
}
// ---------- أدوات شاشة المكالمة ----------
const canShare = () => !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
const SHARE_PRESETS = [
  { id: '480p30', label: '480p · 30', w: 854, h: 480, fps: 30, bps: 700000 },
  { id: '480p60', label: '480p · 60', w: 854, h: 480, fps: 60, bps: 1000000 },
  { id: '720p30', label: '720p · 30', w: 1280, h: 720, fps: 30, bps: 1400000 },
  { id: '720p60', label: '720p · 60', w: 1280, h: 720, fps: 60, bps: 2000000 },
  { id: '1080p60', label: '1080p · 60', w: 1920, h: 1080, fps: 60, bps: 3000000 },
  { id: '1080p120', label: '1080p · 120', w: 1920, h: 1080, fps: 120, bps: 5000000 }
];
function shareSheet1() {
  const m = sheet([el('h3', {}, 'جودة الشير'),
    el('p', { class: 'hint' }, 'اختار الجودة اللي تناسبك. لو النت أو الجهاز مش قادر، هننزل لمستوى أقل لوحدنا.'),
    ...SHARE_PRESETS.map(p => el('button', { class: 'btn sec', onclick: () => { m.remove(); startShare1(p); } }, p.label))]);
}
function shareFallback(p) {
  const order = SHARE_PRESETS.filter(x => x.id !== p.id && x.w <= p.w && x.fps <= p.fps);
  return order.length ? order[order.length - 1] : null;
}
const canSink = () => !!(window.HTMLMediaElement && HTMLMediaElement.prototype.setSinkId);
function hiBtn(name, label, onclick) { return cbtn(name, label, onclick, false, true); }
function cbtn(name, label, onclick, on, hi) {
  return el('button', { class: 'cbtn' + (on ? ' on' : '') + (hi ? ' hi' : ''), title: label, onclick }, ico(name, 22), el('span', {}, label));
}
function toggleMic() {
  const c = call; if (!c) return; const t = c.local.getAudioTracks()[0]; if (!t) return;
  t.enabled = !t.enabled; c.micOn = t.enabled; renderCall();
}
function toggleShareAudio() { const c = call; if (!c || !c.shareAudio) return; c.shareAudio.enabled = c.shareAudio.enabled === false; renderCall(); }
function toggleInMute() {
  const c = call; if (!c) return; c.inMuted = !c.inMuted;
  [c.remoteEl, c.remoteVid].forEach(n => { if (n) n.muted = !!c.inMuted; });
  renderCall();
}
function cameraBtn() {
  const c = call; if (!c) return;
  const t = c.local.getVideoTracks()[0];
  if (t) return toggleCam();
  return camUpgrade();
}
async function camUpgrade() {
  const c = call; if (!c || !c.pc) return;
  let st = null;
  try { st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); }
  catch (_) { return toast('مش قادر أشغّل الكاميرا — اتأكد إنك مسامح بالكاميرا'); }
  const vt = st.getVideoTracks()[0];
  const sender = c.shareSender || c.pc.getSenders().find(x => x.track && x.track.kind === 'video') || null;
  try {
    if (sender) await sender.replaceTrack(vt); else c.pc.addTrack(vt, c.local);
  } catch (_) { try { vt.stop(); } catch (__) {} return toast('مش قادر أشغّل الكاميرا في المكالمة دي'); }
  try { vt.contentHint = 'motion'; } catch (_) {}
  c.local.addTrack(vt); c.video = true; c.camOn = true; c.camTrack = vt;
  renderCall();
}
function minimizeCall() {
  const c = call; if (!c) return;
  const ui = document.getElementById('callui'); if (!ui) return;
  ui.classList.add('min'); c.minimized = true;
  let w = document.getElementById('callfloat');
  if (!w) {
    const p = c.peer || { display_name: 'مكالمة' };
    w = el('div', { id: 'callfloat', class: 'callfloat' },
      el('button', { class: 'cfmain', onclick: () => { w.remove(); c.minimized = false; ui.classList.remove('min'); } },
        el('span', { class: 'cfdot' }), el('span', {}, (p.display_name || 'مكالمة')), el('small', { id: 'cftimer' }, '00:00')),
      el('button', { class: 'cfend', title: 'إنهاء', onclick: () => { w.remove(); endCall(true, 'hangup'); } }, ico('hang', 18)));
    let sx = 0, sy = 0, ox = 0, oy = 0, drag = false;
    const move = e => {
      if (!drag) return; const t = e.touches ? e.touches[0] : e;
      w.style.left = Math.max(6, Math.min(innerWidth - w.offsetWidth - 6, ox + t.clientX - sx)) + 'px';
      w.style.top = Math.max(6, Math.min(innerHeight - w.offsetHeight - 6, oy + t.clientY - sy)) + 'px';
      w.style.right = 'auto'; w.style.bottom = 'auto';
    };
    w.addEventListener('touchstart', e => { const t = e.touches[0]; drag = true; sx = t.clientX; sy = t.clientY; const r = w.getBoundingClientRect(); ox = r.left; oy = r.top; }, { passive: true });
    w.addEventListener('touchmove', move, { passive: true });
    w.addEventListener('touchend', () => { drag = false; });
    document.body.append(w);
  }
  clearInterval(c.floatTick);
  c.floatTick = setInterval(() => { const t = document.getElementById('cftimer'); if (t && c.t0) t.textContent = durText((Date.now() - c.t0) / 1000); }, 1000);
}
function cameraBtn0() { }
function toggleCam() {
  const c = call; if (!c) return; const t = c.local.getVideoTracks()[0]; if (!t) return;
  t.enabled = !t.enabled; c.camOn = t.enabled; renderCall();
}
function applySink(node, id) { if (!node || !canSink() || !id) return; try { const r = node.setSinkId(id); if (r && r.catch) r.catch(() => {}); } catch (_) {} }
async function setOut(id) {
  const c = call; if (!c) return; c.outId = id;
  [c.remoteEl, c.remoteVid].forEach(n => applySink(n, id));
}
async function deviceSheet() {
  const c = call; if (!c) return;
  let list = []; try { list = await navigator.mediaDevices.enumerateDevices(); } catch (_) {}
  const mics = list.filter(d => d.kind === 'audioinput');
  const outs = list.filter(d => d.kind === 'audiooutput');
  const curMic = c.micId || ((c.local.getAudioTracks()[0] || {}).getSettings ? c.local.getAudioTracks()[0].getSettings().deviceId : null);
  const rows = [el('h3', {}, 'المايك')];
  if (!mics.length) rows.push(el('p', { class: 'devhint' }, 'مفيش أجهزة ظاهرة — لازم تسمح بالميكروفون الأول'));
  mics.forEach((d, i) => rows.push(el('button', { class: 'devrow' + (d.deviceId === curMic ? ' on' : ''), onclick: () => { m.remove(); switchMic(d.deviceId); } }, d.label || ('مايك ' + (i + 1)))));
  if (canSink()) {
    rows.push(el('h3', { style: 'margin-top:16px' }, 'السماعة'));
    outs.forEach((d, i) => rows.push(el('button', { class: 'devrow' + (d.deviceId === c.outId ? ' on' : ''), onclick: () => { m.remove(); setOut(d.deviceId); } }, d.label || ('سماعة ' + (i + 1)))));
  }
  const m = sheet(rows);
}
async function switchMic(id) {
  const c = call; if (!c) return;
  let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: { exact: id }, echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1, sampleRate: { ideal: 48000 } } }); }
  catch (_) { return toast('مش قادر أفتح المايك ده'); }
  const nt = st.getAudioTracks()[0]; const old = c.local.getAudioTracks()[0];
  const sndr = c.pc ? c.pc.getSenders().find(x => x.track === old) : null;
  if (sndr) { try { await sndr.replaceTrack(nt); } catch (_) {} }
  else if (c.pc) { try { tuneSender(c.pc.addTrack(nt, c.local)); } catch (_) {} }
  if (old) { c.local.removeTrack(old); old.stop(); }
  c.local.addTrack(nt); nt.enabled = c.micOn !== false; c.micId = id; tuneSender(sndr);
  toast('المايك اتغير');
}
function shareSender() {
  const c = call; if (!c || !c.pc) return null;
  return c.pc.getSenders().find(x => x.track && x.track.kind === 'video') || c.shareSender || null;
}
async function startShare1(preset) {
  const c = call; if (!c || c.sharing) return;
  if (!canShare()) return toast('الشير مش مدعوم على الجهاز ده');
  let p = preset || SHARE_PRESETS[2];
  let st = null;
  while (p && !st) {
    try { st = await navigator.mediaDevices.getDisplayMedia({ video: { width: { ideal: p.w, max: p.w }, height: { ideal: p.h, max: p.h }, frameRate: { ideal: p.fps, max: p.fps } }, audio: true }); }
    catch (e) { if (e && (e.name === 'NotAllowedError' || e.name === 'AbortError')) return; p = shareFallback(p); }
  }
  if (!st) return toast('مش قادر أبدأ الشير، جرب تاني');
  const t = st.getVideoTracks()[0]; const s = shareSender();
  if (!s) { try { t.stop(); } catch (_) {} return toast('مش قادر أبدأ الشير في المكالمة دي'); }
  try { await s.replaceTrack(t); } catch (_) { try { t.stop(); } catch (_) {} return toast('مش قادر أبدأ الشير'); }
  try { t.contentHint = 'motion'; } catch (_) {}
  try { const pr = s.getParameters(); if (!pr.encodings || !pr.encodings.length) pr.encodings = [{}]; pr.encodings[0].maxBitrate = p.bps; pr.encodings[0].maxFramerate = p.fps; pr.degradationPreference = 'maintain-framerate'; const r = s.setParameters(pr); if (r && r.catch) r.catch(() => {}); } catch (_) {}
  c.shareLabel = p.label;
  const at = st.getAudioTracks()[0];
  if (at) { try { c.shareAudioSend = c.pc.addTrack(at, st); at.contentHint = 'music'; } catch (_) { try { at.stop(); } catch (__) {} } }
  c.screen = t; c.sharing = true; t.onended = () => stopShare1();
  sig({ t: 'share', on: true }); renderCall();
}
async function stopShare1() {
  const c = call; if (!c || !c.sharing) return;
  const cam = c.local.getVideoTracks()[0] || null; const s = shareSender();
  if (s) { try { await s.replaceTrack(cam); } catch (_) {} }
  if (c.screen) { try { c.screen.stop(); } catch (_) {} }
  if (c.shareAudioSend) { try { c.pc.removeTrack(c.shareAudioSend); } catch (_) {} c.shareAudioSend = null; }
  c.screen = null; c.sharing = false;
  sig({ t: 'share', on: false }); renderCall();
}
function setCallState(t) { const s = document.getElementById('cstate'); if (s) s.textContent = t; }
async function flipCam() {
  const c = call; if (!c || !c.pc) return; const cur = c.local.getVideoTracks()[0]; if (!cur) return;
  const mode = (cur.getSettings().facingMode === 'environment') ? 'user' : 'environment';
  try {
    const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: mode } } }); const nt = st.getVideoTracks()[0];
    const sender = c.pc.getSenders().find(x => x.track && x.track.kind === 'video'); if (sender) await sender.replaceTrack(nt);
    c.local.removeTrack(cur); cur.stop(); c.local.addTrack(nt); const lv = document.getElementById('lv'); if (lv) lv.srcObject = c.local;
  } catch (_) { toast('مش قادر أقلب الكاميرا'); }
}
async function getMedia(video, micId) {
  const aud = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1, sampleRate: { ideal: 48000 } };
  if (micId) aud.deviceId = { exact: micId };
  try { return await navigator.mediaDevices.getUserMedia({ audio: aud, video: video ? { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } } : false }); }
  catch (_) { toast('لازم تسمح بالميكروفون' + (video ? ' والكاميرا' : '')); return null; }
}
async function logCall(c, status) {
  if (!c.cid) return;
  const secs = c.t0 ? (Date.now() - c.t0) / 1000 : 0;
  const label = status === 'answered' ? 'مكالمة ' + (c.video ? 'فيديو' : 'صوت') + ' · ' + durText(secs)
    : status === 'declined' ? 'مكالمة ' + (c.video ? 'فيديو' : 'صوت') + ' اترفضت'
    : status === 'canceled' ? 'مكالمة ' + (c.video ? 'فيديو' : 'صوت') + ' اتلغت'
    : 'مكالمة ' + (c.video ? 'فيديو' : 'صوت') + ' فاتت';
  try {
    const { data } = await sb.from('messages').insert({ conversation_id: c.cid, body: label, kind: 'call' }).select('*').single();
    if (data) { cacheMerge(c.cid, [data]); const cc = conv(c.cid); if (cc) cc.last = data; if (activeId === c.cid) renderMsgs(c.cid); renderSide(); }
  } catch (_) {}
}
async function startCall(peer, video, c) {
  if (!peer) return; if (call || gcall) return toast('أنت في مكالمة');
  if (anyBlock(peer.id)) return toast('مش ممكن تكلمه');
  if (!window.isSecureContext) return toast('المكالمات محتاجة HTTPS');
  const local = await getMedia(video); if (!local) return;
  const id = uid();
  call = { id, peer, video, local, remote: new MediaStream(), caller: true, pending: [], state: 'calling', cid: c ? c.id : null };
  renderCall(); startRing(false);
  await joinCallChannel();
  const invite = () => sendOnce('inbox:' + peer.id, { t: 'invite', callId: id, from: me.id, video });
  invite();
  sendPush(peer.id, { title: me.display_name + ' بيرن عليك', body: video ? 'مكالمة فيديو' : 'مكالمة صوت', kind: 'call', tag: 'call-' + id });
  let tries = 1;
  call.inviteTimer = setInterval(() => {
    if (!call || call.id !== id || call.acked || call.state !== 'calling') { clearInterval(call && call.inviteTimer); return; }
    tries++; invite();
    if (tries === 4) setCallState('مش واصل ليه لسه... ممكن الموقع مقفول عنده');
  }, 2500);
  call.timeout = setTimeout(() => { if (call && call.id === id && call.state !== 'connected') { toast('ما ردش'); endCall(true, 'cancel'); } }, RING_SECONDS * 1000);
}
async function joinCallChannel() {
  const c = call;
  c.ch = sb.channel('call:' + c.id);
  c.ch.on('broadcast', { event: 'sig' }, ({ payload }) => onSignal(payload));
  await new Promise(r => c.ch.subscribe(s => { if (s === 'SUBSCRIBED') r(); }));
}
function sig(payload) { if (call && call.ch) call.ch.send({ type: 'broadcast', event: 'sig', payload: { ...payload, from: me.id } }); }
function makePC() {
  const c = call; const pc = new RTCPeerConnection(ICE); c.pc = pc;
  c.local.getTracks().forEach(t => { const s = pc.addTrack(t, c.local); tuneSender(s); });
  // مكالمة صوت بس: بنجهز مخرج فيديو متبادل عشان الشير يشتغل من أي ناحية من غير إعادة تفاوض
  if (!c.video && canShare()) { try { c.shareTx = pc.addTransceiver('video', { direction: 'sendrecv' }); c.shareSender = c.shareTx.sender; } catch (_) {} }
  pc.ontrack = e => {
    (e.streams[0] ? e.streams[0].getTracks() : [e.track]).forEach(t => c.remote.addTrack(t));
    if (e.track.kind === 'audio' && e.track.label && /screen|display|tab|window|شاشة/i.test(e.track.label)) { c.shareAudio = e.track; renderCall(); }
    if (e.track.kind === 'video' && call === c && c.state === 'connected') renderCall();
  };
  pc.onicecandidate = e => { if (e.candidate) sig({ t: 'ice', c: e.candidate.toJSON() }); };
  const giveUp = () => { if (call !== c) return; toast('مش قادر يوصّل المكالمة. ممكن الشبكة بتمنع الاتصال المباشر، جرب شبكة تانية'); endCall(true, 'hangup'); };
  const restart = async () => {
    if (call !== c || !c.caller || c.restarted > 2) return; c.restarted = (c.restarted || 0) + 1;
    try { const o = await pc.createOffer({ iceRestart: true }); await pc.setLocalDescription(tune(o)); sig({ t: 'offer', d: pc.localDescription.toJSON() }); } catch (_) {}
  };
  clearTimeout(c.iceT1); clearTimeout(c.iceT2);
  c.iceT1 = setTimeout(() => { if (call === c && !c.shown) { setCallState('بيحاول تاني...'); restart(); } }, 12000);
  c.iceT2 = setTimeout(() => { if (call === c && !c.shown) giveUp(); }, 30000);
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'connected') { clearTimeout(c.iceT1); clearTimeout(c.iceT2); clearTimeout(c.dropT); }
    if (pc.connectionState === 'connected' && !c.shown) { c.shown = true; c.state = 'connected'; clearTimeout(c.timeout); stopRing(); renderCall(); }
    if (pc.connectionState === 'disconnected' && c.shown) { clearTimeout(c.dropT); c.dropT = setTimeout(() => { if (call === c && pc.connectionState !== 'connected') restart(); }, 4000); }
    if (pc.connectionState === 'failed') { if (c.shown && c.restarted !== 3 && c.caller) restart(); else giveUp(); }
    if (pc.connectionState === 'closed') { toast('انقطعت المكالمة'); endCall(false); }
  };
  return pc;
}
async function onSignal(p) {
  const c = call; if (!c || !p || p.from !== c.peer.id) return;   // بس من الطرف اللي بكلمه
  if (p.t === 'ringing' && c.caller) { if (!c.acked) { c.acked = true; clearInterval(c.inviteTimer); setCallState('بيرن...'); } return; }
  if (p.t === 'accepted' && c.caller) {
    stopRing(); c.state = 'connecting'; setCallState('بيتصل...'); const pc = makePC();
    const o = await pc.createOffer(); await pc.setLocalDescription(tune(o)); sig({ t: 'offer', d: pc.localDescription.toJSON() });
  } else if (p.t === 'offer' && !c.caller) {
    const pc = c.pc || makePC(); await pc.setRemoteDescription(p.d);
    for (const x of c.pending) await pc.addIceCandidate(x).catch(() => {}); c.pending = [];
    const a = await pc.createAnswer(); await pc.setLocalDescription(tune(a)); sig({ t: 'answer', d: pc.localDescription.toJSON() });
  } else if (p.t === 'answer' && c.caller && c.pc) {
    await c.pc.setRemoteDescription(p.d);
    for (const x of c.pending) await c.pc.addIceCandidate(x).catch(() => {}); c.pending = [];
  } else if (p.t === 'ice') {
    if (c.pc && c.pc.remoteDescription) await c.pc.addIceCandidate(p.c).catch(() => {}); else c.pending.push(p.c);
  } else if (p.t === 'share') {
    c.peerSharing = !!p.on; if (c.state === 'connected') renderCall();
  } else if (['hangup', 'cancel', 'decline'].includes(p.t)) {
    toast(p.t === 'decline' ? 'رفض المكالمة' : p.t === 'cancel' ? 'المكالمة فاتتك' : 'المكالمة خلصت');
    endCall(false, null, p.t);
  } else if (p.t === 'busy') { toast('مشغول في مكالمة'); endCall(false); }
}
async function acceptCall() {
  const c = call; if (!c) return;
  const local = await getMedia(c.video); if (!local) return endCall(true, 'decline');
  c.local = local; stopRing(); clearTimeout(c.timeout); c.state = 'connecting'; renderCall();
  sig({ t: 'accepted' });
}
function endCall(notify, kind, reason) {
  const c = call; if (!c) return; call = null;
  if (notify && c.ch) { c.ch.send({ type: 'broadcast', event: 'sig', payload: { t: kind || 'hangup', from: me.id } }); if (kind === 'cancel' && c.caller) sendOnce('inbox:' + c.peer.id, { t: 'cancel', callId: c.id, from: me.id }); }
  stopRing(); clearTimeout(c.timeout); clearInterval(c.tick); clearInterval(c.inviteTimer); clearTimeout(c.iceT1); clearTimeout(c.iceT2); clearTimeout(c.dropT);
  if (c.screen) { try { c.screen.stop(); } catch (_) {} }
  if (c.local) c.local.getTracks().forEach(t => t.stop());
  if (c.pc) c.pc.close();
  if (c.ch) setTimeout(() => sb.removeChannel(c.ch), 800);
  const n = document.getElementById('callui'); if (n) n.remove();
  if (c.caller) {
    const status = c.state === 'connected' ? 'answered' : (reason === 'decline' || kind === 'decline') ? 'declined' : (kind === 'cancel') ? 'canceled' : 'missed';
    logCall(c, status);
  }
}
async function onInvite(p) {
  if (p && p.t === 'ginvite') return onGroupInvite(p);
  if (!p || p.t !== 'invite' || !p.callId || !/^[0-9a-f-]{36}$/.test(p.callId)) return;
  if (p.from === me.id) return;
  if (anyBlock(p.from)) return;                       // حظر: ما بيرنش
  if (call && call.id === p.callId) { if (call.ch) sig({ t: 'ringing' }); return; }   // نفس النداء اتبعت تاني
  if (call || gcall) { sendOnce('call:' + p.callId, { t: 'busy', from: me.id }); return; }
  await loadProfiles([p.from]); const peer = profiles[p.from]; if (!peer) return;
  const dm = convs.find(x => !x.is_group && x.members.some(m => m.user_id === p.from));
  if (dm && isMuted(dm)) { toast('مكالمة فايتة من ' + peer.display_name + ' (المحادثة مكتومة)'); return; }
  call = { id: p.callId, peer, video: !!p.video, caller: false, remote: new MediaStream(), pending: [], state: 'incoming', cid: dm ? dm.id : null };
  renderCall(); startRing(true);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') { try { new Notification(peer.display_name + ' بيرن عليك', { body: p.video ? 'مكالمة فيديو' : 'مكالمة صوت', tag: 'call' }); } catch (_) {} }
  await joinCallChannel();
  sig({ t: 'ringing' });
  call.timeout = setTimeout(() => { if (call && call.id === p.callId && call.state !== 'connected') { toast('مكالمة فايتة من ' + peer.display_name); endCall(false); } }, RING_SECONDS * 1000);
}

// ---------- group calls (mesh WebRTC) ----------
const gch = {}, gActive = {}, gMeta = {};
let gcall = null, gring = null;
const gActiveCount = cid => (gActive[cid] ? gActive[cid].size : 0);
function syncGroupChannels() {
  convs.filter(c => c.is_group).forEach(c => {
    if (gch[c.id]) return;
    const ch = sb.channel('gp:' + c.id, { config: { presence: { key: me.id } } });
    ch.on('presence', { event: 'sync' }, () => onGPresence(c.id))
      .on('presence', { event: 'leave' }, () => onGPresence(c.id))
      .on('broadcast', { event: 'g' }, ({ payload }) => onGSignal(c.id, payload))
      .subscribe();
    gch[c.id] = ch;
  });
  Object.keys(gch).forEach(id => { if (!conv(id)) { sb.removeChannel(gch[id]); delete gch[id]; delete gActive[id]; delete gMeta[id]; } });
}
function onGPresence(cid) {
  const st = gch[cid] ? gch[cid].presenceState() : {};
  const metas = {};
  Object.keys(st).forEach(uid_ => { const m = (st[uid_] || [])[0] || {}; if (m.call) metas[uid_] = m; });
  gMeta[cid] = metas;
  const ids = Object.keys(metas);
  gActive[cid] = new Set(ids);
  renderSide(); drawBanner();
  if (gring && gring.cid === cid && !ids.filter(i => i !== me.id).length) clearGRing();
  if (gcall && gcall.cid === cid) {
    const c = conv(cid);
    ids.forEach(u => {
      if (u === me.id || gcall.peers.has(u)) return;
      if (!c || !c.members.some(m => m.user_id === u)) return;
      if (me.id > u) gOffer(u);          // الطرف الأكبر هو اللي يبدأ (منع التعارض)
    });
    [...gcall.peers.keys()].forEach(u => { if (!ids.includes(u)) { gcall.left.set(u, Date.now()); dropPeer(u); } });
    ids.forEach(u => { if (u !== me.id) gcall.left.delete(u); });
    gcallUI();
  }
}
function gsig(to, payload) { if (gcall && gch[gcall.cid]) gch[gcall.cid].send({ type: 'broadcast', event: 'g', payload: { ...payload, from: me.id, to } }); }
function gPeer(u) {
  let p = gcall.peers.get(u); if (p) return p;
  const pc = new RTCPeerConnection(ICE);
  p = { pc, stream: new MediaStream(), polite: me.id < u, makingOffer: false, ignoreOffer: false, q: [], videoSender: null };
  gcall.peers.set(u, p);
  gcall.local.getTracks().forEach(t => { const s = pc.addTrack(t, gcall.local); if (t.kind === 'video') p.videoSender = s; });
  if (gcall.sharing && gcall.screenTrack) { if (p.videoSender) p.videoSender.replaceTrack(gcall.screenTrack); else p.videoSender = pc.addTrack(gcall.screenTrack, gcall.local); }
  pc.onnegotiationneeded = async () => {
    try { p.makingOffer = true; await negotiate(pc); gsig(u, { t: 'offer', d: pc.localDescription.toJSON() }); }
    catch (_) {} finally { p.makingOffer = false; }
  };
  pc.onicecandidate = e => { if (e.candidate) gsig(u, { t: 'ice', c: e.candidate.toJSON() }); };
  pc.ontrack = e => {
    (e.streams[0] ? e.streams[0].getTracks() : [e.track]).forEach(t => { if (!p.stream.getTracks().some(x => x.id === t.id)) p.stream.addTrack(t); });
    gcallUI();
  };
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed') { try { pc.restartIce(); } catch (_) {} }
    if (pc.connectionState === 'closed') dropPeer(u);
    gcallUI();
  };
  loadProfiles([u]).then(gcallUI);
  return p;
}
async function negotiate(pc) {
  if (pc.signalingState === 'have-remote-offer') await pc.setLocalDescription(await pc.createAnswer());
  else await pc.setLocalDescription(await pc.createOffer());
}
function dropPeer(u) { if (!gcall) return; const p = gcall.peers.get(u); if (p) { try { p.pc.close(); } catch (_) {} gcall.peers.delete(u); } gcallUI(); }
async function gOffer(u) { const p = gPeer(u); try { await negotiate(p.pc); gsig(u, { t: 'offer', d: p.pc.localDescription.toJSON() }); } catch (_) {} }
async function onGSignal(cid, p) {
  if (!gcall || gcall.cid !== cid || !p || p.to !== me.id) return;
  const c = conv(cid); if (!c || !c.members.some(m => m.user_id === p.from)) return;
  try {
    if (p.t === 'offer' || p.t === 'answer') {
      const peer = gPeer(p.from);
      const collision = p.t === 'offer' && (peer.makingOffer || peer.pc.signalingState !== 'stable');
      peer.ignoreOffer = !peer.polite && collision;
      if (peer.ignoreOffer) return;
      if (collision) { try { await peer.pc.setLocalDescription({ type: 'rollback' }); } catch (_) {} }
      await peer.pc.setRemoteDescription(p.d);
      for (const x of peer.q) await peer.pc.addIceCandidate(x).catch(() => {}); peer.q = [];
      if (p.t === 'offer') { await negotiate(peer.pc); gsig(p.from, { t: 'answer', d: peer.pc.localDescription.toJSON() }); }
    } else if (p.t === 'ice') {
      const peer = gPeer(p.from);
      if (peer.pc.remoteDescription) await peer.pc.addIceCandidate(p.c).catch(() => {}); else peer.q.push(p.c);
    }
  } catch (_) {}
}
function pickPeople(c, opts) {
  const { title, exclude = [], preselect = [], okLabel = 'ابدأ', onOk } = opts || {};
  const chosen = new Set(preselect);
  const rows = c.members.map(m => profiles[m.user_id]).filter(p => p && p.id !== me.id && !exclude.includes(p.id) && !hiddenUser(p.id)).map(p => {
    const chk = el('div', { class: 'chk' + (chosen.has(p.id) ? ' on' : '') }, chosen.has(p.id) ? '✓' : '');
    const row = el('div', { class: 'row', onclick: () => { chosen.has(p.id) ? chosen.delete(p.id) : chosen.add(p.id); chk.className = 'chk' + (chosen.has(p.id) ? ' on' : ''); chk.textContent = chosen.has(p.id) ? '✓' : ''; } }, chk, avatar(p), el('div', { class: 'mid' }, el('b', {}, p.display_name), el('small', {}, isOnline(p) ? 'متصل الآن' : seenText(p))));
    return row;
  });
  const m = sheet([el('h3', {}, title), ...(rows.length ? rows : [el('div', { class: 'empty' }, 'مفيش أعضاء تانيين')]),
    el('button', { class: 'btn', onclick: () => { m.remove(); onOk([...chosen]); } }, okLabel)]);
}
async function startGroupCall(c, video) {
  if (call || gcall) return toast('أنت في مكالمة');
  const others = c.members.filter(m => m.user_id !== me.id).map(m => m.user_id);
  pickPeople(c, { title: (video ? 'مكالمة فيديو' : 'مكالمة صوت') + ' — اختار مين ترن له', preselect: others, okLabel: 'اتصل', onOk: ids => joinGroupCall(c, video, true, ids) });
}
async function joinGroupCall(c, video, ring, ringIds) {
  if (call || gcall) return toast('أنت في مكالمة');
  if (!window.isSecureContext) return toast('المكالمات محتاجة HTTPS');
  if (!gch[c.id]) syncGroupChannels();
  clearGRing();
  const local = await getMedia(video); if (!local) return;
  gcall = { cid: c.id, video, camOn: !!video, local, peers: new Map(), left: new Map(), sharing: false, screenTrack: null, t0: Date.now() };
  gcallUI();
  await gch[c.id].track({ call: true, video: !!video, share: false });
  if (ring) (ringIds && ringIds.length ? ringIds : c.members.filter(m => m.user_id !== me.id).map(m => m.user_id))
    .forEach(u => { sendOnce('inbox:' + u, { t: 'ginvite', cid: c.id, from: me.id, video: !!video }); sendPush(u, { title: convName(c), body: me.display_name + ' بيرن في الجروب (' + (video ? 'فيديو' : 'صوت') + ')', kind: 'call', tag: 'gcall-' + c.id }); });
  gcall.tick = setInterval(() => { const t = document.getElementById('gtimer'); if (t && gcall) t.textContent = durText((Date.now() - gcall.t0) / 1000); }, 1000);
  onGPresence(c.id);
}
function leaveGroupCall() {
  const g = gcall; if (!g) return; gcall = null;
  clearInterval(g.tick);
  if (gch[g.cid]) gch[g.cid].untrack();
  g.peers.forEach(p => { try { p.pc.close(); } catch (_) {} });
  g.local.getTracks().forEach(t => t.stop());
  if (g.screenTrack) g.screenTrack.stop();
  const n = document.getElementById('gcallui'); if (n) n.remove();
  setTimeout(() => { renderSide(); drawBanner(); }, 300);
}
async function toggleGCam() {
  const g = gcall; if (!g) return;
  if (g.camOn) {
    if (g.sharing) await stopShare();
    g.local.getVideoTracks().forEach(t => { t.stop(); g.local.removeTrack(t); });
    g.peers.forEach(p => { if (p.videoSender) { try { p.pc.removeTrack(p.videoSender); } catch (_) {} p.videoSender = null; } });
    g.camOn = false;
  } else {
    let st; try { st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } }); } catch (_) { return toast('مش قادر أشغّل الكاميرا'); }
    const t = st.getVideoTracks()[0]; g.local.addTrack(t); g.camOn = true;
    g.peers.forEach(p => { if (!p.videoSender) p.videoSender = p.pc.addTrack(t, g.local); else p.videoSender.replaceTrack(t); });
  }
  if (gch[g.cid]) gch[g.cid].track({ call: true, video: g.camOn || g.sharing, share: g.sharing });
  gcallUI();
}
async function startShare() {
  const g = gcall; if (!g) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) return toast('الجهاز ده (زي الآيفون) مش بيدعم مشاركة الشاشة من المتصفح');
  let st; try { st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 15 }, audio: false }); } catch (_) { return; }
  const t = st.getVideoTracks()[0];
  g.screenTrack = t; g.sharing = true; g.screenStream = new MediaStream([t]);
  g.peers.forEach(p => { if (p.videoSender) p.videoSender.replaceTrack(t); else p.videoSender = p.pc.addTrack(t, g.local); });
  t.onended = () => stopShare();
  if (gch[g.cid]) gch[g.cid].track({ call: true, video: true, share: true });
  gcallUI();
}
async function stopShare() {
  const g = gcall; if (!g || !g.sharing) return;
  const cam = g.local.getVideoTracks()[0] || null;
  g.peers.forEach(p => { if (p.videoSender) p.videoSender.replaceTrack(cam); });
  if (g.screenTrack) { try { g.screenTrack.stop(); } catch (_) {} }
  g.screenTrack = null; g.sharing = false;
  if (gch[g.cid]) gch[g.cid].track({ call: true, video: !!g.camOn, share: false });
  gcallUI();
}
function gcallUI() {
  const g = gcall; if (!g) return;
  let root = document.getElementById('gcallui');
  if (!root) {
    root = el('div', { class: 'call gcall', id: 'gcallui' },
      el('div', { class: 'ginfo' }, el('b', { id: 'gtitle' }), el('span', { id: 'gtimer' }, '00:00')),
      el('div', { class: 'ggrid', id: 'ggrid' }),
      el('div', { class: 'gleft', id: 'gleft' }),
      el('div', { class: 'ov2' },
        el('button', { class: 'ib', id: 'gmic', onclick: e => { const t = g.local.getAudioTracks()[0]; if (t) { t.enabled = !t.enabled; e.target.textContent = t.enabled ? '🎤' : '🔇'; } } }, '🎤'),
        el('button', { class: 'ib', id: 'gcam', onclick: toggleGCam }, g.camOn ? '📷' : '📷̶'),
        canShare() ? el('button', { class: 'ib', id: 'gshare', onclick: () => g.sharing ? stopShare() : startShare() }, '🖥') : null,
        el('button', { class: 'ib', title: 'ضيف حد للمكالمة', onclick: () => addToCall() }, '➕'),
        el('button', { class: 'ib red', onclick: leaveGroupCall }, '✖')));
    document.body.append(root);
  }
  const c = conv(g.cid); document.getElementById('gtitle').textContent = c ? convName(c) : 'مكالمة';
  const camBtn = document.getElementById('gcam'); if (camBtn) camBtn.textContent = g.camOn ? '📷' : '🚫';
  const shBtn = document.getElementById('gshare'); if (shBtn) shBtn.classList.toggle('on', g.sharing);
  const grid = document.getElementById('ggrid');
  const metas = gMeta[g.cid] || {};
  const want = new Set(['me', ...g.peers.keys(), ...Object.keys(metas).filter(u => u !== me.id)]);
  [...grid.children].forEach(t => { if (!want.has(t.dataset.uid)) t.remove(); });
  want.forEach(u => {
    const isMe = u === 'me';
    const meta = isMe ? { video: g.camOn, share: g.sharing } : (metas[u] || {});
    const prof = isMe ? me : profiles[u];
    const stream = isMe ? (g.sharing && g.screenStream ? g.screenStream : g.local) : (g.peers.get(u) || {}).stream;
    let tile = grid.querySelector(`[data-uid="${u}"]`);
    if (!tile) {
      const v = el('video', { autoplay: true, playsinline: true });
      v.muted = isMe;
      if (stream) v.srcObject = stream;
      tile = el('div', { class: 'tile', 'data-uid': u }, v, avatar(prof || {}, 'sm'), el('span', { class: 'nm' }, isMe ? 'أنت' : (prof ? prof.display_name : '...')));
      grid.append(tile);
    } else {
      const v = tile.querySelector('video');
      if (v && stream && v.srcObject !== stream) { v.srcObject = stream; v.muted = isMe; }
      const nm = tile.querySelector('.nm'); if (nm && prof) nm.textContent = isMe ? 'أنت' : prof.display_name;
    }
    const hasVideo = !!meta.video || !!meta.share;
    tile.classList.toggle('novideo', !hasVideo);
    tile.classList.toggle('share', !!meta.share);
    tile.querySelector('.nm').textContent = (isMe ? 'أنت' : ((prof && prof.display_name) || '...')) + (meta.share ? ' · بيشارك الشاشة' : '');
  });
  grid.dataset.n = String(want.size);
  const left = document.getElementById('gleft'); if (left) {
    left.replaceChildren();
    [...g.left.keys()].forEach(u => {
      const p = profiles[u] || { display_name: 'عضو' };
      left.append(el('button', { class: 'chip', onclick: () => ringUser(u) }, '📞 ' + p.display_name + ' خرج — رن له'));
    });
  }
}
function ringUser(u) {
  if (!gcall) return;
  sendOnce('inbox:' + u, { t: 'ginvite', cid: gcall.cid, from: me.id, video: !!gcall.camOn });
  toast('بعتنا دعوة');
}
function addToCall() {
  const g = gcall; if (!g) return; const c = conv(g.cid); if (!c) return;
  const inCall = [me.id, ...g.peers.keys(), ...Object.keys(gMeta[g.cid] || {})];
  pickPeople(c, { title: 'ضيف حد للمكالمة', exclude: inCall, okLabel: 'رن له', onOk: ids => { ids.forEach(u => sendOnce('inbox:' + u, { t: 'ginvite', cid: g.cid, from: me.id, video: !!g.camOn })); if (ids.length) toast('بعتنا الدعوة'); } });
}
function clearGRing() { if (gring) { clearTimeout(gring.timeout); gring = null; stopRing(); const n = document.getElementById('gringui'); if (n) n.remove(); } }
async function onGroupInvite(p) {
  if (call || gcall || gring) return;
  const c = conv(p.cid); if (!c || !c.is_group || !c.members.some(m => m.user_id === p.from)) return;
  if (isMuted(c)) return;
  if (anyBlock(p.from)) return;
  await loadProfiles([p.from]); const peer = profiles[p.from]; if (!peer) return;
  gring = { cid: c.id, video: !!p.video };
  startRing(true);
  const n = el('div', { class: 'call', id: 'gringui' }, groupAvatar('', ''), el('h2', {}, convName(c)), el('p', {}, `${peer.display_name} بيرن في الجروب (${p.video ? 'فيديو' : 'صوت'})`),
    el('div', { class: 'acts' }, el('button', { class: 'ib red', onclick: clearGRing }, '✖'), el('button', { class: 'ib grn', onclick: () => { const v = gring.video; clearGRing(); joinGroupCall(c, v, false); } }, '✔')));
  document.body.append(n);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') { try { new Notification(convName(c), { body: peer.display_name + ' بيرن في الجروب', tag: 'call' }); } catch (_) {} }
  gring.timeout = setTimeout(clearGRing, RING_SECONDS * 1000);
}

// ---------- realtime ----------
let inboxRetry = 0;
function subscribeInbox() {
  if (!me) return;
  if (inbox) { try { sb.removeChannel(inbox); } catch (_) {} inbox = null; }
  inbox = sb.channel('inbox:' + me.id).on('broadcast', { event: 'sig' }, ({ payload }) => {
    if (payload && payload.t === 'cancel' && call && !call.caller && call.id === payload.callId) { toast('المكالمة فاتتك'); endCall(false); }
    else onInvite(payload);
  });
  inbox.subscribe(st => {
    if (st === 'SUBSCRIBED') inboxRetry = 0;
    else if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(st) && me) {
      const mine = inbox; clearTimeout(subscribeInbox.t);
      subscribeInbox.t = setTimeout(() => { if (me && inbox === mine) subscribeInbox(); }, Math.min(15000, 1000 * Math.pow(2, inboxRetry++)));
    }
  });
}
function ensureInbox() { if (me && (!inbox || inbox.state !== 'joined')) subscribeInbox(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) ensureInbox(); });
window.addEventListener('online', () => setTimeout(ensureInbox, 800));
setInterval(() => { if (!document.hidden) ensureInbox(); }, 20000);
function subscribeAll() {
  subscribeInbox();
  if (presenceCh) { try { sb.removeChannel(presenceCh); } catch (_) {} presenceCh = null; }
  presenceCh = sb.channel('online-' + me.id, { config: { presence: { key: me.id } } });
  presenceCh.on('presence', { event: 'sync' }, () => {
    onlineIds.clear();
    const st = presenceCh.presenceState();
    Object.keys(st).forEach(k => { if (k !== me.id) onlineIds.add(k); });
    renderSide(); const h = document.getElementById('hsub'), cc = conv(activeId); if (h && cc) h.textContent = headSub(cc);
  });
  presenceCh.subscribe(async st => { if (st === 'SUBSCRIBED') { try { await presenceCh.track({ id: me.id, at: Date.now() }); } catch (_) {} } });
  if (msgChannel) sb.removeChannel(msgChannel);
  msgChannel = sb.channel('db-' + me.id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, async ({ new: m }) => {
      let c = conv(m.conversation_id);
      if (!c) { await loadConvs(); c = conv(m.conversation_id); }
      if (!c) return;
      await loadProfiles([m.sender_id]);
      cacheMerge(m.conversation_id, [m]);
      c.last = m; convs.sort((a, b) => new Date((b.last || b).created_at) - new Date((a.last || a).created_at));
      renderSide();
      if (m.conversation_id === activeId) { renderMsgs(m.conversation_id); if (!document.hidden) markRead(m.conversation_id); }
      if (m.sender_id !== me.id && !isMuted(c)) {
        pingSound();
        if (document.hidden) { flashTitle(convName(c)); if ('Notification' in window && Notification.permission === 'granted') try { new Notification(convName(c), { body: previewText(m).slice(0, 80), tag: c.id }); } catch (_) {} }
      } else if (m.sender_id === me.id) {
        const others = c.is_group ? c.members.filter(x => x.user_id !== me.id).map(x => x.user_id) : [(c.members.find(x => x.user_id !== me.id) || {}).user_id].filter(Boolean);
        const pv = previewText(m).slice(0, 90);
        others.forEach(u => sendPush(u, { title: convName(c), body: pv, kind: 'msg', tag: 'm-' + c.id }));
      }
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'members' }, ({ new: r }) => {
      const c = conv(r.conversation_id); if (!c || !c.members) return;
      const row = c.members.find(x => x.user_id === r.user_id); if (row) row.last_read_at = r.last_read_at;
      if (r.conversation_id === activeId && r.user_id !== me.id) renderMsgs(activeId);
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'members', filter: 'user_id=eq.' + me.id }, async () => { await loadConvs(); renderSide(); renderMain(); })
    .subscribe();
  if (CAP.reactions) {
    sb.channel('react-' + me.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reactions' }, async () => { if (activeId) { await loadReactions(activeId); renderMsgs(activeId); } })
      .subscribe();
  }
  if (!noV5) {
    sb.channel('blocks-' + me.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'blocks' }, async () => { await loadBlocks(); renderSide(); renderMain(); })
      .subscribe();
  }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) stopFlash(); });

// ---------- last seen ----------
let seenTimer = null;
function startHeartbeat() {
  clearInterval(seenTimer);
  const beat = () => { if (me && (!document.hidden || call || gcall)) { try { sb.rpc('touch_seen'); } catch (_) {} if (presenceCh && presenceCh.state === 'joined') { try { presenceCh.track({ id: me.id, at: Date.now() }); } catch (_) {} } } };
  beat(); refreshSeen();
  seenTimer = setInterval(() => { beat(); refreshSeen(); setTimeout(() => { if (activeId && !rec) renderMsgs(activeId); }, 1500); loadBlocks().then(changed => { if (changed) { renderSide(); if (activeId) renderMain(); } }); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { beat(); refreshSeen(); } else { beat(); } });
  window.addEventListener('focus', () => { beat(); refreshSeen(); });
  document.addEventListener('pointerdown', () => { const t = Date.now(); if (t - (window.__lastBeat || 0) > 12000) { window.__lastBeat = t; beat(); } }, { passive: true });
  window.addEventListener('pagehide', () => { try { sb.rpc('touch_seen'); } catch (_) {} });
}

// ---------- push (Web Push) ----------
const VAPID_PUB = 'BPNaOEhgs6yCe9WwtbXUye8RbbcNvgvPQzaejF_zXEWfrtD1XEYJiJoXZz7IofOAPlnuXeCbjYp3Uox2Vvaz1Is';
const b64u8 = s => { const p = '='.repeat((4 - s.length % 4) % 4); const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...b].map(c => c.charCodeAt(0))); };
let swReg = null;
async function swReady() { if (!('serviceWorker' in navigator)) return null; try { swReg = swReg || await navigator.serviceWorker.ready; return swReg; } catch (_) { return null; } }
async function pushSubscribe(silent) {
  if (!me || !('PushManager' in window) || !('Notification' in window)) return false;
  if (silent && Notification.permission === 'default') return false;
  const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission().catch(() => 'denied');
  if (perm !== 'granted') return false;
  const reg = await swReady(); if (!reg) return false;
  let sub = await reg.pushManager.getSubscription().catch(() => null);
  if (!sub) { try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u8(VAPID_PUB) }); } catch (e) { return false; } }
  const j = sub.toJSON ? sub.toJSON() : { endpoint: sub.endpoint, keys: {} }; const k = j.keys || {};
  try { await sb.from('push_subs').upsert({ user_id: me.id, endpoint: j.endpoint, p256dh: k.p256dh, auth: k.auth, ua: String(navigator.userAgent).slice(0, 180) }, { onConflict: 'endpoint' }); } catch (_) { return false; }
  return true;
}
function pushBanner() {
  if (!me || !('Notification' in window) || !('PushManager' in window) || Notification.permission !== 'default') return;
  if (localStorage.getItem('pushAsk') === 'no') return;
  if (document.getElementById('pushbar')) return;
  const bar = el('div', { id: 'pushbar', style: 'position:fixed;left:10px;right:10px;bottom:12px;z-index:140;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:#15161c;border:1px solid #D9B26A55;color:#EDE7DA;font-size:13px;box-shadow:0 10px 30px #0009' },
    el('span', { style: 'flex:1;line-height:1.5' }, 'فعّل الإشعارات عشان المكالمات والرسايل توصلك والتطبيق مقفول'),
    el('button', { class: 'btn', style: 'padding:6px 12px;font-size:13px', onclick: async () => { const ok = await pushSubscribe(false); toast(ok ? 'الإشعارات اتفعّلت' : 'المتصفح رفض الإشعارات'); bar.remove(); } }, 'تفعيل'),
    el('button', { class: 'ib', onclick: () => { localStorage.setItem('pushAsk', 'no'); bar.remove(); } }, '✖'));
  document.body.append(bar);
}
async function pushState() {
  try { const reg = await swReady(); const sub = reg && await reg.pushManager.getSubscription(); return !!(sub && 'Notification' in window && Notification.permission === 'granted'); } catch (_) { return false; }
}
async function pushUnsubscribe() {
  try {
    const reg = await swReady(); const sub = reg && await reg.pushManager.getSubscription();
    if (sub) { try { await sb.from('push_subs').delete().eq('endpoint', sub.endpoint); } catch (_) {} try { await sub.unsubscribe(); } catch (_) {} }
    else if (me) { try { await sb.from('push_subs').delete().eq('user_id', me.id); } catch (_) {} }
    return true;
  } catch (_) { return false; }
}
async function sendPush(to, payload) {
  if (!to) return;
  try {
    const { data } = await sb.auth.getSession(); const s = data && data.session; if (!s) return;
    await fetch(cfg.SUPABASE_URL + '/functions/v1/push', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token, apikey: cfg.SUPABASE_ANON_KEY }, body: JSON.stringify(Object.assign({ to: to }, payload)) });
  } catch (_) {}
}
let titleTimer = null;
function flashTitle(t) { clearInterval(titleTimer); let on = false; document.title = '● ' + t; titleTimer = setInterval(() => { on = !on; document.title = (on ? '● ' : '○ ') + t; }, 900); }
function stopFlash() { clearInterval(titleTimer); titleTimer = null; document.title = NAME; }

// ---------- install (PWA) ----------
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
function installRow() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) return null;
  if (installEvt) return el('button', { class: 'btn', onclick: async () => { installEvt.prompt(); installEvt = null; } }, '⬇️ ثبّت ' + NAME + ' على الجهاز');
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return el('div', { class: 'hint' }, ios ? 'التثبيت على الآيفون: افتح الموقع في Safari، اضغط زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية».' : 'التثبيت: من قايمة المتصفح، اختار «تثبيت التطبيق» أو «Install app».');
}

// ---------- boot ----------
async function start(session) {
  if (!session) { me = null; $app.replaceChildren(authView()); return; }
  const { data } = await sb.from('profiles').select('id,username,display_name,color,avatar,last_seen').eq('id', session.user.id).single();
  if (!data) { toast('الحساب اتعمل بس فيه حاجة ناقصة، جرب تدخل تاني'); await sb.auth.signOut(); return; }
  me = data; profiles[me.id] = me; activeId = null;
  await Promise.all([loadBlocks(), loadConvs()]);
  shell(); subscribeAll(); syncGroupChannels(); startHeartbeat(); refreshSeen();
  if (noV5) setTimeout(() => toast('في حاجات جديدة لسه بتتحمّل، استنى لحظة'), 1200);
  pushBanner();
  if ('Notification' in window && Notification.permission === 'granted') pushSubscribe(true);
}
let booted = false;
sb.auth.onAuthStateChange((ev, session) => {
  if (ev === 'INITIAL_SESSION' || ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') {
    if (ev === 'SIGNED_IN' && booted && me && session && session.user.id === me.id) return; // token refresh
    booted = true; setTimeout(() => start(session), 0);
  }
});
})();
