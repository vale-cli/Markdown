#!/bin/sh
#
# Four checks. Every rule's own cases are run with `vale test`, which needs
# nothing but Vale. Then, when the script's dependencies are installed, the
# original markdownlint, and rumdl when it is installed, are run over the
# same pages and have to report the same lines, to leave the same
# page where they fix one, and to take a setting as markdownlint takes
# its option.
set -eu

root=$(cd "$(dirname "$0")" && pwd)
vale=${VALE:-vale}
status=0

(cd "$root" && "$vale" test Markdown) || status=1

if [ -d "$root/script/node_modules" ]; then
	(cd "$root/script" && node compare.mjs) || status=1
	(cd "$root/script" && node --test migrate-comments.test.mjs >/dev/null && echo "ok   migrate-comments") || status=1
	# What each rule's fix leaves of the pages it is tested on, against what
	# the tool's own fix leaves.
	(cd "$root/script" && VALE="$vale" node fix.mjs | tail -1) || status=1
	# Each of markdownlint's options, against the setting that stands for
	# it (OPTIONS.md).
	(cd "$root/script" && VALE="$vale" node options.mjs | tail -1) || status=1
	if command -v rumdl >/dev/null 2>&1; then
		(cd "$root/script" && node compare-rumdl.mjs) || status=1
	else
		echo "skip comparison with rumdl: it is not installed"
	fi
else
	echo "skip comparison with markdownlint: run 'npm install' in script/ (see README)"
fi

exit $status
