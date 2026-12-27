import json,sys,subprocess
A=json.loads(subprocess.run(['python3','/tmp/act/k4.py',sys.argv[2],'0.9','0.6'],capture_output=True,text=True).stdout)
for a in A[2:5]: a.pop('every',None) if a['n']!='act' else None
A[-1]={"n":"card","quiet":1,"max":2.4,"every":0.8,"post":"JSON.stringify([FILM.can(),!!document.getElementById('ovF'),FILM.dbg.F.length,S.fl])"}
A.append({"n":"film","quiet":1,"pre":"document.getElementById('ovF').click()","max":13.5,"every":float(sys.argv[1]),"post":"JSON.stringify([FILM.on,FILM.dbg.ph,FILM.dbg.t-FILM.dbg.D.t0,FILM.dbg.bad])"})
A.append({"n":"shut","quiet":1,"pre":"document.querySelector('#film [data-a=x]').click()","max":1,"every":0.45,"post":"JSON.stringify([FILM.on,S.state])"})
A.append({"n":"on","quiet":1,"pre":"document.getElementById('go').click()","max":1.2,"every":0.55})
A.append({"n":"trip","quiet":1,"pre":"window.__stumble()","max":3.6,"every":0.3,"post":"JSON.stringify([__rag.length])"})
A[1]['pre']='window.__fall="'+sys.argv[3]+'";'+A[1]['pre'].replace('window.__noRp=true;','window.__noRp=true;')
A[6]['max']=float(sys.argv[4])
print(json.dumps(A))
