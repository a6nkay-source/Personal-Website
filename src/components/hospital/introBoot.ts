/** Runs before paint (see layout): decides whether the intro plays. */
export const introBootScript = `try{var d=document.documentElement;d.dataset.intro=(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("introSeen"))?"playing":"done"}catch(e){}`;
