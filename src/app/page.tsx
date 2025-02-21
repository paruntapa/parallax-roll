'use client'

import ReactLenis from "lenis/react";
import Parallaximage from "./Parallaximage";


export default function Home() {
  return (
    <ReactLenis root>
    <div className="app overflow-hidden">

      <section className=" font-mono hero">
        <div className="">
          <Parallaximage src="/portraits/portrait1.jpg" alt="Portrait" />
          
        </div>

        <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[100vw] p-6 flex justify-between items-center z-2 ">
          <p className="text-2xl ">Tour</p>
          <p className="text-2xl ">Updates</p>
          <p className="text-2xl ">Contact</p>
          <p className="text-2xl ">Merch</p>
        </div>

      </section>

      <section className="font-mono projects">

        <div className="img">
          <Parallaximage src="/portraits/portrait2.jpg" alt="Portrait" />
        </div>

        <div className="projects-brief">
          <p>
            Tommy's 2024 breakout track "Million Dollar Baby" climeb the global charts,
            achieved multi-platform status, and gained over 1 billion streams on its first year.
          </p>
        </div>

        <div className="col projects-cover">
          <div className="img">
            <Parallaximage src="/portraits/portrait13.jpg" alt="Portrait" />
          </div>
        </div>

        <div className="col projects-list">
          <div className="project">
            <h1>
              Million Dollar Baby
            </h1>
            <p>
              Apple Music / Spotify / YouTube
            </p>
          </div>

          <div className="project">
            <h1>
              Devil is a lie
            </h1>
            <p>
              Apple Music / Spotify / YouTube
            </p>
          </div>
          
          <div className="project">
            <h1>
              Last Nite
            </h1>
            <p>
              Apple Music / Spotify / YouTube
            </p>
          </div>
          
          <div className="project">
            <h1>
              Actin Up
            </h1>
            <p>
              Apple Music / Spotify / YouTube
            </p>
          </div>

        </div>

      </section>

      <section className=" font-mono about">

        <div className="col intro">
          <p>Introduction</p>
          <p>With minimal established commercial history prior, Richman revealed snippets of the song on TikTok. Building on the teasers' popularity, "Million Dollar Baby" garnered immediate commercial success upon its April release, becoming Richman's breakthrough hit. "Million Dollar Baby" debuted and peaked at number two on the Billboard Hot 100. </p>
        </div>

        <div className="col portrait">

          <div className="protrait-container">
            <div className="img">
              <Parallaximage src="/portraits/portrait3.jpg" alt="Portrait" />
            </div>
          </div>

        </div>

      </section>

      <section className="banner font-mono">
        <div className="img">
          <Parallaximage src="portraits/portrait10.jpg" alt="Portrait" />
        </div>

        <div className="banner-copy">
          <p>Be the</p>
          <h1>First to know</h1>
          <p>What's coming up in 2025?</p>
          <button className="p-1">Join the hood</button>
        </div>

      </section>

      <section className="footer">

        <div className="col font-mono">
          <p>Instagram / Tiktok / X</p>
          <div className="font-mono footer-links">
            <p>Menu</p>
            <h1>Tour</h1>
            <h1>Updates</h1>
            <h1>Merch</h1>
            <h1>Contact</h1>
          </div>
          <p className="font-mono">&copy; Designd by Paruntapa</p>
        </div>

        {/* <div className="col">
          <p className="font-mono text-right  ">Join the Newsletter <button className="p-1">Subscribe, its FREE!</button></p>
        </div> */}

        <div className="shop">
          <div className="img">
            <Parallaximage src="https://cdn.prod.website-files.com/6641a411cf250cf6a0c9e716/670b221882af6494339aaf1d_66debf0f12d599ecf9c2ded3_Bendito_Mockup-MT-Vinyl-04-small.jpg" alt="Portrait" />
          </div>
        </div>

      </section>
    </div>
    </ReactLenis>
  );
}
