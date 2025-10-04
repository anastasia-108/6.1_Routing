export const onGoBack = (navigate) => {
	if (navigate) {
		navigate(-1, { replace: true });
	}
}
