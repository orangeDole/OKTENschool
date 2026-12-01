  let users = [ {
					id: 1,
					name: 'Leanne Graham',
					username: 'Bret',
					email: 'Sincere@april.biz',
					address: {
						street: 'Kulas Light',
						suite: 'Apt. 556',
						city: 'Gwenborough',
						zipcode: '92998-3874',
						geo: {
							lat: '-37.3159',
							lng: '81.1496'
						}
					},
					phone: '1-770-736-8031 x56442',
					website: 'hildegard.org',
					company: {
						name: 'Romaguera-Crona',
						catchPhrase: 'Multi-layered client-server neural-net',
						bs: 'harness real-time e-markets'
					}
				},
				{
					id: 2,
					name: 'Ervin Howell',
					username: 'Antonette',
					email: 'Shanna@melissa.tv',
					address: {
						street: 'Victor Plains',
						suite: 'Suite 879',
						city: 'Wisokyburgh',
						zipcode: '90566-7771',
						geo: {
							lat: '-43.9509',
							lng: '-34.4618'
						}
					},
					phone: '010-692-6593 x09125',
					website: 'anastasia.net',
					company: {
						name: 'Deckow-Crist',
						catchPhrase: 'Proactive didactic contingency',
						bs: 'synergize scalable supply-chains'
					}
				},
				{
					id: 3,
					name: 'Clementine Bauch',
					username: 'Samantha',
					email: 'Nathan@yesenia.net',
					address: {
						street: 'Douglas Extension',
						suite: 'Suite 847',
						city: 'McKenziehaven',
						zipcode: '59590-4157',
						geo: {
							lat: '-68.6102',
							lng: '-47.0653'
						}
					},
					phone: '1-463-123-4447',
					website: 'ramiro.info',
					company: {
						name: 'Romaguera-Jacobson',
						catchPhrase: 'Face to face bifurcated interface',
						bs: 'e-enable strategic applications'
					}
				},
				{
					id: 4,
					name: 'Patricia Lebsack',
					username: 'Karianne',
					email: 'Julianne.OConner@kory.org',
					address: {
						street: 'Hoeger Mall',
						suite: 'Apt. 692',
						city: 'South Elvis',
						zipcode: '53919-4257',
						geo: {
							lat: '29.4572',
							lng: '-164.2990'
						}
					},
					phone: '493-170-9623 x156',
					website: 'kale.biz',
					company: {
						name: 'Robel-Corkery',
						catchPhrase: 'Multi-tiered zero tolerance productivity',
						bs: 'transition cutting-edge web services'
					}
				}];

                const  user_box = document.createElement("div")
                user_box.classList.add("container")
                document.body.appendChild(user_box)


             /// можна було створити все в хмтл- це лише щоб  нагадати що і як :)  - 
                           



                for (let item of users) {

                    const user_Card = document.createElement("div")
                    user_Card.classList.add("card")

                    user_box.append(user_Card)


                const  user_h2    = document.createElement("h2")
user_h2.textContent = `ID:${item.id} NAME:${item.name} USERNAME:${item.username}` ;

                const  user_h3    = document.createElement("h3")
 user_h3.textContent = `EMAIL:${item.email} - PHONE${item.phone}`               

                const  user_address_p_city = document.createElement("p");
user_address_p_city.textContent = `City:${item.address.city}`


                const  user_address_p_str = document.createElement("p");
user_address_p_str.textContent = `Str:${item.address.street}`

                const  user_address_p_suite = document.createElement("p");
user_address_p_suite.textContent = `SUITE:${item.address.suite}`

                const  user_address_p_zipCode = document.createElement("p");
user_address_p_zipCode.textContent = `ZIPCODE:${item.address.zipcode}`               

          


                user_Card.append(
                    user_h2 ,
                    user_h3,
                    user_address_p_city,
                    user_address_p_str,
                    user_address_p_suite,
                    user_address_p_zipCode
                )


                }


        