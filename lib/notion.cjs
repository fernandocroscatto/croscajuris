const crypto=require('node:crypto');
const base='https://jjgiidguihkfpyyhqcna.supabase.co';
const env=process.env;
const key=()=>crypto.createHash('sha256').update('croscajuris-notion-v1:'+env.NOTION_CLIENT_SECRET).digest();
function seal(s){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key(),iv);return Buffer.concat([iv,c.update(s,'utf8'),c.final(),c.getAuthTag()]).toString('base64url')}
function unseal(s){const b=Buffer.from(s,'base64url'),d=crypto.createDecipheriv('aes-256-gcm',key(),b.subarray(0,12));d.setAuthTag(b.subarray(-16));return Buffer.concat([d.update(b.subarray(12,-16)),d.final()]).toString()}
async function request(url,opts){const r=await fetch(url,opts);if(!r.ok)throw Error('Serviço retornou '+r.status);return r.status===204?null:await r.json()}
async function db(path,method='GET',body){return request(base+'/rest/v1/'+path,{method,headers:{apikey:env.SUPABASE_SECRET_KEY,'Content-Type':'application/json',Prefer:'return=representation,resolution=merge-duplicates'},body:body===undefined?undefined:JSON.stringify(body)})}
async function user(req){const auth=req.headers.authorization;if(!auth?.startsWith('Bearer '))return null;try{return await request(base+'/auth/v1/user',{headers:{apikey:env.SUPABASE_SECRET_KEY,Authorization:auth}})}catch{return null}}
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
async function notion(token,path,method='GET',body){return request('https://api.notion.com/v1/'+path,{method,headers:{Authorization:'Bearer '+token,'Notion-Version':'2022-06-28','Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)})}
module.exports={env,seal,unseal,request,db,user,hash,notion,crypto};
