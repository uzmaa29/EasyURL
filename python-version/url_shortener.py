import hashlib

url_database = {}

def shorten_url(original_url):
    
    hash_object = hashlib.md5(original_url.encode())
    short_code = hash_object.hexdigest()[:6]
    url_database[short_code] = [original_url, 0]
    return short_code

def visit_url(short_code):
  
    if short_code in url_database:
        url_database[short_code][1] += 1
        return url_database[short_code][0]
    else:
        return None

def show_analytics():
 
    print("\n--- URL Analytics ---")
    for code, (url, count) in url_database.items():
        print(f"Short code: {code} | Original URL: {url} | Visits: {count}")
    print("---------------------\n")

while True:
    print("\n--- Custom URL Shortener ---")
    print("1. Shorten a new URL")
    print("2. Visit a URL (using short code)")
    print("3. Show analytics")
    print("4. Exit")
    
    choice = input("Enter your choice: ")
    
    if choice == '1':
        url = input("Enter the original URL: ")
        code = shorten_url(url)
        print(f"Shortened URL code: {code}")
        
    elif choice == '2':
        code = input("Enter the short code: ")
        result = visit_url(code)
        if result:
            print(f"Redirecting to: {result}")
        else:
            print("Short code not found!")
            
    elif choice == '3':
        show_analytics()
        
    elif choice == '4':
        print("Exiting program.")
        break
        
    else:
        print("Invalid choice. Try again.")
