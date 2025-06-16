#!/bin/bash


# === CONFIG ===
KEY_PATH="pf-key.pem"
EC2_HOST="ubuntu@ec2-34-201-243-205.compute-1.amazonaws.com"
IP="34.201.243.205"


FRONTEND_DIR="./frontend"
BACKEND_DIR="./api"
DB_DIR="./db"
REMOTE_PROJECT_DIR="/home/ubuntu/app"

ENV_FILE="./frontend/.env.production"
VAR_NAME="VITE_BACKEND_URL"
NEW_VALUE="http://$IP:8080"
if grep -q "^$VAR_NAME=" "$ENV_FILE"; then
  # Replace existing lines
  sed -i '' "s|^$VAR_NAME=.*|$VAR_NAME=$NEW_VALUE|" "$ENV_FILE"
else
  # Add the variable if not present
  echo "$VAR_NAME=$NEW_VALUE" >> "$ENV_FILE"
fi
echo "Updated $VAR_NAME to $NEW_VALUE in $ENV_FILE"

ENV_FILE=".env.production"
VAR_NAME="FRONTEND_URL"
NEW_VALUE="http://$IP"
if grep -q "^$VAR_NAME=" "$ENV_FILE"; then
  # Replace existing line
  sed -i '' "s|^$VAR_NAME=.*|$VAR_NAME=$NEW_VALUE|" "$ENV_FILE"
else
  # Add the variable if not present
  echo "$VAR_NAME=$NEW_VALUE" >> "$ENV_FILE"
fi
echo "Updated $VAR_NAME to $NEW_VALUE in $ENV_FILE"


echo "🧪 Building backend with Maven..."
cd $BACKEND_DIR
./mvnw clean package -DskipTests
if [ $? -ne 0 ]; then
  echo "❌ Maven build failed!"
  exit 1
fi
cd -

echo "🔨 Building frontend with Vite..."
cd $FRONTEND_DIR
npm install
npm run build
if [ $? -ne 0 ]; then
  echo "❌ Frontend build failed!"
  exit 1
fi
cd -

echo "📁 Preparing deployment package..."
rm -rf deploy-temp
mkdir -p deploy-temp/frontend/dist
mkdir -p deploy-temp/backend
mkdir -p deploy-temp/db

# Copy frontend build
cp -r $FRONTEND_DIR/dist deploy-temp/frontend/
cp $FRONTEND_DIR/Dockerfile deploy-temp/frontend/
cp $FRONTEND_DIR/nginx.conf deploy-temp/frontend/

# Copy backend build and env
cp $BACKEND_DIR/target/*.jar deploy-temp/backend/app.jar
cp $BACKEND_DIR/Dockerfile deploy-temp/backend/

# Copy db init
cp $DB_DIR/init.sql deploy-temp/db/

#✅ Copy global Docker .env (used by docker-compose)
cp .env.production deploy-temp/.env
cp ./docker-compose.yml deploy-temp/

echo "📦 Uploading files to EC2..."
scp -i $KEY_PATH -r deploy-temp/* deploy-temp/.env $EC2_HOST:$REMOTE_PROJECT_DIR/

#echo "🚀 Running Docker Compose on EC2..."
#ssh -i $KEY_PATH $EC2_HOST << EOF
#  cd $REMOTE_PROJECT_DIR
#  docker compose down || true
#  docker compose build
#  docker compose up -d
#EOF

echo "🧹 Cleaning up local temp files..."
rm -rf deploy-temp

#echo "✅ Deployment complete! Visit: http://$IP"
