/* Unit 5 · thứ dùng chung của các màn: chỗ đứng của ba bạn, bề rộng (% khung) của từng hình, mã kỹ năng, vài bố cục lặp lại. */
U5.H=(()=>{ const W={'hat-dau':6.4,'hat-to':7,chau:11,'chau-dat':11,'chau-to':15,'chau-to-nut':15,'chau-xanh':11,'chau-dai':22,'bao-dat':11,dat:14,'binh-tuoi':14,nuoc:6,xo:11,'da-cuoi':6,mam:5,'cay-con':7,
   'chau-hat':10,'chau-mam':10,'chau-cay':10,'chau-cay-ru':10,'chau-cay-vang':10,'ly-hat':8,'ly-re':8,'ly-mam':8,'ly-vang':8,'ly-cay':8,'to-mam':14,'to-nghieng':17,'to-que':15,'to-nu':15,'to-nu-to':15,'huong-duong':17,'huong-duong-hat':17,
   'hoa-vang':9,'hoa-hong':9,'cay-cam':15,'cay-cao':16,'cau-truot':30,'bu-nhin':22,'nhat-ky':8,chim:7,cho:11,'to-chim':11,dieu:11,'bo-rua':6,ong:6,buom:6,'tui-hat':9,chuong:9,to:20,dia:14};
 const A=(id,art,x,b,o)=>[id,'do/'+art,x,b==null?5:b,(o&&o.w)||W[art]||10,o||{}];
 const KIDS=[['Lam',8,4,{w:15}],['Na',22,4,{w:15}],['Ben',36,4,{w:15}]], PL=(x,o)=>['Polly',x==null?50:x,4,{w:8,...(o||{})}];
 const pip=(x,art,o)=>['pip','do/'+(art||'pip'),x,(o&&o.b)||4,(o&&o.w)||13,{z:3,...(o||{})}];
 /* the page a chapter ends with: Ben holds the Plant Diary, the child signs today's page (n: 1 letter, 2 letters, 'all') */
 const sign=(bg,line,n,extra)=>({t:'lam',n:n==='all'?'Trang nhật ký hôm nay, bé tô cả tên mình':n===2?'Trang nhật ký hôm nay, bé ký hai chữ đầu của tên':'Trang nhật ký hôm nay, bé ký chữ đầu của tên',bg,cast:[['Ben',10,4,{w:15,pose:'cam-do'}],['Na',90,4,{w:15,dir:'trai'}]],props:[['so','do/nhat-ky',10,9.5,5.6,{z:4,on:'ben'}],...(extra||[])],say:[line],do:{k:'sign',n}});
 const NUMLAB=ns=>ns.map(n=>n==null?null:[`That is ${W_[n]}.`,`Đó là số ${V_[n]}.`]);
 const W_=['zero','one','two','three','four','five','six','seven','eight','nine','ten'], V_=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
 const SK={pl1:'L2.W.PLANT.01',pl2:'L2.W.PLANT.02',pl3:'L2.W.PLANT.03',pl4:'L2.W.PLANT.04',pl5:'L2.W.PLANT.05',n13:'L2.M.NUM.13',n14:'L2.M.NUM.14',sh6:'L2.M.SHAPE.06',so6:'L2.M.SORT.06',add4:'L2.M.ADD.04',grp3:'L2.M.GRP.03',
   ls7:'L2.E.LS.07',ph10:'L2.E.PH.10',wr10:'L2.E.WR.10',wr7:'L2.E.WR.07',
   n10:'L2.M.NUM.10',an5:'L2.W.ANIM.05',ls5:'L2.E.LS.05',so1:'L2.M.SORT.01',so3:'L2.M.SORT.03',food5:'L2.W.FOOD.05',ph8:'L2.E.PH.08',pos5:'L2.M.POS.05',add3:'L2.M.ADD.03',grp1:'L2.M.GRP.01',n12:'L2.M.NUM.12',n9:'L2.M.NUM.09',
   so5:'L2.M.SORT.05',n8:'L2.M.NUM.08',so4:'L2.M.SORT.04',sh1:'L2.M.SHAPE.01',sh3:'L2.M.SHAPE.03',feel:'L2.W.FEEL.01',ls3:'L2.E.LS.03',ph9:'L2.E.PH.09'};
 return {W,A,KIDS,PL,pip,sign,NUMLAB,SK} })();
