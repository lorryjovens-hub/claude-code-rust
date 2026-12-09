pub(super) fn limit_model_output(model: &str, requested: u32) -> u32 {
    match model {
        "MiniMax-M4" => requested.min(262_144),
        _ => requested,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn caps_only_m4_and_honors_smaller_budgets() {
        assert_eq!(limit_model_output("MiniMax-M4", 1_000_000), 262_144);
        assert_eq!(limit_model_output("MiniMax-M4", 512), 512);
        assert_eq!(limit_model_output("custom-model", 1_000_000), 1_000_000);
    }
}
