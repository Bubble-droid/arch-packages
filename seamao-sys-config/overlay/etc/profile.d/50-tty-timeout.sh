# Enable the idle timeout only on real consoles (/dev/ttyN).
# Do not export TMOUT for graphical terminals (pts) or ssh sessions,
# so they are not closed by mistake.
TMOUT=$(( 60 * 5 ))
case $( /usr/bin/tty 2>/dev/null ) in
	/dev/tty[0-9]*) export TMOUT ;;
esac
