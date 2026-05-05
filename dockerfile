FROM node
ENV MONGO_DB_USERNAME=admin
ENV MONGO_DB_PWD=password
RUN mkdir -p /usr/src/app
COPY . /usr/src/app
CMD ["node", "/usr/src/app/server.js"]