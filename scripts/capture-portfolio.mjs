// Capture public project pages only. Never sign in, submit forms or collect private data.
import { chromium } from "playwright";
import { mkdir, readFile, writeFile, rm, mkdtemp, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";

const projects = [
  ["https://www.findaplacebooking.com/", "/stays"],
  ["https://www.mayosconstruction.com/"],
  ["https://www.reddirtpropertyservicesar.com/"],
  ["https://www.lynandlilistidyhouse.com/"],
  ["https://www.hometowncardshop.com/"],
  ["https://www.arkansaslandpros.com/"],
  ["https://www.naturalstatetourismproject.org/"],
  ["https://www.softweekplanner.com/"],
  ["https://atlivingwatercabins.com/"],
  ["https://webvidence.app/"],
  ["https://www.hotspringsarkansas.org/"],
];
const root = "public/portfolio-media";
const manifest = "data/portfolio-media.json";
const old = JSON.parse(await readFile(manifest, "utf8").catch(() => "{}"));
const results = { ...old };
const tmp = await mkdtemp(path.join(tmpdir(), "hometown-capture-"));
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
await mkdir(root, { recursive: true });

async function open(page, url) {
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 35000 });
  if (!response || response.status() >= 400) throw Error("HTTP " + response?.status());
  await page.locator("body").waitFor({state:"visible", timeout:10000});
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]));
  await wait(1800);
  const body = await page.locator("body").innerText();
  if (body.trim().length < 120 || /^(just a moment|access denied|application error|deployment not found|attention required)/i.test(body.trim())) throw Error("Blocked or incomplete page");
}
function encodeImage(input, output, width) {
  execFileSync("ffmpeg", ["-hide_banner","-loglevel","error","-y","-i",input,"-vf","scale="+width+":-2","-c:v","libwebp","-quality","80",output]);
}
async function capture([url, secondary]) {
  const domain = new URL(url).hostname.replace(/^www\./,"");
  const slug = domain.replace(/[^a-z0-9]+/gi,"-");
  const local = path.join(tmp,slug);
  await mkdir(local,{recursive:true});
  let desktop, mobile;
  const d = await browser.newContext({ viewport:{width:1280,height:800}, deviceScaleFactor:1, reducedMotion:"reduce", recordVideo:{dir:local,size:{width:960,height:600}} });
  try {
    const page = await d.newPage();
    await open(page,url);
    desktop = path.join(local,"desktop.png");
    await page.screenshot({path:desktop,animations:"disabled"});
    await page.evaluate(async () => {
      const top = Math.min(Math.max(0, document.documentElement.scrollHeight-innerHeight), innerHeight*3);
      await new Promise(resolve => {
        const start=performance.now(); function step(now) { const t=Math.min(1,(now-start)/6500); window.scrollTo(0,top*t); if(t<1) requestAnimationFrame(step); else resolve(); } requestAnimationFrame(step);
      });
    });
    await wait(1000);
    if(secondary){
      const next = new URL(secondary,url);
      if(next.origin===new URL(url).origin){ await open(page,next.href); await wait(1500); }
    }
    await page.close();
    await d.close();
    const recorded = await page.video().path();
    const m=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
    try {
      const page=await m.newPage(); await open(page,url);
      mobile=path.join(local,"mobile.png"); await page.screenshot({path:mobile,animations:"disabled"});
    } finally { await m.close(); }
    const desktopOut=path.join(root,slug+"-desktop.webp"),mobileOut=path.join(root,slug+"-mobile.webp"),videoOut=path.join(root,slug+"-walkthrough.mp4");
    const encodedD=path.join(local,"desktop.webp"),encodedM=path.join(local,"mobile.webp"),encodedV=path.join(local,"walkthrough.mp4");
    encodeImage(desktop,encodedD,1200); encodeImage(mobile,encodedM,390);
    execFileSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",recorded,"-ss","1.5","-t","16","-an","-vf","fps=18,scale=960:-2","-c:v","libx264","-preset","fast","-crf","27","-pix_fmt","yuv420p","-movflags","+faststart",encodedV]);
    const { copyFile }=await import("node:fs/promises");
    await copyFile(encodedD,desktopOut);await copyFile(encodedM,mobileOut);await copyFile(encodedV,videoOut);
    results[domain]={desktop:"/"+desktopOut.replace(/^public\//,""),mobile:"/"+mobileOut.replace(/^public\//,""),video:"/"+videoOut.replace(/^public\//,""),capturedAt:new Date().toISOString()};
    console.log("CAPTURED",domain, (await stat(desktopOut)).size,(await stat(mobileOut)).size,(await stat(videoOut)).size);
    return true;
  } catch(error){console.error("FAILED",domain,String(error));return false;}
  finally {await d.close().catch(()=>{});}
}
let successes=0;
try {
  for(let i=0;i<projects.length;i+=3){const batch=await Promise.all(projects.slice(i,i+3).map(capture));successes+=batch.filter(Boolean).length;}
  await writeFile(manifest,JSON.stringify(results,null,2)+"\n");
  console.log("Successfully captured",successes,"of",projects.length);
  if(!successes)process.exitCode=1;
} finally {await browser.close();await rm(tmp,{recursive:true,force:true});}
