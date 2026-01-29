import moment from "moment";

export default function download(url:string = "",filename:string = ""):void{
    let newFilename = filename ? filename :'IDG_System_Report-'+ moment().format('YYYY_MM_DD_HHmmss')
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", newFilename); 
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url); 
}