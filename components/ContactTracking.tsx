"use client";
import { useEffect } from "react";
import { track } from "@vercel/analytics";
export default function ContactTracking(){useEffect(()=>{function onClick(event:MouseEvent){const el=event.target;if(!(el instanceof Element))return;const anchor=el.closest("a");if(!anchor)return;const href=anchor.getAttribute("href")||"";const name=href.startsWith("tel:")?"phone_click":href.startsWith("sms:")?"text_click":href.startsWith("mailto:")?"email_click":null;if(name){try{track(name,{page:window.location.pathname});}catch{/* preserve contact action */}}}document.addEventListener("click",onClick);return()=>document.removeEventListener("click",onClick);},[]);return null;}
