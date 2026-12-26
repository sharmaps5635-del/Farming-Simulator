import {state} from "./state.js";import {refresh} from "./ui.js";
export function operate(){if(state.stage===1){let done=state.rows.filter(x=>x>=1).length;if(done>=3){state.stage=2;refresh()}}else if(state.stage>=2){state.grain+=50;state.money+=250;refresh()}}
