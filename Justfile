serve:
    bundle exec jekyll serve --force_polling --host 127.0.0.1 --port 4000

sphinxpress-build:
    sphinxpress build-site --all

sphinxpress-check:
    sphinxpress check

build: sphinxpress-build
    bundle exec jekyll build

install:
    bundle install
