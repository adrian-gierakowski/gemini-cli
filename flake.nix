{
  description = "Gemini CLI development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_20
            git
            ripgrep
            # Optional but recommended tools
            docker
            podman
          ];

          shellHook = ''
            echo "Gemini CLI development environment loaded"
            node --version
            npm --version
          '';
        };
      });
}
