## For next portal
### Client
https://www.youtube.com/watch?v=6dvYioHX328&list=PLj-4DlPRT48laE4BY2eMEb1dvLwWXXOXT&index=1

### Run fronend only
dev /Fronend/npm run dev
or docker-composeFront.yml

### Run backend only
use /Backend/docker-composeDev.yml

### Run fronend and backend 
use /nginx/docker-compose.nginx.yml

### Local path
/Users/mpamdev03/projects/mpam/next-portal/client

Free images
    www.Pexels.com
    www.pixabay.com

Dummy text
    https://www.lipsum.com/



### Docker | Towards serving React (Nginx) with Django API (gunicorn)

https://www.youtube.com/watch?v=e63EBEFJkH0&t=1999s


>docker compose -f docker-compose.nginx.yml build
>docker compose -f docker-compose.nginx.yml up --build
docker compose -f docker-compose.nginx.yml up --build


### Remove images
docker rmi $(docker images --filter "dangling=true" -q --no-trunc)
docker image prune


<!-- Web backend -->
http://127.0.0.1:8000/admin/

<!-- Web Frontend -->
http://127.0.0.1