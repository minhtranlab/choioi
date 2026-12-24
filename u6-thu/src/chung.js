/* Unit 6 · thứ dùng chung của các màn: chỗ đứng của ba bạn, bề rộng (% khung) của từng chiếc xe, mã kỹ năng, trang ký vé cuối màn. */
U6.H=(()=>{ const W={'o-to':20,'o-to-trai':20,'o-to-trang':24,'taxi':20,'xe-buyt':44,'xe-buyt-trai':44,'xe-buyt-la':36,'xe-dap':11,'xe-dap-trai':11,'xe-may':13,'xe-may-trai':13,'xe-giao-hang':14,'xe-tai':36,'dau-tau':32,'toa-do':26,'toa-xanh':26,
   'thuyen':42,'thuyen-sau':40,'may-bay':36,'truc-thang':30,'toa-nho-do':12,'toa-nho-xanh':12,'toa-nho-vang':12,'dau-nho':13.6,'chau-cay':8,'chuoi':8,'dua-hau':10,'hop':10,'hop-xanh':10,'lon':9,'lon-xanh':9,'bong':9,'bong-xanh':9};
 const A=(id,art,x,b,o)=>[id,'do/'+art,x,b,(o&&o.w)||W[art]||10,o||{}];
 const KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]];
 const pip=(x,art,o)=>['pip','do/'+(art||'pip'),x,(o&&o.b)||4,(o&&o.w)||13,{z:3,...(o||{})}];
 const SK={t1:'L2.W.TRANS.01',t2:'L2.W.TRANS.02',t3:'L2.W.TRANS.03',t4:'L2.W.TRANS.04',t5:'L2.W.TRANS.05',n16:'L2.M.NUM.16',n15:'L2.M.NUM.15',pos6:'L2.M.POS.06',sh7:'L2.M.SHAPE.07',add5:'L2.M.ADD.05',add6:'L2.M.ADD.06',grp4:'L2.M.GRP.04',ls9:'L2.E.LS.09',ls8:'L2.E.LS.08',ph11:'L2.E.PH.11',wr9:'L2.E.WR.09'};
 /** the last page of every chapter: Polly, the conductor, gives a ticket; the child signs it with the first letter of their name */
 const sign=(bg,n,en,vi,more)=>({t:'lam',n:'Tấm vé: '+n+'; bé ký chữ đầu của tên',bg,cast:[['Ben',12,4,{w:15,pose:'cam-do'}],['Na',27,4,{w:15}],['Lam',73,4,{w:15,dir:'trai'}]],props:[['so','do/so-ve',12,10.5,5.6,{z:4,on:'ben'}],pip(88,'pip-vui',{w:13}),...(more||[])],say:[['C',en,vi]],do:{k:'sign'}});
 return {W,A,KIDS,pip,SK,sign} })();
