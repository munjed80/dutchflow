import type {MetadataRoute} from "next";
export default function manifest():MetadataRoute.Manifest{return {name:"DutchFlow",short_name:"DutchFlow",description:"Free Dutch language practice in Arabic",lang:"ar",dir:"rtl",start_url:"/",scope:"/",display:"standalone",background_color:"#fcfaf7",theme_color:"#17365d",icons:[{src:"/app-icon.svg",sizes:"any",type:"image/svg+xml",purpose:"any"}]};}
