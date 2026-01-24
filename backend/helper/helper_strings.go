package helper

import (
	"regexp"
	"strings"
)

func slugify(s string) string {
	s = strings.ToLower(s)
	s = strings.TrimSpace(s)

	// Leerzeichen → Bindestriche
	s = strings.ReplaceAll(s, " ", "-")

	// alles außer a-z, 0-9 und -
	reg := regexp.MustCompile(`[^a-z0-9-]`)
	s = reg.ReplaceAllString(s, "")

	// mehrere - zusammenfassen
	regDash := regexp.MustCompile(`-+`)
	s = regDash.ReplaceAllString(s, "-")

	return strings.Trim(s, "-")
}
