/* Unit 4 · thứ dùng chung của các màn: chỗ đứng của ba bạn, bề rộng (% khung) của từng con vật, mã kỹ năng. */
U4.H=(()=>{ const W={cho:13,meo:10,chim:8,ca:9,bo:18,heo:12,ngua:19,'vit-me':10,'vit-con':6,tho:8,ech:8,ngong:12,de:13,khi:11,ran:15,voi:24,'su-tu':17,cua:10,rua:13};
 const A=(id,art,x,b,o)=>[id,'do/'+art,x,b,(o&&o.w)||W[art]||10,o||{}];
 const KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]];
 const pip=(x,art,o)=>['pip','do/'+(art||'pip'),x,(o&&o.b)||4,(o&&o.w)||14,{z:3,...(o||{})}];
 const SK={an1:'L2.W.ANIM.01',an2:'L2.W.ANIM.02',an3:'L2.W.ANIM.03',an4:'L2.W.ANIM.04',an5:'L2.W.ANIM.05',n10:'L2.M.NUM.10',n11:'L2.M.NUM.11',n12:'L2.M.NUM.12',pos5:'L2.M.POS.05',sh5:'L2.M.SHAPE.05',add3:'L2.M.ADD.03',grp2:'L2.M.GRP.02',ls6:'L2.E.LS.06',ph8:'L2.E.PH.08',ph9:'L2.E.PH.09',wr8:'L2.E.WR.08'};
 return {W,A,KIDS,pip,SK} })();
