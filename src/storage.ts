import Dexie,{type Table} from 'dexie'; import {z} from 'zod';
export const recordSchema=z.object({id:z.string(),notes:z.record(z.string()),code:z.string(),status:z.string(),hints:z.number().int().min(0).max(6),confidence:z.number().min(1).max(5),index:z.number().int().min(-1).max(5),due:z.number(),attempts:z.array(z.object({at:z.number(),status:z.string(),hints:z.number(),minutes:z.number()}))});
export type Progress=z.infer<typeof recordSchema>;
class DB extends Dexie{progress!:Table<Progress,string>;constructor(){super('algolab');this.version(1).stores({progress:'id,due,status'});}} export const db=new DB();
export const blank=(id:string):Progress=>({id,notes:{},code:'',status:'Not attempted',hints:0,confidence:3,index:-1,due:0,attempts:[]});
