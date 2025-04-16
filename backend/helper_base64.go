package main

import (
	"encoding/base64"
	"encoding/json"
	"errors"
	"strings"
)

func convertJSONB(input json.RawMessage) (json.RawMessage, error) {
	var base64Str string
	if err := json.Unmarshal(input, &base64Str); err != nil {
		return input, nil
	}

	base64Str = strings.TrimSpace(base64Str)
	if len(base64Str)%4 != 0 {
		base64Str += strings.Repeat("=", 4-len(base64Str)%4)
	}

	decoded, err := base64.StdEncoding.DecodeString(base64Str)
	if err != nil {
		return input, nil
	}

	var js json.RawMessage
	if err := json.Unmarshal(decoded, &js); err != nil {
		return nil, errors.New("decoded base64 but result is not valid JSON")
	}

	return decoded, nil
}
