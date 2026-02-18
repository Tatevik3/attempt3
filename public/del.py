# Step 1: Define responses
def get_response(user_input):
    user_input = user_input.lower()

    if "hello" in user_input or "hi" in user_input:
        return "Hello! How can I help you today?"
    elif "price" in user_input:
        return "Our prices vary depending on the product. Can you be more specific?"
    elif "bye" in user_input or "goodbye" in user_input:
        return "Goodbye! Have a great day."
    else:
        return "I'm sorry, I don't understand. Can you rephrase?"

# Step 2: Chat loop
print("Welcome to the chatbot! Type 'bye' to exit.")
while True:
    user_input = input("You: ")
    if "bye" in user_input.lower():
        print("Bot:", get_response(user_input))
        break
    print("Bot:", get_response(user_input))

