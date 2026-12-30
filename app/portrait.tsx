"use client";

import Image from "next/image";
import {useState} from "react";
import portrait from "../public/profile.webp";

export function ServicePortrait(){
 const [fallback,setFallback]=useState(false);
 return <Image src={fallback?"/architecture.jpg":portrait} width={portrait.width} height={portrait.height}
  alt="" loading="eager" fetchPriority="low" unoptimized
  onError={fallback?undefined:()=>setFallback(true)}/>;
}
