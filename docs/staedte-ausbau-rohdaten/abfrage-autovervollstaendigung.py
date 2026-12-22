import urllib.request,urllib.parse,json,time,sys
cities=["berlin","hamburg","münchen","frankfurt","köln","düsseldorf","stuttgart","leipzig","dresden","hannover","nürnberg","wien","zürich"]
svc=["businessfotograf","sportfotograf","eventfotograf","fotograf","werbefotograf","konzertfotograf","charakterportrait","hochzeitsfotograf","produktfotograf","industriefotograf","reportagefotograf","imagefotograf"]
out={}
for s in svc:
  for c in cities:
    q=f"{s} {c}"
    u="https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de&q="+urllib.parse.quote(q)
    try:
      r=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"}),timeout=15).read().decode("utf-8","replace"))
      out[q]=r[1]
    except Exception as e: out[q]=["ERR "+str(e)]
    time.sleep(0.25)
json.dump(out,open("sugg.json","w"),ensure_ascii=False,indent=1)
for q,v in out.items(): print(q,"→",len(v),v[:4])
