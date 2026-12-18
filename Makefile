.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1825 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1825 demo
grafico:
	./bin/ara1825 grafico assets/grafico.svg
serve:
	./bin/ara1825 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1825 grafico /tmp/ara1825-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1825-grafico-check.svg
	./bin/ara1825 demo > /dev/null
	./bin/ara1825 plan exemplo/rio.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
