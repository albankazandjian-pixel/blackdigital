# blackdigital website

## Development

```
docker compose up -d --force-recreate
```

### db

```
dco exec back sh
npx sequelize db:create
npx sequelize db:migrate
npx sequelize db:seed:all
```

## Production deployment

1. docker compose -f compose.yml -f compose.prod.yml build
2. docker login registry.blackdigital.fr
3. docker push registry.blackdigital.fr/bd2-front
4. docker push registry.blackdigital.fr/bd2-back
5. docker context use production
6. docker stack deploy --with-registry-auth --compose-file compose.yml --compose-file compose.prod.yml blackdigital

### db

```
docker exec -it CONTAINER_ID bash
npx sequelize db:migrate --name NAME.js
```

## Jenkins

To login jenkins container into docker, run:

1. docker context use production
2. docker ps
3. docker exec <container id> git config --global --add safe.directory "\*"
4. docker exec <container id> docker login registry.blackdigital.fr -u alban -p \*\*\*
