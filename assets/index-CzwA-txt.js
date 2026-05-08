(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e){if(this.root=typeof e==`string`?document.querySelector(e):e,!this.root)throw Error(`Component root not found: ${e}`);this._bindings=[]}on(e,t,n,r){e.addEventListener(t,n,r),this._bindings.push(()=>e.removeEventListener(t,n,r))}q(e){return this.root.querySelector(e)}qa(e){return[...this.root.querySelectorAll(e)]}destroy(){this._bindings.forEach(e=>e()),this._bindings.length=0}},t=[{name:`WhatsApp`,emoji:`💬`,algo:`AES-256 (Signal)`},{name:`iMessage`,emoji:`📱`,algo:`AES-128`},{name:`1Password`,emoji:`🔑`,algo:`AES-256-GCM`},{name:`Bitwarden`,emoji:`🛡️`,algo:`AES-256-CBC`},{name:`Wi-Fi (WPA2/3)`,emoji:`📶`,algo:`AES-CCMP/GCMP`},{name:`HTTPS`,emoji:`🌐`,algo:`AES-GCM, ChaCha20`},{name:`Telegram Secret`,emoji:`✈️`,algo:`AES-256 IGE`},{name:`Signal`,emoji:`🔒`,algo:`AES-256 (Double Ratchet)`},{name:`Zoom E2E`,emoji:`🎥`,algo:`AES-256-GCM`},{name:`BitLocker`,emoji:`💿`,algo:`AES-XTS`},{name:`FileVault`,emoji:`🍎`,algo:`AES-XTS`},{name:`ZIP/7z 잠금`,emoji:`🗂️`,algo:`AES-256`}],n=class extends e{constructor(e){super(e),this.render()}render(){this.root.innerHTML=t.map(e=>`
      <div class="app-card" role="listitem" tabindex="0" aria-label="${e.name} — ${e.algo}">
        <div class="app-emoji" aria-hidden="true">${e.emoji}</div>
        <div class="app-name">${e.name}</div>
        <div class="app-algo">${e.algo}</div>
      </div>
    `).join(``)}},r=`
<svg class="lock-svg" viewBox="0 0 64 64" aria-hidden="true">
  <path d="M22 28V18a10 10 0 0120 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <rect x="14" y="28" width="36" height="28" rx="4" fill="var(--surface-2)" stroke="currentColor" stroke-width="2"/>
  <circle cx="32" cy="42" r="4" fill="var(--accent)"/>
</svg>`,i=`
<svg class="lock-svg" viewBox="0 0 64 64" aria-hidden="true">
  <path d="M22 28V18a10 10 0 0120 0v10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <rect x="14" y="28" width="36" height="28" rx="4" fill="var(--accent)" stroke="currentColor" stroke-width="2"/>
  <circle cx="32" cy="42" r="4" fill="#0F172A"/>
</svg>`,a=class extends e{constructor(e){super(e),this.locked=!1,this.key=`7C-3F-A1-B9`,this.render()}render(){this.root.innerHTML=`
      <div class="lock-card" id="lock-sender">
        <div>${this.locked?i:r}</div>
        <div class="lock-action">
          <span>송신자</span>
          <span aria-hidden="true">→</span>
          <span class="lock-key">키 ${this.key}</span>
        </div>
        <p style="margin-top:var(--s2);font-size:var(--fs-100);color:var(--muted)">
          ${this.locked?`잠금 — 키 없이는 못 엶`:`평문 — 누구나 읽을 수 있음`}
        </p>
        <button class="btn btn--primary" id="toggle-lock" aria-pressed="${this.locked}">
          ${this.locked?`🔓 같은 키로 풀기`:`🔒 같은 키로 잠그기`}
        </button>
      </div>
      <div class="lock-arrow" aria-hidden="true">⇄</div>
      <div class="lock-card" id="lock-receiver">
        <div>${this.locked?i:r}</div>
        <div class="lock-action">
          <span class="lock-key">키 ${this.key}</span>
          <span aria-hidden="true">→</span>
          <span>수신자</span>
        </div>
        <p style="margin-top:var(--s2);font-size:var(--fs-100);color:var(--muted)">
          ${this.locked?`같은 키 보유 → 풀 수 있음`:`대기 중`}
        </p>
      </div>
    `,this.on(this.q(`#toggle-lock`),`click`,()=>this.toggle())}toggle(){this.locked=!this.locked,this.render()}};function o(e,t){let n=(t%26+26)%26;return[...e].map(e=>{let t=e.charCodeAt(0);return t>=65&&t<=90?String.fromCharCode((t-65+n)%26+65):t>=97&&t<=122?String.fromCharCode((t-97+n)%26+97):e}).join(``)}var s=class extends e{constructor(e){super(e),this.shift=3,this.text=`Hello Crypto`,this.render()}render(){this.root.innerHTML=`
      <div class="caesar-control">
        <span class="caesar-label" id="caesar-label">키 (시프트)</span>
        <input type="range" id="caesar-shift" min="0" max="25" step="1" value="${this.shift}"
               aria-labelledby="caesar-label" />
        <output class="caesar-shift-out" id="caesar-shift-out" aria-live="polite">+${this.shift}</output>
      </div>
      <div>
        <label for="caesar-text" class="caesar-label" style="display:block;margin-bottom:var(--s2)">
          평문 (영문만)
        </label>
        <input id="caesar-text" class="caesar-textinput" type="text"
               value="${this.text}" maxlength="80" autocomplete="off" />
      </div>
      <div class="caesar-result" aria-live="polite">
        <div class="caesar-row caesar-row--plain">
          <span class="caesar-row-label">평문</span>
          <span class="caesar-row-text" id="caesar-plain">${this.text}</span>
        </div>
        <div class="caesar-row caesar-row--cipher">
          <span class="caesar-row-label">암호문</span>
          <span class="caesar-row-text" id="caesar-cipher">${o(this.text,this.shift)}</span>
        </div>
      </div>
    `,this.on(this.q(`#caesar-shift`),`input`,e=>{this.shift=parseInt(e.target.value,10),this.update()}),this.on(this.q(`#caesar-text`),`input`,e=>{this.text=e.target.value,this.update()})}update(){this.q(`#caesar-shift-out`).textContent=`+`+this.shift,this.q(`#caesar-plain`).textContent=this.text,this.q(`#caesar-cipher`).textContent=o(this.text,this.shift)}},c=class extends e{constructor(e){super(e),this.data=[1,0,1,1,0,1,0,1],this.key=[0,1,1,0,1,0,1,1],this.render()}result(){return this.data.map((e,t)=>e^this.key[t])}decoded(){return this.result().map((e,t)=>e^this.key[t])}render(){let e=this.result(),t=this.decoded(),n=t.every((e,t)=>e===this.data[t]);this.root.innerHTML=`
      <div class="xor-grid" role="grid" aria-label="XOR 인터랙티브">
        ${this.makeRow(`데이터`,this.data,`data`,!0)}
        ${this.makeRow(`키 (XOR)`,this.key,`key`,!0,`xor-row--key`)}
        ${this.makeRow(`= 암호문`,e,`result`,!1,`xor-row--result`)}
      </div>
      <div class="xor-status" aria-live="polite">
        암호문에 같은 키를 또 XOR 하면? →
        <span style="color:var(--ok);font-weight:600">
          ${t.join(` `)} ${n?`✓ 데이터와 동일`:``}
        </span>
      </div>
    `,this.qa(`.xor-bit[data-row="data"], .xor-bit[data-row="key"]`).forEach(e=>{this.on(e,`click`,()=>this.toggle(e)),this.on(e,`keydown`,t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),this.toggle(e))})})}makeRow(e,t,n,r,i=``){return`
      <div class="xor-row ${i}" role="row">
        <span class="xor-row-label">${e}</span>
        ${t.map((t,i)=>`
          <button class="xor-bit"
                  type="button"
                  data-row="${n}" data-idx="${i}" data-on="${t===1}"
                  ${r?``:`tabindex="-1" disabled`}
                  aria-label="${e} ${i+1}번째 비트 ${t}"
                  role="gridcell">${t}</button>
        `).join(``)}
      </div>
    `}toggle(e){let t=e.dataset.row,n=parseInt(e.dataset.idx,10);t===`data`&&(this.data[n]^=1),t===`key`&&(this.key[n]^=1),this.render()}};function l(e){return[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``)}function u(e){return new TextEncoder().encode(e)}function d(e){return new TextDecoder().decode(e)}var f=[{id:`sub`,label:`SubBytes (치환)`},{id:`shift`,label:`ShiftRows (행 이동)`},{id:`mix`,label:`MixColumns (열 섞기)`},{id:`addkey`,label:`AddRoundKey (키 더하기)`}],p=10;function m(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0,t&255)}var h=class extends e{constructor(e){super(e),this.state=new Uint8Array(16);let t=m(12648430);for(let e=0;e<16;e++)this.state[e]=t();this.round=0,this.phaseIdx=0,this.playing=!1,this.timer=null,this.activeIdx=-1,this.render()}render(){this.root.innerHTML=`
      <div class="aes-controls" role="toolbar" aria-label="AES 라운드 컨트롤">
        <button class="btn btn--primary" id="aes-play">▶ 재생</button>
        <button class="btn btn--ghost" id="aes-step">⏭ 한 단계</button>
        <button class="btn btn--ghost" id="aes-reset">↺ 리셋</button>
        <span class="aes-status" id="aes-status">라운드 ${this.round}/${p} · 대기</span>
      </div>
      <div class="aes-board">
        <div>
          <div class="aes-phase-label" id="aes-phase">${this.phaseLabel()}</div>
          <div class="byte-grid" id="aes-grid" role="grid" aria-label="AES 4x4 상태 행렬"></div>
        </div>
        <div class="aes-arrow" aria-hidden="true">→</div>
        <div>
          <div class="aes-phase-label">현재 위상</div>
          <div style="margin-top:var(--s2);text-align:center">
            ${f.map((e,t)=>`
              <div class="aes-phase-step ${t===this.phaseIdx?`aes-phase-active`:``}"
                   style="font-family:var(--ff-mono);padding:var(--s1) 0;font-size:var(--fs-100);
                          color:${t===this.phaseIdx?`var(--accent)`:`var(--muted)`}">
                ${t+1}. ${e.label}
              </div>
            `).join(``)}
          </div>
        </div>
      </div>
    `,this.renderGrid(),this.on(this.q(`#aes-play`),`click`,()=>this.toggle()),this.on(this.q(`#aes-step`),`click`,()=>this.step()),this.on(this.q(`#aes-reset`),`click`,()=>this.reset())}phaseLabel(){return`${f[this.phaseIdx].label}`}renderGrid(){let e=this.q(`#aes-grid`);e.innerHTML=``;for(let t=0;t<16;t++){let n=document.createElement(`div`);n.className=`byte-cell`+(t===this.activeIdx?` is-active`:``),n.setAttribute(`role`,`gridcell`),n.textContent=this.state[t].toString(16).padStart(2,`0`).toUpperCase(),e.appendChild(n)}}toggle(){this.playing=!this.playing,this.q(`#aes-play`).textContent=this.playing?`⏸ 일시정지`:`▶ 재생`,this.playing?this.timer=setInterval(()=>this.step(),600):this.timer&&=(clearInterval(this.timer),null)}step(){this.applyPhase(),this.phaseIdx=(this.phaseIdx+1)%f.length,this.phaseIdx===0&&(this.round=Math.min(this.round+1,p),this.round>=p&&this.playing&&this.toggle()),this.q(`#aes-phase`).textContent=this.phaseLabel(),this.q(`#aes-status`).textContent=`라운드 ${this.round}/${p} · ${f[this.phaseIdx].label}`,this.renderGrid(),this.qa(`.aes-phase-step`).forEach((e,t)=>{e.classList.toggle(`aes-phase-active`,t===this.phaseIdx),e.style.color=t===this.phaseIdx?`var(--accent)`:`var(--muted)`})}applyPhase(){let e=f[this.phaseIdx].id,t=new Uint8Array(this.state);if(e===`sub`){for(let e=0;e<16;e++)t[e]=(this.state[e]<<1|this.state[e]>>7)&255;this.activeIdx=(this.activeIdx+1)%16}else if(e===`shift`){for(let e=0;e<4;e++)for(let n=0;n<4;n++)t[e*4+n]=this.state[e*4+(n+e)%4];this.activeIdx=-1}else if(e===`mix`){for(let e=0;e<4;e++){let n=0;for(let t=0;t<4;t++)n^=this.state[t*4+e];for(let r=0;r<4;r++)t[r*4+e]=(this.state[r*4+e]^n)&255}this.activeIdx=-1}else if(e===`addkey`){let e=m((42300^this.round)>>>0);for(let n=0;n<16;n++)t[n]=(this.state[n]^e())&255;this.activeIdx=-1}this.state=t}reset(){this.playing&&this.toggle();let e=m(12648430);for(let t=0;t<16;t++)this.state[t]=e();this.round=0,this.phaseIdx=0,this.activeIdx=-1,this.render()}destroy(){this.timer&&clearInterval(this.timer),super.destroy()}hex(){return l(this.state)}},g=`00000000222222220000000000000000.00000022222222222200000000000000.00000222222222222220000000000000.00002222222222222222000000000000.00022222111111122222200000000000.00222221111111111122220000000000.02222111122112211112222000000000.02221111122112211111222200000000.22221111122112211111122200000000.22221111122112211111122200000000.22221111111111111111122200000000.22222111111111111111222220000000.22222211111111111112222200000000.22222221111111111122222200000000.22222222222222222222222200000000.22222223333333333322222200000000.22222223333333333322222200000000.22222222333333333222222200000000.22222222233333332222222200000000.22222222222222222222222200000000.22222222222222222222222200000000.22222222222222222222222200000000.02222222222222222222222000000000.02222222222222222222222000000000.00222222222222222222220000000000.00022222222222222222200000000000.00002222222222222222000000000000.00000222222222222220000000000000.00000022222222222200000000000000.00000002222222222000000000000000.00000000022222200000000000000000.00000000000000000000000000000000`.split(`.`);function _(e){let t=e.getContext(`2d`),n=e.width,r=new Map,i=n/32;for(let e=0;e<32;e+=4)for(let n=0;n<32;n+=4){let a=``;for(let t=e;t<e+4;t++)for(let e=n;e<n+4;e++)a+=g[t][e];let o;if(r.has(a))o=r.get(a);else{let e=0;for(let t=0;t<a.length;t++)e=(e<<5)-e+a.charCodeAt(t)>>>0;o=`#${(e&16777215).toString(16).padStart(6,`0`)}`,r.set(a,o)}t.fillStyle=o,t.fillRect(n*i,e*i,4*i+.5,4*i+.5)}}function v(e){let t=e.getContext(`2d`),n=e.width,r=e.height,i=t.createImageData(n,r),a=i.data,o=65536;for(let e=0;e<a.length;e+=o){let t=Math.min(o,a.length-e),n=new Uint8Array(t);crypto.getRandomValues(n),a.set(n,e)}for(let e=3;e<a.length;e+=4)a[e]=255;t.putImageData(i,0,0)}var y=class extends e{constructor(e){super(e),this.render()}render(){this.root.innerHTML=`
      <div class="modes-card modes-card--bad">
        <h3>ECB 모드 (피해야 할)</h3>
        <canvas class="modes-canvas" id="ecb-canvas" width="256" height="256"
                aria-label="ECB로 암호화한 펭귄 — 패턴이 보임"></canvas>
        <p>같은 평문 블록 → 같은 암호문 블록.<br/>이미지 윤곽이 그대로 드러남.</p>
      </div>
      <div class="modes-card modes-card--good">
        <h3>CBC / GCM 모드 (안전한)</h3>
        <canvas class="modes-canvas" id="cbc-canvas" width="256" height="256"
                aria-label="CBC/GCM으로 암호화 — 무작위 노이즈"></canvas>
        <p>매 블록 IV/체이닝으로 다르게 처리.<br/>패턴이 사라짐.</p>
      </div>
    `,this.draw()}draw(){_(this.q(`#ecb-canvas`)),v(this.q(`#cbc-canvas`))}},b=2e5,x=256,S=16,C=12;async function w(e,t){let n=await crypto.subtle.importKey(`raw`,u(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:t,iterations:b,hash:`SHA-256`},n,{name:`AES-GCM`,length:x},!1,[`encrypt`,`decrypt`])}async function T(e,t){if(!t)throw Error(`비밀번호를 입력하세요.`);let n=crypto.getRandomValues(new Uint8Array(S)),r=crypto.getRandomValues(new Uint8Array(C)),i=await w(t,n),a=await crypto.subtle.encrypt({name:`AES-GCM`,iv:r},i,u(e));return{salt:n,iv:r,ciphertext:new Uint8Array(a)}}async function E(e,t,n,r){if(!t)throw Error(`비밀번호를 입력하세요.`);let i=await w(t,n),a=await crypto.subtle.decrypt({name:`AES-GCM`,iv:r},i,e);return d(new Uint8Array(a))}var D=class extends e{constructor(e){super(e),this.last=null,this.render()}render(){this.root.innerHTML=`
      <div class="tryit-grid">
        <div class="tryit-field">
          <label for="tryit-text">평문 (한글 ok)</label>
          <textarea id="tryit-text" rows="4" autocomplete="off">친구야, 이건 비밀이야 🤫</textarea>
        </div>
        <div class="tryit-field">
          <label for="tryit-pw">비밀번호 (키)</label>
          <input id="tryit-pw" type="text" value="open-sesame-2026" autocomplete="off" />
          <p class="tryit-msg">실전에서는 비밀번호를 절대 화면에 노출하지 않습니다.</p>
        </div>
      </div>
      <div class="tryit-actions">
        <button class="btn btn--primary" id="tryit-encrypt">🔒 AES-256-GCM 암호화</button>
        <button class="btn btn--ghost" id="tryit-decrypt" disabled>🔓 같은 비번으로 복호화</button>
      </div>
      <dl class="tryit-output" id="tryit-output">
        <dt>상태</dt>
        <dd class="is-plain">대기 중 — 위 버튼을 눌러 시작</dd>
      </dl>
      <div class="tryit-msg" id="tryit-msg" aria-live="polite"></div>
    `,this.on(this.q(`#tryit-encrypt`),`click`,()=>this.runEncrypt()),this.on(this.q(`#tryit-decrypt`),`click`,()=>this.runDecrypt())}setMsg(e,t=``){let n=this.q(`#tryit-msg`);n.textContent=e,n.className=`tryit-msg `+t}async runEncrypt(){let e=this.q(`#tryit-text`).value,t=this.q(`#tryit-pw`).value;this.setMsg(`암호화 중... (PBKDF2 200,000 라운드 → AES-GCM)`);try{let n=await T(e,t);this.last=n;let r=this.q(`#tryit-output`);r.innerHTML=`
        <dt>알고리즘</dt><dd>AES-256-GCM (PBKDF2 / SHA-256 / 200,000 iter)</dd>
        <dt>Salt (16바이트, 매번 다름)</dt><dd>${l(n.salt)}</dd>
        <dt>IV (12바이트, 매번 다름)</dt><dd>${l(n.iv)}</dd>
        <dt>암호문 (헥스)</dt><dd>${l(n.ciphertext)}</dd>
      `,this.q(`#tryit-decrypt`).disabled=!1,this.setMsg(`✓ 암호화 성공. 같은 비밀번호로만 복호화 가능합니다.`,`is-ok`)}catch(e){this.setMsg(`✗ `+e.message,`is-err`)}}async runDecrypt(){if(!this.last)return;let e=this.q(`#tryit-pw`).value;this.setMsg(`복호화 중...`);try{let t=await E(this.last.ciphertext,e,this.last.salt,this.last.iv),n=this.q(`#tryit-output`);n.innerHTML+=`
        <dt>복호화 결과</dt>
        <dd class="is-plain">${t.replace(/[<>&]/g,e=>({"<":`&lt;`,">":`&gt;`,"&":`&amp;`})[e])}</dd>
      `,this.setMsg(`✓ 복호화 성공! 평문이 되돌아왔습니다.`,`is-ok`)}catch{this.setMsg(`✗ 복호화 실패 — 비밀번호가 다르거나 데이터가 변조됨.`,`is-err`)}}},O=[{q:`"대칭 키" 암호의 가장 중요한 특징은?`,choices:[`잠그는 키와 푸는 키가 다르다`,`잠그는 키와 푸는 키가 같다`,`키가 필요 없다`,`키가 자동으로 생성된다`],answer:1,hint:`"대칭" = 양쪽이 같다는 뜻이에요.`},{q:`다음 중 대칭 키 암호 알고리즘은?`,choices:[`RSA`,`ECDSA`,`AES`,`SHA-256`],answer:2,hint:`AES = Advanced Encryption Standard. SHA는 해시, RSA/ECDSA는 비대칭.`},{q:`XOR(XOR(데이터, 키), 키) 의 결과는?`,choices:[`항상 0`,`데이터`,`키`,`랜덤한 값`],answer:1,hint:`같은 키로 두 번 XOR → 자기 자신으로 돌아옵니다.`},{q:`AES-GCM에서 IV(Initialization Vector)를 매번 새로 만드는 이유?`,choices:[`속도가 빨라져서`,`메모리를 아끼려고`,`같은 평문이 같은 암호문이 되지 않게`,`CPU 호환성 때문에`],answer:2,hint:`같은 IV 재사용 시 GCM은 평문이 누출됩니다 — 절대 금지.`},{q:`"펭귄 사진"이 보여준 ECB 모드의 문제는?`,choices:[`암호화 속도가 느리다`,`같은 블록이 같은 암호로 → 패턴이 그대로 보인다`,`키가 너무 길다`,`복호화가 안 된다`],answer:1,hint:`같은 입력 → 같은 출력 = 윤곽이 드러남.`}],k=class extends e{constructor(e){super(e),this.answers=Array(O.length).fill(null),this.render()}render(){this.root.innerHTML=O.map((e,t)=>`
      <fieldset class="quiz-card" data-q="${t}">
        <legend class="quiz-question">
          <span class="q-num">Q${t+1}.</span>${e.q}
        </legend>
        <ul class="quiz-choices">
          ${e.choices.map((e,n)=>`
            <li>
              <label class="quiz-choice">
                <input type="radio" name="q${t}" value="${n}" />
                <span>${e}</span>
              </label>
            </li>
          `).join(``)}
        </ul>
        <div class="quiz-feedback" hidden></div>
      </fieldset>
    `).join(``)+`
      <div class="quiz-summary" id="quiz-summary" hidden>
        <p>점수</p>
        <div class="score" id="quiz-score">0/${O.length}</div>
        <p id="quiz-summary-msg" style="margin-top:var(--s3);color:var(--muted)"></p>
      </div>
    `,this.qa(`input[type="radio"]`).forEach(e=>{this.on(e,`change`,()=>this.handle(e))})}handle(e){let t=e.closest(`.quiz-card`),n=parseInt(t.dataset.q,10),r=parseInt(e.value,10);if(this.answers[n]!==null)return;this.answers[n]=r;let i=O[n].answer,a=t.querySelector(`.quiz-feedback`);[...t.querySelectorAll(`.quiz-choice`)].forEach((e,t)=>{e.classList.remove(`is-correct`,`is-wrong`),t===i?e.classList.add(`is-correct`):t===r&&e.classList.add(`is-wrong`)}),r===i?(a.textContent=`✓ 정답!`,a.className=`quiz-feedback is-ok`):(a.textContent=`✗ 힌트: `+O[n].hint,a.className=`quiz-feedback is-err`),a.hidden=!1,t.querySelectorAll(`input`).forEach(e=>e.disabled=!0),this.maybeSummary()}maybeSummary(){if(this.answers.some(e=>e===null))return;let e=this.answers.filter((e,t)=>e===O[t].answer).length;this.q(`#quiz-score`).textContent=`${e}/${O.length}`,this.q(`#quiz-summary`).hidden=!1;let t=``;t=e===O.length?`완벽합니다! 핵심을 모두 이해했어요.`:e>=4?`훌륭합니다. 기본은 확실합니다.`:e>=2?`좋은 시작이에요. 위 섹션을 다시 한 번 만져보세요.`:`괜찮아요. AES 라운드 투어를 한 번 더 재생해보세요.`,this.q(`#quiz-summary-msg`).textContent=t}},A=[{h:`대칭 = 같은 키`,p:`잠그는 키와 푸는 키가 동일. 양쪽이 미리 공유해야 함.`},{h:`XOR이 핵심`,p:`같은 키로 두 번 XOR하면 원래대로 — 모든 대칭암호의 뿌리.`},{h:`AES = 반복`,p:`SubBytes → ShiftRows → MixColumns → AddRoundKey 를 10~14회 반복.`},{h:`모드를 잘 골라`,p:`실전에서는 AES-GCM. ECB는 절대 금지.`}],j=class extends e{constructor(e){super(e),this.root.innerHTML=A.map(e=>`
      <article class="recap-card">
        <h3>${e.h}</h3>
        <p>${e.p}</p>
      </article>
    `).join(``)}},M=class extends e{constructor(e,{sections:t}={}){super(e),this.sections=t,this.render(),this.observe()}render(){let e=document.getElementById(`toc-list`);e&&(e.innerHTML=this.sections.map(e=>`
      <li data-id="${e.id}"><a href="#${e.id}">${e.title}</a></li>
    `).join(``))}observe(){let e=document.getElementById(`toc-list`);if(!e||!(`IntersectionObserver`in window))return;let t=new IntersectionObserver(t=>{t.forEach(t=>{let n=t.target.id,r=e.querySelector(`li[data-id="${n}"]`);r&&(t.isIntersecting&&(e.querySelectorAll(`li`).forEach(e=>e.classList.remove(`is-current`)),r.classList.add(`is-current`)),t.intersectionRatio>.4&&r.classList.add(`is-done`))}),this.updateProgress()},{threshold:[0,.4,.6]});this.sections.forEach(e=>{let n=document.getElementById(e.id);n&&t.observe(n)}),this._io=t}updateProgress(){let e=document.getElementById(`toc-list`);if(!e)return;let t=this.sections.length,n=e.querySelectorAll(`li.is-done`).length,r=Math.round(n/t*100),i=document.getElementById(`progress-fill`);i&&(i.style.width=r+`%`);let a=i&&i.parentElement;a&&a.setAttribute(`aria-valuenow`,String(r))}destroy(){this._io&&this._io.disconnect(),super.destroy()}},N=[{id:`hero`,title:`시작`},{id:`why`,title:`왜 중요한가`},{id:`intuition`,title:`직관`},{id:`caesar`,title:`시저 암호`},{id:`xor`,title:`XOR`},{id:`aes-tour`,title:`AES 투어`},{id:`modes`,title:`운영 모드`},{id:`tryit`,title:`직접 해보기`},{id:`quiz`,title:`퀴즈`},{id:`recap`,title:`요약`}];function P(){new n(`#app-grid`),new a(`#lock-stage`),new s(`#caesar-stage`),new c(`#xor-stage`);let e=new h(`#aes-stage`);new y(`#modes-stage`),new D(`#tryit-stage`),new k(`#quiz-stage`),new j(`#recap-grid`),new M(document.querySelector(`.toc-rail`),{sections:N});let t=document.getElementById(`kbd-help`);document.getElementById(`kbd-help-btn`).addEventListener(`click`,()=>t.showModal()),document.addEventListener(`keydown`,n=>{if(!n.target.matches(`input, textarea`)){if(n.key===`?`&&(n.preventDefault(),t.open?t.close():t.showModal()),n.key===` `){let t=document.getElementById(`aes-stage`);t&&t.getBoundingClientRect().top<window.innerHeight&&t.getBoundingClientRect().bottom>0&&(n.preventDefault(),e.toggle())}n.key===`ArrowRight`&&e.step(),(n.key===`r`||n.key===`R`)&&e.reset()}})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,P):P();