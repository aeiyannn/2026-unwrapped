'use client';

import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    if (window.__aitcInit) return;
    window.__aitcInit = true;
    import('../lib/app').then((m) => m.init());
  }, []);

  return (
    <>
      <main id="home" className="wrap">
        <header className="nav">
          <div className="lockup"><span className="lg" aria-hidden="true">✦</span>2026 Unwrapped</div>
          <nav className="navr" aria-label="Site">
            <a href="#how">How it works</a><a href="#rules">Scoring</a><a href="#creator">Creator</a>
            <button className="pill musicBtn" type="button" aria-pressed="false"><span className="eq" aria-hidden="true"><i></i><i></i><i></i></span><span className="mt">Music off</span></button>
          </nav>
        </header>

        <section className="hero-grid">
          <div className="left">
            <span className="eyebrow">2026 EDITION</span>
            <h1 className="hero">Your year<br />in <em>code.</em></h1>
            <p className="lead">Type your GitHub username (and LinkedIn if you like). We replay your 2026 as a story, then you tear open a holographic card pack and get a collectible card to share and battle with.</p>

            <form id="form" noValidate>
              <div className="two">
                <div>
                  <label htmlFor="gh">GitHub username</label>
                  <div className="hero-input"><span aria-hidden="true">@</span>
                    <input id="gh" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false" placeholder="github-username" required /></div>
                </div>
                <div>
                  <label htmlFor="li">LinkedIn username <small>(optional)</small></label>
                  <div className="hero-input"><span aria-hidden="true">in/</span>
                    <input id="li" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false" placeholder="linkedin-username" /></div>
                </div>
              </div>
              <button className="btn primary big" id="go" type="submit">Unwrap →</button>
              <div className="links">
                <button id="sample" type="button">Watch a demo →</button><span>or try</span>
                <button type="button" className="chip" data-u="torvalds">@torvalds</button>
                <button type="button" className="chip" data-u="gaearon">@gaearon</button>
                <button type="button" className="chip" data-u="sindresorhus">@sindresorhus</button>
              </div>
              <div id="msg" role="alert" aria-live="assertive"></div>
              <details id="liBox">
                <summary>More options: photo, headline, likes, token</summary>
                <label htmlFor="likes" style={{marginTop:'14px'}}>LinkedIn likes in 2026 <small>(enter by hand, needed for the Influence stat)</small></label>
                <input id="likes" type="number" inputMode="numeric" min="0" step="1" placeholder="e.g. 850" />
                <label htmlFor="headline" style={{marginTop:'14px'}}>Headline on the card <small>(optional, e.g. your job title; defaults to your GitHub name and company)</small></label>
                <input id="headline" maxLength="56" placeholder="Staff Engineer at Acme" />
                <span className="fine">Or import your own LinkedIn data export: <label className="linkfile">choose Profile.csv<input id="liCsv" type="file" accept=".csv,text/csv" hidden /></label>. Read in your browser only; nothing is uploaded.</span>
                <label style={{marginTop:'14px'}}>Photo on the card</label>
                <div className="choice" role="radiogroup" aria-label="Photo source">
                  <label><input type="radio" name="photo" value="github" defaultChecked /> GitHub photo</label>
                  <label id="liPhotoOpt" hidden><input type="radio" name="photo" value="linkedin" /> LinkedIn photo</label>
            <label><input type="radio" name="photo" value="upload" /> Upload mine</label>
                  <label><input type="radio" name="photo" value="none" /> No photo</label>
                </div>
                <div className="liconn" id="liConn">
            <a className="btn" id="liConnect" href="/api/linkedin/login">Connect LinkedIn (official sign-in)</a>
            <span className="fine" id="liStatus">Optional: LinkedIn's own API shares your name and photo after you approve it.</span>
          </div>
          <input id="photoFile" type="file" accept="image/*" hidden aria-label="Upload your photo" />
                <p className="fine" style={{marginTop:'10px'}}>LinkedIn doesn't let apps read profiles or photos, so this app never contacts LinkedIn. Your photo comes from GitHub or from a file you pick (it stays in your browser). Headline and likes are what you type.</p>
                <label htmlFor="tok" style={{marginTop:'14px'}}>GitHub token <small>(optional, raises GitHub's rate limit and unlocks the busiest-month stat)</small></label>
                <input id="tok" type="password" autoComplete="off" spellCheck="false" placeholder="Fine-grained token with no permissions" />
                <p className="fine" style={{marginTop:'10px'}}>Create one at github.com/settings/personal-access-tokens with <b>no permissions</b>. It stays in this tab's session storage and is only sent to api.github.com.</p>
              </details>
              <button className="linkbtn" id="motionBtn" type="button" hidden></button>
            </form>
          </div>
          <div className="right">
            <canvas id="hero3d" aria-hidden="true"></canvas>
            <p className="cap" style={{textAlign:'center'}}>SAMPLE CARD · DEMO DATA · MOVE YOUR POINTER</p>
          </div>
        </section>

        <section className="sec" id="how">
          <div className="k">How it works</div><h3>Three taps to a card.</h3>
          <div className="cards3">
            <div className="tile"><span className="n">01</span><b>Unwrap</b><p>We read your public 2026 GitHub activity: commits, merged PRs and new repos. Nothing is made up.</p></div>
            <div className="tile"><span className="n">02</span><b>Open the pack</b><p>A 3D pack shakes and tears open. Your card spins out with a foil that shifts as you tilt it.</p></div>
            <div className="tile"><span className="n">03</span><b>Share &amp; battle</b><p>Download the PNG, post it to LinkedIn on web or in the app, or battle a friend stat by stat.</p></div>
          </div>
        </section>

        <section className="sec" id="rules">
          <div className="k">Scoring</div><h3>How your card is built.</h3>
          <div className="rules">
            <div className="tile"><b>Class</b><ul><li>Claude signatures: Claude Whisperer</li><li>Devin: Devin Commander</li><li>Copilot: Copilot Captain</li><li>None found: Solo Coder</li></ul><p style={{marginTop:'8px'}}>From your latest 100 public 2026 commit messages.</p></div>
            <div className="tile"><b>Stats (1–99)</b><ul><li>Shipping: commits, target 1,000</li><li>Teamwork: merged PRs, target 100</li><li>Creativity: new repos, target 20</li><li>Influence: LinkedIn likes, target 2,000</li></ul></div>
            <div className="tile"><b>Rarity</b><ul><li>Common 1–29</li><li>Rare 30–54</li><li>Epic 55–79</li><li>Legendary 80–99</li></ul><p style={{marginTop:'8px'}}>The average of your stats.</p></div>
          </div>
          <p className="fine">Public data only: commits on default branches of public repos, 1 Jan – 31 Dec 2026. Search results can be incomplete, and the app says so when GitHub reports it.</p>
        </section>

        <section className="sec" id="creator">
          <div className="k">Creator</div><h3>Made by a developer, for developers.</h3>
          <div className="creator">
            <div className="t">
              <div className="k" style={{color:'#0b0b0b'}}>CREATED BY · THE LAST PACK</div>
              <img id="cAvatar" alt="" width="84" height="84" hidden />
              <h4 id="cName">@aeiyannn</h4>
              <p id="cBio">Loading creator info from GitHub…</p>
              <div className="meta" id="cMeta"></div>
              <div className="btns">
                <a className="btn primary" id="cLi" href="https://www.linkedin.com/in/aeiyan-khan/" target="_blank" rel="noopener">LinkedIn →</a>
                <a className="btn" id="cLink" href="https://github.com/aeiyannn" target="_blank" rel="noopener">GitHub →</a>
                <button className="btn" id="cReplay" type="button" hidden>Replay pack ↻</button>
              </div>
            </div>
            <canvas id="cpack" aria-label="Animated creator trading card pack. Move the pointer to tilt the card." role="img"></canvas>
          </div>
        </section>

        <footer className="foot">
          <span>© 2026 Unwrapped</span>
          <span id="madeCount"></span>
          <span>Data: GitHub public API · LinkedIn never scraped</span>
        </footer>
      </main>

      <section id="stage" hidden aria-label="Your card">
        <div className="topbar">
          <div className="info" id="cardinfo"></div>
          <div className="tbtns">
            <button className="skip musicBtn" type="button" aria-pressed="false"><span className="eq" aria-hidden="true"><i></i><i></i><i></i></span> <span className="mt">Music off</span></button>
            <button className="skip" id="skip" type="button">Skip</button>
            <button className="skip" id="again" type="button">New card</button>
          </div>
        </div>
        <div id="glwrap">
          <canvas id="gl" aria-label="Interactive 3D holographic card. Drag or move the pointer to tilt." role="img"></canvas>
          <img id="fallback" alt="Your trading card" hidden />
          <pre id="term" aria-hidden="true" hidden></pre>
          <div className="hint" id="hint"></div>
        </div>
        <div className="note" id="statnote"></div>
        <div className="actions">
          <button className="btn li vid" id="vid" type="button"><svg className="liico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span className="vl">Share unwrapped video on LinkedIn</span><span className="spin" aria-hidden="true"></span></button>
          <button className="btn" id="dl" type="button">Download card</button>
          <button className="btn li" id="post" type="button">Post on LinkedIn</button>
          <button className="btn li" id="shareApp" type="button" hidden>Share to app…</button>
          <div className="more2">
            <button className="lnk" id="vidDl" type="button">Download video</button>
            <button className="lnk" id="link" type="button">Copy link</button>
            <button className="lnk" id="battleBtn" type="button">Battle a friend</button>
            <button className="lnk" id="replay" type="button">Replay story</button>
          </div>
        </div>
      </section>

      <section id="story" hidden aria-label="Your 2026 story">
        <canvas id="sgl" aria-hidden="true"></canvas>
        <div id="wipe" aria-hidden="true"></div>
        <div className="bars" id="bars" aria-hidden="true"></div>
        <div className="sbar"><span>2026 UNWRAPPED</span>
          <div className="tb">
            <button className="pill musicBtn" type="button" aria-pressed="false"><span className="eq" aria-hidden="true"><i></i><i></i><i></i></span><span className="mt">Music off</span></button>
            <button className="pill" id="sskip" type="button">Skip story</button>
          </div></div>
        <div className="slide" id="slide" aria-live="polite"></div>
        <div className="tap l" id="tapL" aria-hidden="true"></div><div className="tap r" id="tapR" aria-hidden="true"></div>
        <div className="taphint" id="taphint" aria-hidden="true">TAP →</div>
      </section>

      <section id="battle" hidden aria-label="Battle">
        <div className="wrap">
          <div className="brand"><div className="logo" aria-hidden="true"></div><div><p className="battle-kicker">2026 UNWRAPPED</p><h1>Battle</h1></div></div>
          <div className="battle-intro">
            <p className="battle-label">HEAD-TO-HEAD SHOWDOWN</p>
            <h2>Who shipped harder?</h2>
            <p>Bring a friend’s GitHub stats into the arena and let the cards decide.</p>
          </div>
          <form id="bform" noValidate>
            <label htmlFor="fgh">Friend's GitHub username</label>
            <input id="fgh" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false" required />
            <label htmlFor="flikes">Friend's 2026 LinkedIn likes <small>(optional – Influence is only compared if both of you have likes entered)</small></label>
            <input id="flikes" type="number" inputMode="numeric" min="0" step="1" />
            <label htmlFor="btok">GitHub token <small>(optional – raises GitHub's rate limit)</small></label>
            <input id="btok" type="password" autoComplete="off" spellCheck="false" placeholder="Fine-grained token with no permissions" />
            <div className="row">
              <button className="btn primary" id="fight" type="submit">Fight!</button>
              <button className="btn" id="bback" type="button">Back to my card</button>
            </div>
            <div id="bmsg" role="alert" aria-live="assertive"></div>
          </form>
          <div id="bresult" hidden>
            <div className="battle-round"><span id="battleMatchup">PLAYER MATCHUP</span><span>2026 EDITION</span></div>
            <div className="vs" id="vs"></div>
            <div className="panel"><table className="tbl" id="tbl"></table><div className="verdict" id="verdict"></div><div className="fine" id="vnote" style={{textAlign:'center'}}></div></div>
          </div>
        </div>
      </section>
      <div id="toast" role="status" aria-live="polite" hidden></div>
    </>
  );
}
