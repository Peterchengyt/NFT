import { useState } from "react";
import { motion } from "framer-motion";

export default function NFTApp() {
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
    } else {
      alert("Please install MetaMask");
    }
  };

  const nfts = [
    { id: 1, name: "Cyber Ape", price: "0.85 ETH", img: "https://picsum.photos/400?1" },
    { id: 2, name: "Neon Skull", price: "1.2 ETH", img: "https://picsum.photos/400?2" },
    { id: 3, name: "Meta Girl", price: "0.65 ETH", img: "https://picsum.photos/400?3" },
  ];

  const [selectedNFT, setSelectedNFT] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">
      {/* Navbar */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold">NFTVERSE</h1>
        <button
          onClick={connectWallet}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
        >
          {account ? account.slice(0, 6) + "..." : "Connect Wallet"}
        </button>
      </div>

      {/* Hero */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div>
          <h2 className="text-5xl font-bold mb-4">
            Discover Digital Art
          </h2>
          <p className="text-gray-400 mb-6">
            Explore and trade NFTs in a futuristic marketplace.
          </p>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl"
        >
          <img src="https://picsum.photos/500" className="rounded-xl" />
        </motion.div>
      </div>

      {/* NFT Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {nfts.map((nft) => (
          <motion.div
            key={nft.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl cursor-pointer"
            onClick={() => setSelectedNFT(nft)}
          >
            <img src={nft.img} className="rounded-xl mb-4" />
            <h3 className="font-semibold">{nft.name}</h3>
            <p className="text-gray-400">{nft.price}</p>
          </motion.div>
        ))}
      </div>

      {/* NFT Detail Modal */}
      {selectedNFT && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <div className="bg-gray-900 p-6 rounded-2xl max-w-lg w-full">
            <img src={selectedNFT.img} className="rounded-xl mb-4" />
            <h2 className="text-2xl font-bold mb-2">{selectedNFT.name}</h2>
            <p className="mb-4 text-gray-400">{selectedNFT.price}</p>

            <button className="w-full py-3 bg-purple-600 rounded-xl mb-2">
              Buy Now
            </button>

            <button
              className="w-full py-2 bg-gray-700 rounded-xl"
              onClick={() => setSelectedNFT(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
