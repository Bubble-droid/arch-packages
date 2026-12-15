MAKEPKG_FLAGS ?= -cCfr

.PHONY: all

all:
	@set -e; \
	for pkgbuild in $$(find . -mindepth 2 -maxdepth 2 -name PKGBUILD | sort); do \
		dir=$$(dirname "$$pkgbuild"); \
		echo "==> Building $$dir"; \
		(cd "$$dir" && makepkg $(MAKEPKG_FLAGS)); \
	done
