export default {
  email(message) {
    message.setReject("This address does not accept incoming email.");
  },
};
