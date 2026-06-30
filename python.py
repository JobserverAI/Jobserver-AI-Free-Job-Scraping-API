import requests
print(requests.post("https://jobserver.ai/api-injector/fetchjobs",data={"Fsearch":"Developer"}).json())