// ===============================
// BOOKNEST CHATBOT
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const chatbotHTML = `
        <div class="chatbot">

            <button id="chatbotButton" class="chatbot-button">
                💬
            </button>

            <div id="chatbotWindow" class="chatbot-window">

                <div class="chatbot-header">
                    <div>
                        <strong>📚 BookNest Assistant</strong>
                        <small>Online</small>
                    </div>

                    <button id="closeChatbot">×</button>
                </div>

                <div id="chatMessages" class="chat-messages">

                    <div class="bot-message">
                        👋 Hi! Welcome to BookNest.
                        <br><br>
                        How can I help you today?
                    </div>

                </div>

                <div class="chatbot-quick-buttons">

                    <button data-question="What books do you have?">
                        📚 Books
                    </button>

                    <button data-question="How can I track my order?">
                        📦 Track Order
                    </button>

                    <button data-question="What payment methods are available?">
                        💳 Payment
                    </button>

                </div>

                <div class="chat-input">

                    <input
                        type="text"
                        id="chatInput"
                        placeholder="Type your message..."
                    >

                    <button id="sendMessage">
                        ➤
                    </button>

                </div>

            </div>

        </div>
    `;

    document.body.insertAdjacentHTML(
        "beforeend",
        chatbotHTML
    );


    const chatbotButton =
        document.getElementById("chatbotButton");

    const chatbotWindow =
        document.getElementById("chatbotWindow");

    const closeChatbot =
        document.getElementById("closeChatbot");

    const sendMessage =
        document.getElementById("sendMessage");

    const chatInput =
        document.getElementById("chatInput");

    const chatMessages =
        document.getElementById("chatMessages");


    chatbotButton.addEventListener("click", function () {

        chatbotWindow.classList.toggle("show");

    });


    closeChatbot.addEventListener("click", function () {

        chatbotWindow.classList.remove("show");

    });


    function addMessage(message, type) {

        const messageDiv =
            document.createElement("div");

        messageDiv.className =
            type === "user"
            ? "user-message"
            : "bot-message";

        messageDiv.innerHTML = message;

        chatMessages.appendChild(messageDiv);

        chatMessages.scrollTop =
            chatMessages.scrollHeight;
    }


    function getBotResponse(message) {

        const text =
            message.toLowerCase();


        if (
            text.includes("book") ||
            text.includes("books") ||
            text.includes("novel")
        ) {

            return `
                📚 We have novels, textbooks,
                programming books and self-help books.
                <br><br>
                Visit our <b>Books</b> page to explore them.
            `;
        }


        if (
            text.includes("cart") ||
            text.includes("add")
        ) {

            return `
                🛒 To add a book to your cart:
                <br><br>
                1. Open the Books page.
                <br>
                2. Select a book.
                <br>
                3. Click <b>Add to Cart</b>.
            `;
        }


        if (
            text.includes("wishlist") ||
            text.includes("save")
        ) {

            return `
                ❤️ You can save books for later
                using the Wishlist button.
                <br><br>
                Open a book and click the ❤️ icon.
            `;
        }


        if (
            text.includes("payment") ||
            text.includes("pay")
        ) {

            return `
                💳 BookNest supports these payment
                options in the demo checkout:
                <br><br>
                • UPI
                <br>
                • Credit / Debit Card
                <br>
                • Cash on Delivery
            `;
        }


        if (
            text.includes("track") ||
            text.includes("order")
        ) {

            return `
                📦 You can track your order from
                the <b>Track Order</b> page.
                <br><br>
                Your order can show:
                <br>
                ✓ Order Placed
                <br>
                ✓ Order Confirmed
                <br>
                ✓ Shipped
                <br>
                ✓ Out for Delivery
                <br>
                ✓ Delivered
            `;
        }


        if (
            text.includes("login") ||
            text.includes("sign in")
        ) {

            return `
                🔐 Click <b>Sign In</b> in the navigation bar
                to access your account.
            `;
        }


        if (
            text.includes("checkout")
        ) {

            return `
                🛍️ To checkout:
                <br><br>
                1. Add books to your cart.
                <br>
                2. Open Cart.
                <br>
                3. Click Checkout.
                <br>
                4. Sign in if required.
                <br>
                5. Select your payment method.
                <br>
                6. Place your order.
            `;
        }


        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey")
        ) {

            return `
                👋 Hello!
                <br><br>
                Welcome to BookNest.
                How can I help you?
            `;
        }


        if (
            text.includes("thank")
        ) {

            return `
                😊 You're welcome!
                <br><br>
                Happy reading! 📚
            `;
        }


        return `
            🤔 I'm still learning.
            <br><br>
            You can ask me about:
            <br>
            📚 Books
            <br>
            🛒 Cart
            <br>
            ❤️ Wishlist
            <br>
            💳 Payment
            <br>
            📦 Order Tracking
            <br>
            🔐 Sign In
            <br>
            🛍️ Checkout
        `;
    }


    function sendChatMessage() {

        const message =
            chatInput.value.trim();


        if (message === "") {
            return;
        }


        addMessage(message, "user");


        chatInput.value = "";


        setTimeout(function () {

            const response =
                getBotResponse(message);

            addMessage(response, "bot");

        }, 500);
    }


    sendMessage.addEventListener(
        "click",
        sendChatMessage
    );


    chatInput.addEventListener(
        "keypress",
        function (event) {

            if (event.key === "Enter") {

                sendChatMessage();

            }

        }
    );


    document
        .querySelectorAll(".chatbot-quick-buttons button")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const question =
                        this.dataset.question;

                    addMessage(
                        question,
                        "user"
                    );

                    setTimeout(function () {

                        const response =
                            getBotResponse(question);

                        addMessage(
                            response,
                            "bot"
                        );

                    }, 500);

                }
            );

        });

});