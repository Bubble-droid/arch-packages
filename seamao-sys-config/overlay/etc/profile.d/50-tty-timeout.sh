# Enable the idle timeout only for interactive shells on real consoles
# (/dev/ttyN). Display managers start a non-interactive login shell on the
# session VT, so the interactive check keeps TMOUT out of the graphical
# session; graphical and SSH shells (ptys) are excluded as well.
case $- in
	*i*)
		if [ -z "${DISPLAY-}${WAYLAND_DISPLAY-}" ]; then
			case $(tty 2>/dev/null) in
				/dev/tty[0-9]*) TMOUT=$(( 60 * 5 )); export TMOUT ;;
				*) unset TMOUT ;;
			esac
		else
			unset TMOUT
		fi
		;;
	*) unset TMOUT ;;
esac
