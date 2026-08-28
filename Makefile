.PHONY: all install dev build start test docker-build docker-run clean

all: install build

install:
	npm install

dev:
	npm run dev

build:
	npm run build

start:
	npm start

test:
	npm test

docker-build:
	docker build -t ai-engine-systems .

docker-run:
	docker run -p 3000:3000 ai-engine-systems

clean:
	rm -rf .next node_modules coverage
