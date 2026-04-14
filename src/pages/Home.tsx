import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>HorizonQL for fast Stellar data access</h1>

			<p>
				HorizonQL is the starter repo for a Golang-based GraphQL wrapper over
				the Stellar Horizon API. It is designed to batch complex ledger
				queries into a single request while keeping the scaffolded explorer and
				demo tools available for local development.{" "}
				<Link
					to="https://github.com/overprodigy/horizonql"
					className="Link Link--primary"
					target="_blank"
				>
					View the repository
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Starter scaffold
			</h2>

			<p>
				<strong>Guess The Number:</strong> The bundled demo remains available
				while HorizonQL is being built, so you can still validate the scaffold
				and generated client flow from the{" "}
				<Link
					to="https://scaffoldstellar.org/docs/tutorial/overview"
					className="Link Link--primary"
					target="_blank"
				>
					Scaffold tutorial
				</Link>{" "}
				using an automatically generated contract client.
			</p>

			<GuessTheNumber />

			<p>Explore the scaffolded tools that stay useful during HorizonQL work:</p>

			<nav>
				<Link to="https://github.com/OpenZeppelin/stellar-contracts/tree/main/examples">
					<Button variant="tertiary" size="md">
						OpenZeppelin sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/stellar/soroban-examples">
					<Button variant="tertiary" size="md">
						Soroban sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				HorizonQL focus
			</h2>

			<ol>
				<li>Implement GraphQL resolvers that batch Horizon reads efficiently</li>
				<li>Add cache controls for hot ledger and account queries</li>
				<li>Harden query rate-limit handling and retry behavior</li>
				<li>Back changes with API integration tests and regression coverage</li>
			</ol>

			<p>
				This starter keeps the visual shell functional while the service layer
				is built out. Use the{" "}
				<Link to="/debug" className="Link Link--primary">
					Contract Explorer
				</Link>{" "}
				and{" "}
				<Link to={labPrefix()} className="Link Link--primary">
					Transaction Explorer
				</Link>{" "}
				to inspect the scaffold, then track feature work through the Wave
				strategy in <code>WAVE.md</code>.
			</p>

			<p>
				For scaffold guidance, visit the{" "}
				<Link
					to="https://scaffoldstellar.org/docs/intro"
					className="Link Link--primary"
					target="_blank"
				>
					Scaffold docs
				</Link>
				.
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Invoke your smart contract using the{" "}
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse your local transactions with the{" "}
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
				</p>
			</Card>
		</section>
	</div>
)

export default Home
