export async function formatAPIRequest(template:string,value:any[]): Promise<string>{
    return template.replace(/{(\d+)}/g, (match, p1)=>{
        const index = parseInt(p1, 10);
        return index < value.length ? String(value[index]) : match;

    });
}