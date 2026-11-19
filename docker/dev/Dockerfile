FROM node:18
#setup working directory in container
WORKDIR /app
# copy package json and lock to leverage cache of docker
COPY package*.json ./
#Install all dependencies
RUN npm install
#left dot is our current repo vs right is docker container space, following line mentioning to copy all source code to container
COPY . .
# Expose the app and app will run on PORT
EXPOSE 5501
#The command to run our application
CMD ["npm", "run", "dev"]