import { BASE } from "@/lib/base";

/** Runs before paint (see layout): decides whether the intro plays. */
export const introBootScript = `try{var d=document.documentElement,h=location.pathname.replace(/\\/$/,"");d.dataset.intro=(h===${JSON.stringify(BASE)}&&!location.hash&&!sessionStorage.getItem("introSeen"))?"playing":"done"}catch(e){}`;
