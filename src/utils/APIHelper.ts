export async function formatAPIRequest(template:string,value:any[]): Promise<string>{
    return template.replace(/{(\d+)}/g, (match, p1)=>{
        const index = parseInt(p1, 10);
        return index < value.length ? String(value[index]) : match;

    });
}

export async function getPOSTAPIRequestBody(fname:string, lname:string, price:number, depositpaid:boolean, additionalneeds:string, checkin:string, checkout:string)
{
    const apiReqest : BookingAPI = {
        firstname:fname,
        lastname:lname,
        totalprice:price,
        depositpaid:depositpaid,
        additionalneeds:additionalneeds,
        bookingdates:{
            checkin:checkin,
            checkout:checkout
        }
    }
    return apiReqest;
}